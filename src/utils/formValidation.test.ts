import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAreaOfNeedOptions,
  validateWorkWithUsForm,
  type WorkWithUsFormValues,
} from './formValidation';

const validForm: WorkWithUsFormValues = {
  inquiryType: 'Staffing Needs',
  areaOfNeed: 'Warehouse Loading & Hamali Crews',
  firstName: 'Subhajit',
  lastName: 'Sen',
  company: 'Bengal Logistics & Cold Chain Pvt Ltd',
  postalCode: '712311',
  businessEmail: 'subhajit.sen@bengallogistics.in',
  contactPhone: '9830012345',
  comments: 'Need 25 second-shift loaders and 4 MIG/TIG welders at Dankuni.',
  emailOptIn: true,
  humanVerified: true,
};

test('getAreaOfNeedOptions cascades dynamically based on Inquiry Type', () => {
  assert.deepEqual(getAreaOfNeedOptions(''), []);
  const staffing = getAreaOfNeedOptions('Staffing Needs');
  assert.equal(staffing.length, 6);
  assert.ok(staffing.includes('Certified MIG/TIG/6G Welders & Millwright Fitters'));

  const services = getAreaOfNeedOptions('Outsourced Services');
  assert.equal(services.length, 8);
  assert.ok(services.includes('Integrated Facility Management (IFM)'));
});

test('validateWorkWithUsForm accepts a complete valid submission', () => {
  const errors = validateWorkWithUsForm(validForm);
  assert.deepEqual(errors, {});
});

test('validateWorkWithUsForm flags missing required fields and malformed email/phone', () => {
  const errors = validateWorkWithUsForm({
    ...validForm,
    inquiryType: '',
    areaOfNeed: '',
    businessEmail: 'not-an-email',
    contactPhone: '123',
    humanVerified: false,
  });

  assert.equal(errors.inquiryType, 'Inquiry Type is required.');
  assert.equal(errors.areaOfNeed, 'Area of Need is required.');
  assert.equal(errors.businessEmail, 'Please enter a valid Business Email.');
  assert.equal(errors.contactPhone, 'Please enter a valid Contact Phone.');
  assert.equal(errors.humanVerified, 'Please complete the verification check.');
});
