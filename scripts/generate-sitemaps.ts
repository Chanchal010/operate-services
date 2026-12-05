import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ACS_CITIES } from "../src/lib/cities";
import { ACS_SERVICES } from "../src/lib/services";
import { ACS_INDUSTRIES } from "../src/lib/industries";
import { getAllCorridors } from "../src/lib/corridors";
import { getAllIndustrialParks } from "../src/lib/industrialParks";
import { getAllInsights } from "../src/lib/insights";
import { getAllCaseStudies } from "../src/lib/caseStudies";
import {
  isWBCityIndexable,
  isWBIndustryComboIndexable,
} from "../src/lib/wb-content-quality";
import { isMHCityIndexable } from "../src/lib/mh-content-quality";
import { isKACityIndexable } from "../src/lib/ka-content-quality";
import {
  B2B_WORKFORCE_SERVICES,
  B2B_LOCATION_HUBS,
  B2B_WORKER_ROLES,
} from "../src/lib/metromitraB2B";
import { INDUSTRIAL_ROLES } from "../src/data/industrialRoles";
import { INDUSTRIAL_SERVICES } from "../src/data/industrialServices";
import { INDUSTRIAL_CORRIDORS } from "../src/data/industrialCorridors";
import { ITI_TRADES } from "../src/data/itiTrades";
import { ITI_STATE_HUBS, ITI_CITY_HUBS, INDUSTRIAL_ZONE_PROFILES } from "../src/data/itiGeoDirectory";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "../public");
const BASE_URL = "https://operateservices.com";
const TODAY = new Date().toISOString().split("T")[0];

const FABRICATION_WELDING_SLUGS = new Set([
  "mig-tig-arc-welder-supply",
  "millwright-fitter-fabricator-supply",
]);

const SHUTDOWN_RIGGING_SLUGS = new Set([
  "khalasi-rigger-crew-supply",
  "plant-shutdown-turnaround-manpower",
  "industrial-safety-engineering-supervision",
]);

const BLUE_COLLAR_COMBO_SLUGS = new Set([
  "loading-unloading-labour",
  "warehouse-manpower-supply",
  "industrial-factory-workers",
  "industrial-electrician-contractors",
  "commercial-plumbing-contractors",
  "hvac-ac-maintenance-staffing",
  "carpentry-painting-civil-labour",
  "office-support-peon-pantry-staff",
  "commercial-shifting-relocation-labour",
]);

const HEAVY_IND_SLUGS = [
  "steel-rolling-mills",
  "thermal-captive-power",
  "refinery-petrochemical",
  "cement-kilns",
  "aluminium-non-ferrous",
  "chemical-fertilizers",
  "heavy-engineering-epc",
  "foundries-forgings",
  "ports-shipyards",
  "railways",
  "msme-karkhanas",
  "construction",
  "industrial-zones",
];

const FACILITY_IND_SLUGS = [
  "corporate",
  "hospitals",
  "warehouses",
  "cold-storage",
  "automotive-ev",
  "chemical-fertilizers",
  "railways",
  "industrial-zones",
];

const LOGISTICS_MANPOWER_IND_SLUGS = [
  "warehouses",
  "cold-storage",
  "ports-shipyards",
  "automotive-ev",
  "msme-karkhanas",
  "industrial-zones",
  "construction",
  "steel-rolling-mills",
  "heavy-engineering-epc",
  "foundries-forgings",
];

