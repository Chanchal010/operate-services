import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterJobs,
  filterOffices,
  formatJobPay,
  groupOfficesByState,
  validateApplicationForm,
  validateContactForm,
} from './careerFilters';
import type { JobFilters } from '../types/career';
import { JOBS_DATA, OFFICES_DATA } from '../data/careerPortalData';

const DEFAULT_FILTERS: JobFilters = {
  keyword: '',
  location: '',
  radiusMiles: 50,
  specialization: 'All',
  employmentType: 'All',
  shift: 'All',
  minHourlyPay: 0,
  savedOnly: false,
  sortBy: 'relevance',
};

test('filterJobs returns all jobs sorted by featured/newest on default filters', () => {
  const result = filterJobs(JOBS_DATA, DEFAULT_FILTERS);
  assert.equal(result.length, JOBS_DATA.length);
  assert.equal(result[0].featured, true);
});

test('filterJobs filters by keyword, location, and specialization accurately', () => {
  const filtered = filterJobs(JOBS_DATA, {
    ...DEFAULT_FILTERS,
    keyword: 'Supervisor',
    location: 'Dankuni',
    specialization: 'Welding, Fabrication & Shutdowns',
  });

  assert.ok(filtered.length >= 1);
  assert.equal(filtered[0].city, 'Dankuni');
  assert.equal(filtered[0].specialization, 'Welding, Fabrication & Shutdowns');
});

test('filterJobs filters by hourly pay equivalent and sorts highest pay first', () => {
  const filtered = filterJobs(JOBS_DATA, {
    ...DEFAULT_FILTERS,
    minHourlyPay: 100,
    sortBy: 'highest-pay',
  });

  assert.ok(filtered.length >= 2);
  assert.ok(filtered[0].payMax >= filtered[filtered.length - 1].payMax);
});

test('filterJobs respects savedOnly flag', () => {
  const savedOnly = filterJobs(
    JOBS_DATA,
    { ...DEFAULT_FILTERS, savedOnly: true },
    ['OS-WB-1041', 'OS-WB-1042']
  );
  assert.equal(savedOnly.length, 2);
});

test('formatJobPay formats monthly and annual INR rates properly', () => {
  const monthlyJob = JOBS_DATA.find((j) => j.payUnit === 'mo');
  assert.ok(monthlyJob);
  assert.match(formatJobPay(monthlyJob), /^₹.+ \/ mo$/);

  const hourlyFormatted = formatJobPay({
    ...JOBS_DATA[0],
    payMin: 180,
    payMax: 240,
    payUnit: 'hr',
  });
  assert.equal(hourlyFormatted, '₹180–₹240 / hr');
});

test('filterOffices and groupOfficesByState work across West Bengal & Indian states', () => {
  const wbOffices = filterOffices(OFFICES_DATA, 'India', 'West Bengal');
  assert.ok(wbOffices.length >= 4);

  const indiaGrouped = groupOfficesByState(
    filterOffices(OFFICES_DATA, 'India', '')
  );
  assert.ok(indiaGrouped.some((g) => g.state === 'West Bengal'));
  assert.ok(indiaGrouped.some((g) => g.state === 'Maharashtra'));
});

test('validateApplicationForm validates required inputs properly', () => {
  const invalidErrors = validateApplicationForm({
    fullName: '',
    email: 'not-an-email',
    phone: '123',
    postalCode: '',
    yearsExperience: '',
    workAuthorized: false,
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.workAuthorized);

  const validErrors = validateApplicationForm({
    fullName: 'Ramesh Mondal',
    email: 'ramesh@example.in',
    phone: '9830012345',
    postalCode: '700091',
    yearsExperience: '3–5 years',
    workAuthorized: true,
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('validateContactForm validates inquiry form inputs', () => {
  const errors = validateContactForm({
    fullName: 'A',
    email: 'bad',
    companyOrTopic: '',
    inquiryType: 'Employer Staffing Inquiry',
    message: 'hi',
  });
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.message);
});