interface UrlEntry {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

const emittedUrls = new Set<string>();

function uniquePush(target: UrlEntry[], entry: UrlEntry) {
  if (emittedUrls.has(entry.loc)) return;
  emittedUrls.add(entry.loc);
  target.push(entry);
}

function generateUrlXml(entries: UrlEntry[]) {
  const items = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod || TODAY}</lastmod>
    <changefreq>${e.changefreq || "monthly"}</changefreq>
    <priority>${e.priority || "0.8"}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>`;
}

function generateIndexXml(sitemaps: string[]) {
  const items = sitemaps
    .map(
      (s) => `  <sitemap>
    <loc>${BASE_URL}/${s}</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>`;
}

function isCityAllowedForGeneralService(city: (typeof ACS_CITIES)[number]) {
  if (city.state === "West Bengal") return isWBCityIndexable(city.slug);
  if (city.state === "Maharashtra") return isMHCityIndexable(city.slug);
  if (city.state === "Karnataka") return isKACityIndexable(city.slug);
  return true;
}

async function main() {
  console.log("Generating deduplicated industrial XML sitemaps for OperateServices...");

  const corridors = getAllCorridors();
  const parks = getAllIndustrialParks();
  const insights = getAllInsights();
  const caseStudies = getAllCaseStudies();

  // 1. Core Pages
  const coreUrls: UrlEntry[] = [];
  const staticCorePaths: Array<[string, string, string]> = [
    ["", "1.0", "daily"],
    ["/about", "0.9", "monthly"],
    ["/contact", "0.9", "monthly"],
    ["/quote", "0.9", "monthly"],
    ["/onboard", "0.95", "weekly"],
    ["/services", "0.95", "weekly"],
    ["/services/fabrication-welding-shutdown", "0.95", "weekly"],
    ["/services/facility-management", "0.9", "weekly"],
    ["/services/placement-services", "0.9", "weekly"],
    ["/services/horticulture", "0.85", "weekly"],
    ["/services/integrated-facility-management", "0.9", "weekly"],
    ["/sectors", "0.9", "weekly"],
    ["/location", "0.95", "weekly"],
    ["/corridors", "0.9", "weekly"],
    ["/procurement", "0.95", "weekly"],
    ["/procurement/agency-comparison", "0.85", "monthly"],
    ["/procurement/gem-manpower-tender-checklist", "0.85", "monthly"],
    ["/procurement/how-to-read-a-manpower-cost-sheet", "0.85", "monthly"],
    ["/procurement/monthly-compliance-pack-template", "0.85", "monthly"],
    ["/procurement/clra-license-verification-checklist", "0.85", "monthly"],
    ["/procurement/industrial-minimum-wages-west-bengal", "0.9", "monthly"],
    ["/procurement/industrial-minimum-wages-maharashtra", "0.85", "monthly"],
    ["/procurement/industrial-minimum-wages-karnataka", "0.85", "monthly"],
    ["/procurement/workforce-capacity-and-payroll-model", "0.85", "monthly"],
    ["/lp/industrial-manpower", "0.9", "weekly"],
    ["/rate-card-calculator", "0.95", "weekly"],
    ["/request-audit", "0.9", "monthly"],
    ["/credentials", "0.9", "monthly"],
    ["/compliance", "0.9", "monthly"],
    ["/clients", "0.85", "monthly"],
    ["/tenders", "0.85", "monthly"],
    ["/for-companies", "0.9", "weekly"],
    ["/for-contractors", "0.9", "weekly"],
    ["/hire-workers", "0.9", "weekly"],
    ["/post-job", "0.85", "weekly"],
    ["/jobs", "0.9", "weekly"],
    ["/careers", "0.85", "weekly"],
    ["/solutions", "0.9", "weekly"],
    ["/about-us", "0.8", "monthly"],
    ["/locations", "0.8", "monthly"],
    ["/directory", "0.85", "weekly"],
    ["/guides", "0.85", "weekly"],
    ["/case-studies", "0.85", "monthly"],
    ["/insights", "0.85", "weekly"],
    ["/sitemap", "0.6", "monthly"],
    ["/privacy-policy", "0.4", "yearly"],
    ["/terms-of-service", "0.4", "yearly"],
  ];

  for (const [p, priority, changefreq] of staticCorePaths) {
    uniquePush(coreUrls, { loc: `${BASE_URL}${p}`, priority, changefreq });
  }
  for (const ind of ACS_INDUSTRIES) {
    uniquePush(coreUrls, { loc: `${BASE_URL}/sectors/${ind.slug}`, priority: "0.85", changefreq: "monthly" });
  }
  for (const cs of caseStudies) {
    uniquePush(coreUrls, { loc: `${BASE_URL}/case-studies/${cs.slug}`, priority: "0.85", changefreq: "monthly" });
  }
  for (const art of insights) {
    uniquePush(coreUrls, { loc: `${BASE_URL}/insights/${art.slug}`, priority: "0.85", changefreq: "monthly" });
  }
  for (const svc of ACS_SERVICES) {
    uniquePush(coreUrls, { loc: `${BASE_URL}/services/${svc.slug}`, priority: "0.9", changefreq: "weekly" });
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-core.xml"), generateUrlXml(coreUrls), "utf8");
  console.log(`✅ sitemap-core.xml (${coreUrls.length} URLs)`);

  // 2. Priority State Location Hubs (Dedicated without overlapping combos)
  const wbCities = ACS_CITIES.filter((c) => c.state === "West Bengal");
  const wbUrls: UrlEntry[] = [];
  uniquePush(wbUrls, { loc: `${BASE_URL}/location/state/west-bengal`, priority: "0.95", changefreq: "weekly" });
  for (const city of wbCities) {
    uniquePush(wbUrls, {
      loc: `${BASE_URL}/location/${city.slug}`,
      priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.90" : "0.80",
      changefreq: "weekly",
    });
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-west-bengal.xml"), generateUrlXml(wbUrls), "utf8");
  console.log(`✅ sitemap-west-bengal.xml (${wbUrls.length} WB hub URLs)`);

  const mhCities = ACS_CITIES.filter((c) => c.state === "Maharashtra");
  const mhUrls: UrlEntry[] = [];
  uniquePush(mhUrls, { loc: `${BASE_URL}/location/state/maharashtra`, priority: "0.9", changefreq: "weekly" });
  for (const city of mhCities) {
    uniquePush(mhUrls, {
      loc: `${BASE_URL}/location/${city.slug}`,
      priority: city.tier === 1 ? "0.9" : "0.8",
      changefreq: "weekly",
    });
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-maharashtra.xml"), generateUrlXml(mhUrls), "utf8");
  console.log(`✅ sitemap-maharashtra.xml (${mhUrls.length} MH hub URLs)`);

  const kaCities = ACS_CITIES.filter((c) => c.state === "Karnataka");
  const kaUrls: UrlEntry[] = [];
  uniquePush(kaUrls, { loc: `${BASE_URL}/location/state/karnataka`, priority: "0.9", changefreq: "weekly" });
  for (const city of kaCities) {
    uniquePush(kaUrls, {
      loc: `${BASE_URL}/location/${city.slug}`,
      priority: city.tier === 1 ? "0.9" : "0.8",
      changefreq: "weekly",
    });
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-karnataka.xml"), generateUrlXml(kaUrls), "utf8");
  console.log(`✅ sitemap-karnataka.xml (${kaUrls.length} KA hub URLs)`);

  // 3. Remaining State & Pan-India City Hubs
  const seenStates = new Set<string>();
  const stateUrls: UrlEntry[] = [];
  const cityUrls: UrlEntry[] = [];
  for (const city of ACS_CITIES) {
    if (!seenStates.has(city.stateSlug)) {
      seenStates.add(city.stateSlug);
      uniquePush(stateUrls, {
        loc: `${BASE_URL}/location/state/${city.stateSlug}`,
        priority: "0.85",
        changefreq: "weekly",
      });
    }
    uniquePush(cityUrls, {
      loc: `${BASE_URL}/location/${city.slug}`,
      priority: city.tier === 1 ? "0.9" : city.tier === 2 ? "0.8" : "0.75",
      changefreq: "weekly",
    });
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-states.xml"), generateUrlXml(stateUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-cities.xml"), generateUrlXml(cityUrls), "utf8");
  console.log(`✅ sitemap-states.xml (${stateUrls.length}) & sitemap-cities.xml (${cityUrls.length})`);

  // 4. Priority WB, MH & KA Blue-Collar Manpower Combos
  const indexableWbCities = wbCities.filter((c) => isWBCityIndexable(c.slug));
  const indexableMhCities = mhCities.filter((c) => isMHCityIndexable(c.slug));
  const indexableKaCities = kaCities.filter((c) => isKACityIndexable(c.slug));
  const blueCollarServices = ACS_SERVICES.filter((s) => BLUE_COLLAR_COMBO_SLUGS.has(s.slug));

  const wbManComboUrls: UrlEntry[] = [];
  const mhManComboUrls: UrlEntry[] = [];
  const kaManComboUrls: UrlEntry[] = [];
  for (const s of blueCollarServices) {
    for (const c of indexableWbCities) {
      uniquePush(wbManComboUrls, { loc: `${BASE_URL}/services/${s.slug}/${c.slug}`, priority: c.tier <= 2 ? "0.95" : "0.85", changefreq: "weekly" });
    }
    for (const c of indexableMhCities) {
      uniquePush(mhManComboUrls, { loc: `${BASE_URL}/services/${s.slug}/${c.slug}`, priority: c.tier <= 2 ? "0.90" : "0.80", changefreq: "weekly" });
    }
    for (const c of indexableKaCities) {
      uniquePush(kaManComboUrls, { loc: `${BASE_URL}/services/${s.slug}/${c.slug}`, priority: c.tier <= 2 ? "0.90" : "0.80", changefreq: "weekly" });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-manpower-combos.xml"), generateUrlXml(wbManComboUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-manpower-combos-mh.xml"), generateUrlXml(mhManComboUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-manpower-combos-ka.xml"), generateUrlXml(kaManComboUrls), "utf8");
  console.log(`✅ combos: WB (${wbManComboUrls.length}), MH (${mhManComboUrls.length}), KA (${kaManComboUrls.length})`);

  // 5. Flagship Fabrication & Welding Service × City Pages
  const fabServices = ACS_SERVICES.filter((s) => FABRICATION_WELDING_SLUGS.has(s.slug));
  const fabUrls: UrlEntry[] = [];
  for (const s of fabServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedForGeneralService(city)) continue;
      uniquePush(fabUrls, {
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.state === "West Bengal" || city.tier === 1 ? "0.95" : "0.85",
        changefreq: "weekly",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-fabrication-welding.xml"), generateUrlXml(fabUrls), "utf8");
  console.log(`✅ sitemap-fabrication-welding.xml (${fabUrls.length} URLs)`);

  // 6. Flagship Shutdown, Rigging & Safety Supervision Service × City Pages
  const shutdownServices = ACS_SERVICES.filter((s) => SHUTDOWN_RIGGING_SLUGS.has(s.slug));
  const shutdownUrls: UrlEntry[] = [];
  for (const s of shutdownServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedForGeneralService(city)) continue;
      uniquePush(shutdownUrls, {
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.state === "West Bengal" || city.tier === 1 ? "0.90" : "0.80",
        changefreq: "weekly",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-shutdown-rigging.xml"), generateUrlXml(shutdownUrls), "utf8");
  console.log(`✅ sitemap-shutdown-rigging.xml (${shutdownUrls.length} URLs)`);

  // 7. Facility Management, Manpower & Horticulture Service × City Pages (deduplicated)
  const facilityServices = ACS_SERVICES.filter((s) => s.category === "facility");
  const facilityUrls: UrlEntry[] = [];
  for (const s of facilityServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedForGeneralService(city)) continue;
      uniquePush(facilityUrls, {
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.85" : "0.75",
        changefreq: "monthly",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-facility.xml"), generateUrlXml(facilityUrls), "utf8");

  const manpowerServices = ACS_SERVICES.filter((s) => s.category === "manpower");
  const manpowerUrls: UrlEntry[] = [];
  for (const s of manpowerServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedForGeneralService(city)) continue;
      uniquePush(manpowerUrls, {
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.85" : "0.75",
        changefreq: "monthly",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-manpower.xml"), generateUrlXml(manpowerUrls), "utf8");

  const hortServices = ACS_SERVICES.filter((s) => s.category === "horticulture");
  const hortUrls: UrlEntry[] = [];
  for (const s of hortServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedForGeneralService(city)) continue;
      uniquePush(hortUrls, {
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.75" : "0.65",
        changefreq: "monthly",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-horticulture.xml"), generateUrlXml(hortUrls), "utf8");
  console.log(`✅ facility (${facilityUrls.length}), manpower (${manpowerUrls.length}), hort (${hortUrls.length})`);

  // 8. Pruned 3-Tier West Bengal Matrix (Compatible Industry Sectors Only)
  const wbComboCities = ACS_CITIES.filter((c) => isWBIndustryComboIndexable(c.slug));
  const heavySet = new Set(HEAVY_IND_SLUGS);
  const facSet = new Set(FACILITY_IND_SLUGS);
  const logSet = new Set(LOGISTICS_MANPOWER_IND_SLUGS);

  const wbMatrixFab: UrlEntry[] = [];
  for (const s of [...fabServices, ...shutdownServices]) {
    for (const c of wbComboCities) {
      for (const ind of ACS_INDUSTRIES) {
        if (!heavySet.has(ind.slug)) continue;
        uniquePush(wbMatrixFab, {
          loc: `${BASE_URL}/services/${s.slug}/${c.slug}/${ind.slug}`,
          priority: c.tier <= 2 ? "0.85" : "0.75",
          changefreq: "monthly",
        });
      }
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-wb-matrix-fabrication.xml"), generateUrlXml(wbMatrixFab), "utf8");

  const wbMatrixFac: UrlEntry[] = [];
  for (const s of facilityServices) {
    for (const c of wbComboCities) {
      for (const ind of ACS_INDUSTRIES) {
        if (!facSet.has(ind.slug)) continue;
        uniquePush(wbMatrixFac, {
          loc: `${BASE_URL}/services/${s.slug}/${c.slug}/${ind.slug}`,
          priority: "0.75",
          changefreq: "monthly",
        });
      }
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-wb-matrix-facility.xml"), generateUrlXml(wbMatrixFac), "utf8");

  const wbMatrixMan: UrlEntry[] = [];
  for (const s of manpowerServices) {
    for (const c of wbComboCities) {
      for (const ind of ACS_INDUSTRIES) {
        if (!logSet.has(ind.slug)) continue;
        uniquePush(wbMatrixMan, {
          loc: `${BASE_URL}/services/${s.slug}/${c.slug}/${ind.slug}`,
          priority: c.tier <= 2 ? "0.80" : "0.70",
          changefreq: "monthly",
        });
      }
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-wb-matrix-manpower.xml"), generateUrlXml(wbMatrixMan), "utf8");
  console.log(`✅ WB 3-tier matrices: fab (${wbMatrixFab.length}), fac (${wbMatrixFac.length}), man (${wbMatrixMan.length})`);

  // 9. Corridors & Solutions + Industrial Parks + MetroMitra B2B Hire/Jobs + Career Roles
  const corridorUrls: UrlEntry[] = [];
  for (const c of corridors) {
    uniquePush(corridorUrls, { loc: `${BASE_URL}/corridors/${c.slug}`, priority: "0.9", changefreq: "weekly" });
  }
  for (const svc of INDUSTRIAL_SERVICES) {
    for (const corr of INDUSTRIAL_CORRIDORS) {
      uniquePush(corridorUrls, { loc: `${BASE_URL}/solutions/${svc.slug}/${corr.slug}`, priority: "0.85", changefreq: "weekly" });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-corridors.xml"), generateUrlXml(corridorUrls), "utf8");

  const parkUrls: UrlEntry[] = [];
  for (const park of parks) {
    uniquePush(parkUrls, { loc: `${BASE_URL}/industrial-parks/${park.slug}`, priority: "0.9", changefreq: "weekly" });
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-industrial-parks.xml"), generateUrlXml(parkUrls), "utf8");

  const b2bHireUrls: UrlEntry[] = [];
  for (const srv of B2B_WORKFORCE_SERVICES) {
    uniquePush(b2bHireUrls, { loc: `${BASE_URL}/hire-workers/${srv.slug}`, priority: "0.9", changefreq: "weekly" });
    for (const hub of B2B_LOCATION_HUBS) {
      uniquePush(b2bHireUrls, { loc: `${BASE_URL}/hire-workers/${srv.slug}/${hub.slug}`, priority: "0.85", changefreq: "weekly" });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-b2b-hire.xml"), generateUrlXml(b2bHireUrls), "utf8");

  const jobUrls: UrlEntry[] = [];
  for (const role of B2B_WORKER_ROLES) {
    uniquePush(jobUrls, { loc: `${BASE_URL}/jobs/${role.slug}`, priority: "0.85", changefreq: "weekly" });
    for (const hub of B2B_LOCATION_HUBS) {
      uniquePush(jobUrls, { loc: `${BASE_URL}/jobs/${role.slug}/${hub.slug}`, priority: "0.8", changefreq: "weekly" });
    }
  }
  for (const role of INDUSTRIAL_ROLES) {
    for (const corr of INDUSTRIAL_CORRIDORS) {
      uniquePush(jobUrls, { loc: `${BASE_URL}/careers/${role.slug}/${corr.slug}`, priority: "0.8", changefreq: "weekly" });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-jobs.xml"), generateUrlXml(jobUrls), "utf8");

  // 9B. Sharded ITI & PM-SETU Technical Manpower Sitemaps (strict 2,000-4,500 URL cap per file under public/sitemaps/)
  const SHARDS_DIR = path.join(PUBLIC_DIR, "sitemaps");
  await fs.mkdir(SHARDS_DIR, { recursive: true });
  const newShardedFiles: string[] = [];

  async function emitSharded(baseName: string, entries: UrlEntry[], maxPerFile = 4000) {
    if (entries.length === 0) return;
    if (entries.length <= maxPerFile) {
      const rel = `sitemaps/${baseName}.xml`;
      await fs.writeFile(path.join(PUBLIC_DIR, rel), generateUrlXml(entries), "utf8");
      newShardedFiles.push(rel);
      return;
    }
    let idx = 1;
    for (let i = 0; i < entries.length; i += maxPerFile) {
      const rel = `sitemaps/${baseName}-${idx}.xml`;
      await fs.writeFile(path.join(PUBLIC_DIR, rel), generateUrlXml(entries.slice(i, i + maxPerFile)), "utf8");
      newShardedFiles.push(rel);
      idx++;
    }
  }

  // Core Pillars + Trade Pillars + State Hubs + Industrial Zones + National Direct Hire
  const itiCoreUrls: UrlEntry[] = [];
  uniquePush(itiCoreUrls, { loc: `${BASE_URL}/iti-technical-manpower`, priority: "1.0", changefreq: "daily" });
  uniquePush(itiCoreUrls, {
    loc: `${BASE_URL}/insights/india-iti-technical-manpower-wage-compliance-index-2026-27`,
    priority: "0.95",
    changefreq: "weekly",
  });
  uniquePush(itiCoreUrls, {
    loc: `${BASE_URL}/insights/zero-brokerage-skilled-technician-hiring-benchmark`,
    priority: "0.95",
    changefreq: "weekly",
  });
  for (const st of ITI_STATE_HUBS) {
    uniquePush(itiCoreUrls, { loc: `${BASE_URL}/locations/${st.slug}/iti-manpower`, priority: "0.95", changefreq: "weekly" });
  }
  for (const z of INDUSTRIAL_ZONE_PROFILES) {
    uniquePush(itiCoreUrls, { loc: `${BASE_URL}/industrial-zones/${z.slug}-manpower`, priority: "0.90", changefreq: "weekly" });
  }
  for (const t of ITI_TRADES) {
    uniquePush(itiCoreUrls, { loc: `${BASE_URL}/services/iti-${t.slug}-manpower`, priority: "0.95", changefreq: "weekly" });
    uniquePush(itiCoreUrls, { loc: `${BASE_URL}/hire/iti-${t.slug}`, priority: "0.95", changefreq: "weekly" });
  }
  await emitSharded("iti-core-pillars", itiCoreUrls);

  // Dedicated Phase 1 State Shards (WB, KA, MH)
  for (const [stateSlug, fileKey] of [
    ["west-bengal", "iti-west-bengal"],
    ["karnataka", "iti-karnataka"],
    ["maharashtra", "iti-maharashtra"],
  ] as const) {
    const stateUrls: UrlEntry[] = [];
    for (const c of ITI_CITY_HUBS.filter((x) => x.stateSlug === stateSlug)) {
      for (const t of ITI_TRADES) {
        uniquePush(stateUrls, { loc: `${BASE_URL}/${c.slug}/iti-${t.slug}-manpower`, priority: "0.90", changefreq: "weekly" });
        uniquePush(stateUrls, { loc: `${BASE_URL}/hire/iti-${t.slug}-in-${c.slug}`, priority: "0.90", changefreq: "weekly" });
      }
      for (const ml of c.microLocalities) {
        for (const t of ITI_TRADES.slice(0, 12)) {
          uniquePush(stateUrls, {
            loc: `${BASE_URL}/hire/iti-${t.slug}-in-${ml.slug}-${c.slug}`,
            priority: "0.85",
            changefreq: "weekly",
          });
        }
      }
    }
    await emitSharded(fileKey, stateUrls);
  }

  // Regional Phase 2 & 3 Pan-India Shards
  for (const region of ["north", "west", "south", "east"] as const) {
    const regUrls: UrlEntry[] = [];
    for (const c of ITI_CITY_HUBS.filter((x) => x.phase >= 2 && x.regionGroup === region)) {
      for (const t of ITI_TRADES) {
        uniquePush(regUrls, { loc: `${BASE_URL}/${c.slug}/iti-${t.slug}-manpower`, priority: "0.85", changefreq: "weekly" });
        uniquePush(regUrls, { loc: `${BASE_URL}/hire/iti-${t.slug}-in-${c.slug}`, priority: "0.85", changefreq: "weekly" });
      }
      for (const ml of c.microLocalities) {
        for (const t of ITI_TRADES.slice(0, 10)) {
          uniquePush(regUrls, {
            loc: `${BASE_URL}/hire/iti-${t.slug}-in-${ml.slug}-${c.slug}`,
            priority: "0.80",
            changefreq: "weekly",
          });
        }
      }
    }
    await emitSharded(`iti-pan-india-${region}`, regUrls);
  }

  // Dedicated ITI Jobs Shard (Daily Crawl Priority for JobPosting Schema)
  const itiJobUrls: UrlEntry[] = [];
  for (const c of ITI_CITY_HUBS) {
    for (const t of ITI_TRADES) {
      uniquePush(itiJobUrls, {
        loc: `${BASE_URL}/jobs/iti-${t.slug}-jobs-in-${c.slug}`,
        lastmod: TODAY,
        priority: c.phase === 1 ? "0.90" : "0.80",
        changefreq: "daily",
      });
    }
  }
  await emitSharded("iti-jobs", itiJobUrls);

  console.log(`✅ Sharded ITI sitemaps emitted (${newShardedFiles.length} files): ${newShardedFiles.join(", ")}`);

  // 10. Master Sitemap Index
  const sitemapFiles = [
    "sitemap-fabrication-welding.xml",
    "sitemap-shutdown-rigging.xml",
    "sitemap-facility.xml",
    "sitemap-manpower.xml",
    "sitemap-horticulture.xml",
    "sitemap-manpower-combos.xml",
    "sitemap-manpower-combos-mh.xml",
    "sitemap-manpower-combos-ka.xml",
    "sitemap-wb-matrix-fabrication.xml",
    "sitemap-wb-matrix-facility.xml",
    "sitemap-wb-matrix-manpower.xml",
    "sitemap-corridors.xml",
    "sitemap-industrial-parks.xml",
    "sitemap-b2b-hire.xml",
    "sitemap-jobs.xml",
    "sitemap-west-bengal.xml",
    "sitemap-maharashtra.xml",
    "sitemap-karnataka.xml",
    "sitemap-cities.xml",
    "sitemap-states.xml",
    "sitemap-core.xml",
    ...newShardedFiles,
  ];

  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap.xml"), generateIndexXml(sitemapFiles), "utf8");
  console.log(`\n🎉 Master sitemap.xml generated referencing ${sitemapFiles.length} deduplicated child sitemaps.`);
  console.log(`🎉 Total 100% unique canonical URLs emitted: ${emittedUrls.size}`);
}

main().catch(console.error);
