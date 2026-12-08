import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';
import { slugify, generateUniqueSlug } from './slug.js';
import { sortEventsLatestFirst } from './eventUtils.js';
import { parseCloudinaryUrl, deleteFromCloudinary } from './cloudinary.js';

let pool = null;

function getActiveDatabaseUrl() {
  if (globalThis._cachedDbUrl) {
    return globalThis._cachedDbUrl;
  }

  try {
    const candidatePaths = [
      path.join(process.cwd(), '.env'),
      path.join(process.cwd(), 'lens', '.env')
    ];
    for (const envPath of candidatePaths) {
      if (fs.existsSync(envPath)) {
        const content = fs.readFileSync(envPath, 'utf8');
        const match = content.match(/DATABASE_URL=["']?([^"'\r\n]+)["']?/);
        if (match && match[1]) {
          const diskUrl = match[1].trim();
          process.env.DATABASE_URL = diskUrl;
          globalThis._cachedDbUrl = diskUrl;
          return diskUrl;
        }
      }
    }
  } catch (_) {}

  const envUrl = process.env.DATABASE_URL ? process.env.DATABASE_URL.trim() : null;
  if (envUrl) {
    globalThis._cachedDbUrl = envUrl;
  }
  return envUrl;
}

export const DEFAULT_NEWS = [
  {
    id: 1,
    slug: 'lense-clarkson-stem-partnership',
    tag: 'PARTNERSHIP',
    category: 'Partnerships',
    title: 'LEnSE – Clarkson University International STEM Partnership Announced',
    desc: 'Joint initiatives in clean technology benchmarks, advanced learning engineering, and faculty exchange between Kerala educators and Clarkson University STEM Centre.',
    date: 'March 2025',
    imageUrl: '/events/conference.jpg',
    author: 'LEnSE Media Desk',
    readTime: '4 min read',
    details: {}
  },
  {
    id: 2,
    slug: 'icssr-stem-4-girls-camp-series',
    tag: 'FLAGSHIP',
    category: 'Initiatives',
    title: "State-wide 'STEM 4 Girls' Residential Bootcamp Series Launches",
    desc: 'Supported by ICSSR funding, empowering young women from disadvantaged backgrounds with hands-on robotics, IoT, and microcontroller coding.',
    date: 'February 2025',
    imageUrl: '/events/workshop.jpg',
    author: 'LEnSE Admin',
    readTime: '3 min read',
    details: {}
  },
  {
    id: 3,
    slug: 'siet-conference-educational-technology',
    tag: 'CONFERENCE',
    category: 'Research',
    title: '4th SIET International Conference on Educational Technology Proceedings',
    desc: 'Keynote sessions and paper presentations focusing on STEAM in Education, AI-augmented pedagogical methods, and inclusive learning design.',
    date: 'January 2025',
    imageUrl: '/events/events_book_plant.jpg',
    author: 'Research Committee',
    readTime: '5 min read',
    details: {}
  }
];

export const DEFAULT_INITIATIVES = [
  {
    id: 1,
    tag: 'STATE-WIDE FLAGSHIP',
    mobileTag: 'STATE-WIDE FLAGSHIP',
    title: "State-wide 'STEM 4 Girls' Camp Series",
    mobileTitle: "State-wide 'STEM 4 Girls' Camp Series",
    slug: 'state-wide-stem-4-girls-camp-series',
    partner: 'Indian Council for Social Science Research (ICSSR), New Delhi',
    mobilePartner: 'ICSSR, NEW DELHI',
    lead: 'Department of Education, University of Kerala & LEnSE',
    locations: 'Govt. HSS Puthoor (Kollam), Govt. HSS Paruthippally (Thiruvananthapuram), Govt. HSS & VHSE Nedumkandam (Idukki)',
    mobileLocations: 'Kollam, TVM & Idukki',
    desc: "In collaboration with the Department of Education, University of Kerala and funded by the Indian Council for Social Science Research (ICSSR), New Delhi, LEnSE launched state-wide STEM camps empowering young women from economically and socially disadvantaged families across Kerala with hands-on skill development and career readiness in science.",
    mobileDesc: 'ICSSR-funded state-level STEM camps empowering young women from disadvantaged families across Kerala.',
    outcomes: "State-level inauguration by Sri. K. N. Balagopal, Hon'ble Minister for Finance, Govt. of Kerala; implemented in one school from each district.",
    stats: [
      { label: 'Campus Sites', val: 'Kollam · TVM · Idukki' },
      { label: 'Focus Cohort', val: 'Young Women in STEM' },
      { label: 'Support Model', val: '100% ICSSR Funded' }
    ],
    mobileStats: [
      { label: 'Districts', val: 'State Level' },
      { label: 'Focus', val: 'Young Women' },
      { label: 'Funding', val: 'ICSSR Funded' }
    ],
    img: '/events/workshop.jpg',
    displayOrder: 1
  },
  {
    id: 2,
    tag: 'GOVERNMENT OF KERALA COLLABORATION',
    mobileTag: 'GOVT. COLLABORATION',
    title: 'STEM Camps for Gifted Students Across 41 Educational Districts',
    mobileTitle: 'STEM Training for 56 Gifted Students',
    slug: 'stem-camps-for-gifted-students-across-41-educational-districts',
    partner: 'State Institute of Educational Technology (SIET), Govt. of Kerala',
    mobilePartner: 'SIET, GOVT. OF KERALA',
    lead: 'LEnSE & Department of General Education',
    locations: 'ASTI Manvila, Thiruvananthapuram & 41 Educational Districts',
    mobileLocations: '41 Districts · 44 Schools',
    desc: 'A state-level programme organized with SIET under the Department of General Education to nurture gifted learners from 44 schools and 41 educational districts across Kerala. Highlights include the three-day residential STEM camp held July 18–20, 2025 at ASTI Manvila for 56 selected gifted students.',
    mobileDesc: 'Three-day residential STEM camps and collaborative projects nurturing gifted students across 41 districts.',
    outcomes: "Inaugurated by Sri. V. Sivankutty, Hon'ble Minister for Education, Govt. of Kerala; 56 gifted scholars mentored across 41 districts.",
    stats: [
      { label: 'Educational Districts', val: '41 Districts' },
      { label: 'Residential Cohort', val: '56+ Gifted Scholars' },
      { label: 'School Network', val: '44+ Partner Schools' }
    ],
    mobileStats: [
      { label: 'Districts', val: '41' },
      { label: 'Gifted Scholars', val: '56+' },
      { label: 'Schools', val: '44+' }
    ],
    img: '/events/events_book_plant.jpg',
    displayOrder: 2
  },
  {
    id: 3,
    tag: 'GLOBAL ACADEMIC ENGAGEMENT',
    mobileTag: 'GLOBAL ENGAGEMENT',
    title: 'LEnSE – Clarkson University International STEM Collaboration',
    mobileTitle: 'Clarkson University International Partnership',
    slug: 'lense-clarkson-university-international-stem-partnership',
    partner: 'STEM Centre, Clarkson University, USA & SIET Kerala',
    mobilePartner: 'CLARKSON UNIVERSITY, USA',
    lead: 'Dr. Divya C. Senan & Prof. Jan De Waters',
    locations: 'Kariavattom Campus, Kerala & Clarkson University, USA',
    mobileLocations: 'Kerala & New York, USA',
    desc: 'International academic partnership with the STEM Centre at Clarkson University, USA designed to elevate STEM training scope, promote knowledge exchange, and introduce innovative STEM education practices—featured at the 4th SIET International Conference on Educational Technology in STEAM Education (March 14–15, 2025).',
    mobileDesc: 'International STEM curriculum exchange and joint STEAM conference programming with Clarkson University, USA.',
    outcomes: "Chief guest keynote by Prof. Jan De Waters at the 4th SIET International Conference, inaugurated by Hon'ble Minister Sri. V. Sivankutty.",
    stats: [
      { label: 'Scope', val: 'International' },
      { label: 'Conference', val: '4th SIET STEAM' },
      { label: 'Exchange', val: 'Faculty & Knowledge' }
    ],
    mobileStats: [
      { label: 'Scope', val: 'International' },
      { label: 'Conference', val: '4th SIET' },
      { label: 'Focus', val: 'STEAM Tech' }
    ],
    img: '/events/conference.jpg',
    displayOrder: 3
  },
  {
    id: 4,
    tag: 'HANDS-ON INFRASTRUCTURE',
    mobileTag: 'STEM INFRASTRUCTURE',
    title: 'Dedicated STEM Learning Lab & Social Reinvestment Initiative',
    mobileTitle: 'Dedicated STEM Learning Lab',
    slug: 'dedicated-stem-learning-lab-social-reinvestment',
    partner: 'SIET Kerala, REFORM & Child Development Centre, Kazhakkoottam',
    mobilePartner: 'SIET · REFORM · CDC',
    lead: 'Centre for Learning Engineering & Sustainability Education',
    locations: 'Kariavattom & Kazhakkoottam, Thiruvananthapuram',
    mobileLocations: 'Thiruvananthapuram & Rural Schools',
    desc: 'A dedicated STEM Learning Lab built for practical, activity-based STEM training for school students and specialized modules for prospective teachers. Following an inclusive social model, programme fees collected from training activities are reinvested to fund STEM education for disadvantaged students in rural schools across Kerala.',
    mobileDesc: 'Practical activity-based STEM lab whose training fees fund STEM access for rural disadvantaged school students.',
    outcomes: 'Joint outreach with SIET, REFORM & Child Development Centre empowering teachers and rural learners across Kerala.',
    stats: [
      { label: 'Social Model', val: '100% Fee Reinvest' },
      { label: 'Focus', val: 'Activity-Based STEM' },
      { label: 'Beneficiaries', val: 'Rural Students & B.Ed' }
    ],
    mobileStats: [
      { label: 'Reinvestment', val: '100%' },
      { label: 'Format', val: 'Hands-On Lab' },
      { label: 'Reach', val: 'Rural Kerala' }
    ],
    img: '/events/stem_labs_showcase.jpg',
    displayOrder: 4
  },
  {
    id: 5,
    tag: 'ACADEMIC & AI OUTREACH',
    mobileTag: 'SCHOLAR & FACULTY',
    title: 'Scholar Connect Series & Educator Capacity Building',
    mobileTitle: 'Scholar Connect & Educator Workshops',
    slug: 'scholar-connect-series-educator-capacity-building',
    partner: 'EdTech Society (IIT Mumbai), ELTAI & Hornby Trust (UK)',
    mobilePartner: 'EDTECH SOCIETY · ELTAI · HORNBY',
    lead: 'Department of Education & Centre for Under Graduate Studies',
    locations: 'Kariavattom Campus, University of Kerala',
    mobileLocations: 'Kariavattom Campus, Kerala',
    desc: 'Conducts the Scholar Connect series for researchers to share ideas and explore joint scholarship, alongside transformative educator programmes including the Prompt Engineering for Educators lecture by Dr. Briju Thankachan (IIT Mumbai, Jan 10, 2025) and the ELTAI & Hornby Trust (UK) secondary English teaching workshop (May 30–31, 2025).',
    mobileDesc: 'Scholar Connect research forums, IIT Mumbai AI prompt engineering sessions, and Hornby Trust UK pedagogy workshops.',
    outcomes: 'Strengthened AI-integrated instructional design and secondary-level language teaching among scholars and educators.',
    stats: [
      { label: 'Format', val: 'Lectures & Forums' },
      { label: 'Partners', val: 'IITB · ELTAI · UK' },
      { label: 'Series', val: 'Scholar Connect' }
    ],
    mobileStats: [
      { label: 'Series', val: 'Scholar Connect' },
      { label: 'AI Session', val: 'IIT Mumbai' },
      { label: 'Pedagogy', val: 'Hornby UK' }
    ],
    img: '/events/scholar.jpg',
    displayOrder: 5
  },
  {
    id: 6,
    tag: 'DIGITAL PEDAGOGY',
    mobileTag: 'FYUGP COURSEWARE',
    title: 'FYUGP Extended Learning & Digital Courseware Programme',
    mobileTitle: 'FYUGP Extended Learning Courseware',
    slug: 'fyugp-extended-learning-digital-courseware',
    partner: 'Four-Year Undergraduate Programme (FYUGP), University of Kerala',
    mobilePartner: 'FYUGP, UNIV. OF KERALA',
    lead: 'Dr. Divya C. Senan & Ms. Greeshma Raveendran',
    locations: 'University of Kerala Colleges & Digital Learning Platform',
    mobileLocations: 'University of Kerala',
    desc: 'Builds innovative digital learning tools and technology-enabled courses supporting undergraduate learners under the FYUGP Ability Enhancement Course (Semester II). Flagship two-month module on Selected Literary Terms combines interactive video lessons, curated reading materials, quizzes, and self-paced assessments.',
    mobileDesc: 'Two-month self-paced digital courses combining video lessons, readings, and assessments for FYUGP Semester II learners.',
    outcomes: 'Delivered self-directed extended learning courseware aligned with Semester II Ability Enhancement Courses.',
    stats: [
      { label: 'Duration', val: '2 Months' },
      { label: 'Alignment', val: 'FYUGP Sem II AEC' },
      { label: 'Mode', val: 'Self-Paced Digital' }
    ],
    mobileStats: [
      { label: 'Duration', val: '2 Months' },
      { label: 'Track', val: 'FYUGP Sem II' },
      { label: 'Format', val: 'Interactive' }
    ],
    img: '/events/training_showcase.jpg',
    displayOrder: 6
  }
];

export const DEFAULT_RESOURCES = [
  {
    id: 1,
    slug: '4th-siet-international-conference-official-brochure',
    title: '4th SIET International Conference Official Brochure',
    category: 'Brochures',
    type: 'PDF',
    size: '1.2 MB',
    desc: 'Complete conference schedule, keynote profiles (Prof. Jan De Waters), themes on STEAM in Education, and registration guidelines.',
    date: 'March 2025',
    downloadUrl: '#'
  },
  {
    id: 2,
    slug: 'call-for-papers-siet-lense-annual-proceedings',
    title: 'Call for Papers: SIET & LEnSE Annual Educational Technology Proceedings',
    category: 'Submissions',
    type: 'PDF',
    size: '876 KB',
    desc: 'Paper formatting guidelines, submission tracks, peer review criteria, and deadlines for scholars and educational researchers.',
    date: 'February 2025',
    downloadUrl: '#'
  },
  {
    id: 3,
    slug: 'fyugp-semester-ii-extended-learning-module',
    title: 'FYUGP Semester II Extended Learning Module: Selected Literary Terms',
    category: 'Courseware',
    type: 'PDF / Interactive',
    size: '2.4 MB',
    desc: 'Technology-enabled supplementary coursework developed by Ms. Greeshma Raveendran with Dr. Divya C. Senan under University of Kerala.',
    date: 'January 2025',
    downloadUrl: '#'
  },
  {
    id: 4,
    slug: 'hands-on-activity-toolkit-school-stem-lab',
    title: 'Hands-on Activity Toolkit: School STEM Learning Lab Curriculum',
    category: 'Toolkits',
    type: 'PDF',
    size: '3.8 MB',
    desc: 'Comprehensive manual containing 50+ experiential lab activities, microcontroller coding tutorials, and robotics experiments for K-12 educators.',
    date: 'May 2025',
    downloadUrl: '#'
  },
  {
    id: 5,
    slug: 'prompt-engineering-for-higher-education-educators',
    title: 'Prompt Engineering for Higher Education Educators: Instructional Guide',
    category: 'Guides',
    type: 'PDF',
    size: '1.5 MB',
    desc: 'Curated handbook from Dr. Briju Tankachan (EdTech Society & IIT Mumbai) on leveraging generative AI tools to improve classroom instruction quality.',
    date: 'January 2025',
    downloadUrl: '#'
  },
  {
    id: 6,
    slug: 'institutional-annual-report-policy-document',
    title: 'Institutional Annual Report & Policy Document (LEnSE / CLESE 2024-2025)',
    category: 'Reports',
    type: 'PDF',
    size: '4.1 MB',
    desc: 'Detailed overview of research outcomes, state government collaborations, student participation metrics, and strategic roadmap for the upcoming academic year.',
    date: 'April 2025',
    downloadUrl: '#'
  }
];

function createPool(connStr) {
  let finalConnStr = connStr;
  if (finalConnStr.includes('sslmode=require') && !finalConnStr.includes('uselibpqcompat')) {
    finalConnStr += finalConnStr.includes('?') ? '&uselibpqcompat=true' : '?uselibpqcompat=true';
  }
  const newPool = new Pool({
    connectionString: finalConnStr,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 1200,
    idleTimeoutMillis: 10000,
    max: 10
  });
  newPool._lastConnStr = finalConnStr;
  newPool.on('error', (err) => {
    console.warn('DB idle pg client notice:', err?.message || err);
  });
  return newPool;
}

function getPool() {
  let connStr = getActiveDatabaseUrl();
  if (!connStr) {
    throw new Error("DATABASE_URL is not set.");
  }

  // If pool was cached with an older connection string or broken host, discard it
  if (globalThis._pgPool && (!globalThis._pgPool._lastConnStr || globalThis._pgPool._lastConnStr !== connStr)) {
    globalThis._pgPool = null;
    pool = null;
  }

  if (!pool && globalThis._pgPool && globalThis._pgPool._lastConnStr === connStr) {
    pool = globalThis._pgPool;
  }

  if (!pool) {
    pool = createPool(connStr);
    globalThis._pgPool = pool;
  }
  return pool;
}

export async function runQuery(queryText, params = []) {
  const currentPool = getPool();
  try {
    return await currentPool.query(queryText, params);
  } catch (err) {
    throw err;
  }
}

// Shared global cache & circuit-breaker store (survives across Next.js route bundles)
const CACHE_TTL_MS = 60 * 1000; // 60s server cache
const DB_RETRY_COOLDOWN_MS = 120 * 1000; // 120s cooldown on connection errors

function getGlobalStore() {
  if (!globalThis._lensDbStore) {
    globalThis._lensDbStore = {
      isDbOffline: false,
      lastDbCheckTime: 0,
      tablesEnsured: false,
      tableEnsuringPromise: null,
      eventsTableEnsured: false,
      eventSettingsTableEnsured: false,
      resourcesTableEnsured: false,
      caches: new Map(),
    };
  }
  return globalThis._lensDbStore;
}

function getCachedValue(key) {
  const caches = getGlobalStore().caches;
  const entry = caches.get(key);
  if (!entry) return undefined;
  if (Date.now() - entry.time < CACHE_TTL_MS) {
    return entry.value;
  }
  caches.delete(key);
  return undefined;
}

function setCachedValue(key, value) {
  getGlobalStore().caches.set(key, { value, time: Date.now() });
  return value;
}

function invalidateCachePrefix(prefix) {
  const caches = getGlobalStore().caches;
  for (const key of Array.from(caches.keys())) {
    if (key === prefix || key.startsWith(`${prefix}:`)) {
      caches.delete(key);
    }
  }
}

export function invalidateEventsCache() {
  invalidateCachePrefix('events');
}

export function invalidateEventSettingsCache() {
  invalidateCachePrefix('event_settings');
}

export function invalidateNewsCache() {
  invalidateCachePrefix('news');
}

export function invalidateResourcesCache() {
  invalidateCachePrefix('resources');
}

function markDbOnline() {
  const store = getGlobalStore();
  store.isDbOffline = false;
}

function markDbOffline(err) {
  const store = getGlobalStore();
  store.isDbOffline = true;
  store.lastDbCheckTime = Date.now();
  console.warn("DB marked offline for 60s cooldown:", err?.message || err);
}

function shouldAttemptDb() {
  const store = getGlobalStore();
  if (!store.isDbOffline) return true;
  if (Date.now() - store.lastDbCheckTime > DB_RETRY_COOLDOWN_MS) {
    return true;
  }
  return false;
}

async function queryWithTableInit(queryText, params = []) {
  const currentPool = getPool();
  try {
    const res = await currentPool.query(queryText, params);
    markDbOnline();
    return res;
  } catch (err) {
    if (err?.code === '42P01' || err?.code === '42703') {
      await ensureTablesExist();
      const retryRes = await currentPool.query(queryText, params);
      markDbOnline();
      return retryRes;
    }
    throw err;
  }
}

// Ensure tables & columns exist before querying
async function ensureTablesExist() {
  const store = getGlobalStore();
  if (store.tablesEnsured) return;
  if (!shouldAttemptDb()) return; // Circuit breaker: don't attempt if DB is offline/unreachable
  if (store.tableEnsuringPromise) return store.tableEnsuringPromise;

  store.tableEnsuringPromise = (async () => {
    const currentPool = getPool();
    try {
      // Execute independent table DDL batches in parallel (1 round-trip instead of 6)
      await Promise.all([
        currentPool.query(`
          CREATE TABLE IF NOT EXISTS events (
            id SERIAL PRIMARY KEY,
            date_day VARCHAR(255) NOT NULL,
            date_month VARCHAR(255) NOT NULL,
            date_year VARCHAR(255) NOT NULL,
            category VARCHAR(255) NOT NULL,
            title VARCHAR(255) NOT NULL,
            subtitle TEXT,
            image_url TEXT NOT NULL,
            filter_type VARCHAR(255) NOT NULL,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
          );
          ALTER TABLE events ADD COLUMN IF NOT EXISTS details JSONB;
          ALTER TABLE events ADD COLUMN IF NOT EXISTS slug VARCHAR(255);
          CREATE UNIQUE INDEX IF NOT EXISTS idx_events_slug ON events(slug);
          
          CREATE TABLE IF NOT EXISTS event_registrations (
            id SERIAL PRIMARY KEY,
            event_slug VARCHAR(255) NOT NULL,
            name VARCHAR(255) NOT NULL,
            phone VARCHAR(255) NOT NULL,
            dob VARCHAR(255) NOT NULL,
            institution VARCHAR(255),
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
          );
          CREATE INDEX IF NOT EXISTS idx_event_registrations_slug ON event_registrations(event_slug);

          -- Backfill missing slugs safely for any legacy events without a slug
          UPDATE events 
          SET slug = LOWER(REGEXP_REPLACE(REGEXP_REPLACE(title, '[^a-zA-Z0-9\s-]', '', 'g'), '\s+', '-', 'g')) || '-' || id 
          WHERE (slug IS NULL OR slug = '');
        `),
        currentPool.query(`
          CREATE TABLE IF NOT EXISTS news (
            id SERIAL PRIMARY KEY,
            tag VARCHAR(100),
            category VARCHAR(100),
            title VARCHAR(255),
            "desc" TEXT,
            date VARCHAR(100),
            image_url VARCHAR(500)
          );
          ALTER TABLE news ADD COLUMN IF NOT EXISTS slug VARCHAR(255);
          ALTER TABLE news ADD COLUMN IF NOT EXISTS details JSONB;
          ALTER TABLE news ADD COLUMN IF NOT EXISTS author VARCHAR(100);
          ALTER TABLE news ADD COLUMN IF NOT EXISTS read_time VARCHAR(50);
          CREATE UNIQUE INDEX IF NOT EXISTS idx_news_slug ON news(slug);
        `),
        currentPool.query(`
          CREATE TABLE IF NOT EXISTS resources (
            id SERIAL PRIMARY KEY,
            slug VARCHAR(255),
            title VARCHAR(255),
            category VARCHAR(100),
            type VARCHAR(100),
            size VARCHAR(50),
            "desc" TEXT,
            date VARCHAR(100),
            download_url VARCHAR(500),
            cover_type VARCHAR(50),
            theme_color VARCHAR(50),
            custom_badge VARCHAR(50),
            cover_image VARCHAR(500),
            cover_title VARCHAR(255),
            cover_subtitle VARCHAR(255),
            cover_date VARCHAR(100)
          );
          ALTER TABLE resources ADD COLUMN IF NOT EXISTS slug VARCHAR(255);
          ALTER TABLE resources ADD COLUMN IF NOT EXISTS cover_title VARCHAR(255);
          ALTER TABLE resources ADD COLUMN IF NOT EXISTS cover_subtitle VARCHAR(255);
          ALTER TABLE resources ADD COLUMN IF NOT EXISTS cover_date VARCHAR(100);
        `),
        currentPool.query(`
          CREATE TABLE IF NOT EXISTS initiatives (
            id SERIAL PRIMARY KEY,
            slug VARCHAR(255),
            tag VARCHAR(255),
            mobile_tag VARCHAR(255),
            title VARCHAR(255) NOT NULL,
            mobile_title VARCHAR(255),
            partner VARCHAR(255),
            mobile_partner VARCHAR(255),
            lead VARCHAR(255),
            locations TEXT,
            mobile_locations TEXT,
            "desc" TEXT,
            mobile_desc TEXT,
            outcomes TEXT,
            stats JSONB DEFAULT '[]'::jsonb,
            mobile_stats JSONB DEFAULT '[]'::jsonb,
            img TEXT,
            display_order INT DEFAULT 0,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
          );
          CREATE UNIQUE INDEX IF NOT EXISTS idx_initiatives_slug ON initiatives(slug);
        `),
        currentPool.query(`
          CREATE TABLE IF NOT EXISTS enquiries (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            organization VARCHAR(255),
            subject VARCHAR(255),
            message TEXT NOT NULL,
            status VARCHAR(50) DEFAULT 'unread',
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
          );
        `),
        currentPool.query(`
          CREATE TABLE IF NOT EXISTS event_settings (
            id INT PRIMARY KEY DEFAULT 1,
            hero_tag VARCHAR(255) DEFAULT 'EVENTS',
            hero_title TEXT DEFAULT 'Discover. Learn.\nConnect.',
            hero_subtitle TEXT DEFAULT 'Explore our conferences, workshops, lectures, courses and STEM initiatives that inspire learning and create sustainable impact.',
            hero_image TEXT DEFAULT '/events/e1.png',
            featured_tag VARCHAR(255) DEFAULT 'FEATURED INITIATIVE',
            featured_title VARCHAR(255) DEFAULT 'STEM 4 Girls',
            featured_subtitle TEXT DEFAULT 'Creating opportunities.<br/>Inspiring futures.',
            featured_image TEXT DEFAULT 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop',
            featured_link TEXT DEFAULT '#',
            stat1_number VARCHAR(100) DEFAULT '56+',
            stat1_text TEXT DEFAULT 'Gifted Students<br/>Supported',
            stat2_number VARCHAR(100) DEFAULT '44',
            stat2_text TEXT DEFAULT 'Schools in<br/>Kerala',
            stat3_number VARCHAR(100) DEFAULT '41',
            stat3_text TEXT DEFAULT 'Educational<br/>Districts',
            stat4_number VARCHAR(100) DEFAULT '6+',
            stat4_text TEXT DEFAULT 'Programmes<br/>Organized',
            newsletter_title VARCHAR(255) DEFAULT 'Stay updated',
            newsletter_text TEXT DEFAULT 'Subscribe to our newsletter for upcoming events, insights and more.',
            featured_initiatives JSONB DEFAULT '[]'::jsonb,
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
          );
          INSERT INTO event_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
        `),
      ]);

      // Seed default initiatives if table is empty
      const initCountRes = await currentPool.query('SELECT COUNT(*) as count FROM initiatives');
      if (parseInt(initCountRes.rows[0]?.count || '0', 10) === 0) {
        const defaultInits = [
          {
            tag: 'STATE-WIDE FLAGSHIP',
            mobileTag: 'STATE-WIDE FLAGSHIP',
            title: "State-wide 'STEM 4 Girls' Camp Series",
            mobileTitle: "State-wide 'STEM 4 Girls' Camp Series",
            partner: 'Indian Council for Social Science Research (ICSSR), New Delhi',
            mobilePartner: 'ICSSR, NEW DELHI',
            lead: 'Department of Education, University of Kerala',
            locations: 'Puthoor (Kollam), Paruthippally (Thiruvananthapuram), Nedumkandam (Idukki)',
            mobileLocations: 'Puthoor (Kollam) & more',
            desc: 'Supported by funding from ICSSR, this state-wide initiative empowers young women from economically and socially disadvantaged families across Kerala by delivering hands-on robotics, microcontroller coding, and scientific problem-solving camps.',
            mobileDesc: 'Empowering young women through hands-on STEM learning, mentorship, and exposure to future opportunities.',
            outcomes: 'Inaugurated by Finance Minister Sri. K. N. Balagopal; over 500+ girls empowered.',
            stats: [
              { label: 'Districts Covered', val: '3 Selected' },
              { label: 'Participants', val: '500+ Girls' },
              { label: 'Support Model', val: '100% Free / Funded' }
            ],
            mobileStats: [
              { label: 'Districts', val: '3' },
              { label: 'Girls', val: '500+' },
              { label: 'Free / Funded', val: '100%' }
            ],
            img: '/events/workshop.jpg',
            displayOrder: 1
          },
          {
            tag: 'GOVERNMENT OF KERALA COLLABORATION',
            mobileTag: 'GOVERNMENT COLLABORATION',
            title: 'STEM Training for Gifted Students Across 41 Educational Districts',
            mobileTitle: 'STEM Training for Gifted Students Across 41 Districts',
            partner: 'State Institute of Educational Technology (SIET), Govt. of Kerala',
            mobilePartner: 'SIET, GOVT. OF KERALA',
            lead: 'LEnSE & Department of General Education',
            locations: 'All 41 Educational Districts across Kerala',
            mobileLocations: 'All 41 Educational Districts',
            desc: 'A comprehensive state-level program identifying and nurturing gifted school students. Features 3-day residential STEM bootcamps, hands-on science kits, and mentorship from leading educators.',
            mobileDesc: 'Identifying and nurturing gifted students through residential camps and expert sessions.',
            outcomes: 'Inaugurated by Hon’ble Education Minister Sri. V. Sivankutty at ASTI Manvila.',
            stats: [
              { label: 'Educational Districts', val: '41 Districts' },
              { label: 'Schools Engaged', val: '44 Schools' },
              { label: 'Gifted Cohort', val: 'State-wide Selection' }
            ],
            mobileStats: [
              { label: 'Districts', val: '41' },
              { label: 'Schools', val: '44' },
              { label: 'Selection', val: 'State-wide' }
            ],
            img: '/events/events_book_plant.jpg',
            displayOrder: 2
          },
          {
            tag: 'GLOBAL ACADEMIC ENGAGEMENT',
            mobileTag: 'GLOBAL ACADEMIC ENGAGEMENT',
            title: 'LEnSE – Clarkson University International STEM Partnership',
            mobileTitle: 'LEnSE – Clarkson University International STEM Partnership',
            partner: 'STEM Centre, Clarkson University, USA',
            mobilePartner: 'CLARKSON UNIVERSITY, USA',
            lead: 'Dr. Divya C. Senan & Prof. Jan De Waters',
            locations: 'Kerala & New York, USA',
            mobileLocations: 'Kerala & New York, USA',
            desc: 'Brings international expertise, clean technology benchmarks, and advanced learning engineering to Kerala educators. Facilitates joint faculty exchange and sustainable curriculum frameworks.',
            mobileDesc: 'Bringing global expertise, research collaboration, and advanced learning opportunities to Kerala.',
            outcomes: 'Keynote addresses at the 4th SIET International Conference on Educational Technology.',
            stats: [
              { label: 'Scope', val: 'International' },
              { label: 'Focus Area', val: 'Clean Tech & Pedagogy' },
              { label: 'Exchange', val: 'Faculty & Scholars' }
            ],
            mobileStats: [
              { label: 'Scope', val: 'International' },
              { label: 'Pedagogy', val: 'Clean Tech &' },
              { label: 'Scholars', val: 'Faculty &' }
            ],
            img: '/events/conference.jpg',
            displayOrder: 3
          },
          {
            tag: 'HANDS-ON INFRASTRUCTURE',
            mobileTag: 'HANDS-ON INFRASTRUCTURE',
            title: 'Dedicated STEM Learning Lab at Kazhakkoottam',
            mobileTitle: 'Dedicated STEM Learning Lab at Kazhakkoottam',
            partner: 'LEnSE Innovation Facility',
            mobilePartner: 'LEnSE INNOVATION FACILITY',
            lead: 'Centre for Learning Engineering & Sustainability Education',
            locations: 'Kazhakkoottam Campus, Thiruvananthapuram',
            mobileLocations: 'Kazhakkoottam Campus',
            desc: 'A physical innovation hub equipped with robotics workbench gear, environmental sensors, 3D prototyping tools, and digital courseware designed for students, teachers, and prospective educators.',
            mobileDesc: 'A hands-on innovation hub with robotics workbench gear, environmental sensors, 3D prototyping tools, and more.',
            outcomes: 'Daily experiential learning workshops and teacher capacity building sessions.',
            stats: [
              { label: 'Facility Type', val: 'Activity Lab' },
              { label: 'Modules', val: '50+ Lab Activities' },
              { label: 'Audience', val: 'K-12 & Teacher Trainees' }
            ],
            mobileStats: [
              { label: 'Facility Type', val: 'Activity Lab' },
              { label: 'Activities', val: '50+ Lab' },
              { label: 'Audience', val: 'K-12 & Teachers' }
            ],
            img: '/events/scholar.jpg',
            displayOrder: 4
          }
        ];

        for (const item of defaultInits) {
          const itemSlug = slugify(item.title) || `initiative-${item.displayOrder}`;
          await currentPool.query(`
            INSERT INTO initiatives (
              slug, tag, mobile_tag, title, mobile_title, partner, mobile_partner,
              lead, locations, mobile_locations, "desc", mobile_desc, outcomes,
              stats, mobile_stats, img, display_order
            ) VALUES (
              $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15::jsonb, $16, $17
            ) ON CONFLICT (slug) DO NOTHING;
          `, [
            itemSlug,
            item.tag,
            item.mobileTag,
            item.title,
            item.mobileTitle,
            item.partner,
            item.mobilePartner,
            item.lead,
            item.locations,
            item.mobileLocations,
            item.desc,
            item.mobileDesc,
            item.outcomes,
            JSON.stringify(item.stats || []),
            JSON.stringify(item.mobileStats || []),
            item.img,
            item.displayOrder
          ]);
        }
      }

      store.tablesEnsured = true;
      markDbOnline();
    } catch (error) {
      markDbOffline(error);
    } finally {
      store.tableEnsuringPromise = null;
    }
  })();

  return store.tableEnsuringPromise;
}

// ==========================================
// EVENTS CRUD
// ==========================================

export async function ensureEventsTableExist(pool) {
  const store = getGlobalStore();
  if (store.eventsTableEnsured) return;
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS events (
        id SERIAL PRIMARY KEY,
        date_day VARCHAR(255) NOT NULL DEFAULT '01',
        date_month VARCHAR(255) NOT NULL DEFAULT 'JAN',
        date_year VARCHAR(255) NOT NULL DEFAULT '2025',
        category VARCHAR(255) NOT NULL DEFAULT 'CONFERENCE',
        title VARCHAR(255) NOT NULL,
        subtitle TEXT,
        image_url TEXT NOT NULL DEFAULT '/events/e1.png',
        filter_type VARCHAR(255) NOT NULL DEFAULT 'Conferences',
        details JSONB DEFAULT '{}'::jsonb,
        slug VARCHAR(255),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);
  } catch (e) {
    console.warn("Table create check (events):", e?.message || e);
  }

  try {
    await pool.query(`ALTER TABLE events ALTER COLUMN title TYPE TEXT;`);
    await pool.query(`ALTER TABLE events ALTER COLUMN category TYPE TEXT;`);
  } catch (_) {}

  try {
    await pool.query(`ALTER TABLE events ADD COLUMN IF NOT EXISTS details JSONB DEFAULT '{}'::jsonb;`);
  } catch (_) {}

  try {
    await pool.query(`ALTER TABLE events ADD COLUMN IF NOT EXISTS slug VARCHAR(255);`);
  } catch (_) {}

  try {
    await pool.query(`
      UPDATE events 
      SET slug = LOWER(REGEXP_REPLACE(REGEXP_REPLACE(COALESCE(title, 'event'), '[^a-zA-Z0-9\\s-]', '', 'g'), '\\s+', '-', 'g')) || '-' || id 
      WHERE (slug IS NULL OR slug = '');
    `);
  } catch (_) {}

  try {
    await pool.query(`CREATE UNIQUE INDEX IF NOT EXISTS idx_events_slug ON events(slug);`);
  } catch (_) {}

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS event_registrations (
        id SERIAL PRIMARY KEY,
        event_slug VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(255) NOT NULL,
        dob VARCHAR(255) NOT NULL,
        institution VARCHAR(255),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS idx_event_registrations_slug ON event_registrations(event_slug);
    `);
  } catch (_) {}
  getGlobalStore().eventsTableEnsured = true;
}

export const DEFAULT_EVENTS = [
  {
    id: 1,
    slug: 'siet-international-conference-2025',
    title: '4th SIET International Conference on Educational Technology',
    subtitle: 'Transforming STEM Pedagogy Through Sustainable Learning Engineering',
    dateDay: '24',
    dateMonth: 'MAR',
    dateYear: '2025',
    category: 'CONFERENCE',
    imageUrl: '/events/conference.jpg',
    filterType: 'Conferences',
    registrationCount: 124,
    details: {
      time: '09:30 AM - 05:00 PM IST',
      venue: 'University Senate Hall, Thiruvananthapuram',
      mode: 'Hybrid (In-person & Virtual)',
      organizedBy: 'LEnSE & SIET Kerala',
      chiefGuest: 'Prof. Jan De Waters (Clarkson University, USA)',
      aboutText: 'The 4th SIET International Conference convenes researchers, educators, and curriculum planners to examine next-generation STEM learning engineering frameworks, clean technology benchmarks, and participatory research models.',
      highlights: [
        { title: 'Global Keynotes', desc: 'Featured address by Prof. Jan De Waters, Clarkson University, NY.' },
        { title: 'Research Tracks', desc: 'Over 40 peer-reviewed research papers in STEAM pedagogy.' },
        { title: 'Hands-on Workshops', desc: 'Microcontroller prototyping and sustainable lab toolkits.' }
      ],
      speakers: [
        { name: 'Dr. Divya C. Senan', role: 'Director, LEnSE', topic: 'Learning Engineering in Higher Education' },
        { name: 'Prof. Jan De Waters', role: 'Clarkson University, USA', topic: 'Clean Energy & STEAM Benchmarks' }
      ],
      resources: []
    }
  }
];

function getEventsFilePath() {
  const dir = path.join(process.cwd(), 'data');
  const lensDir = path.join(process.cwd(), 'lens', 'data');
  const targetDir = fs.existsSync(lensDir) ? lensDir : dir;
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  return path.join(targetDir, 'events.json');
}

let lastWrittenJson = '';
export function saveLocalEvents(events) {
  try {
    globalThis._localEventsCache = events;
    const jsonStr = JSON.stringify(events, null, 2);
    if (jsonStr === lastWrittenJson) return;
    lastWrittenJson = jsonStr;
    const p = getEventsFilePath();
    fs.writeFileSync(p, jsonStr, 'utf8');
    try {
      globalThis._localEventsMtimeMs = fs.statSync(p).mtimeMs;
    } catch (_) {}
  } catch (err) {
    console.warn("Error writing events to local storage:", err?.message || err);
  }
}

export function readLocalEvents() {
  const p = getEventsFilePath();
  let diskMtime = 0;
  try {
    if (fs.existsSync(p)) {
      diskMtime = fs.statSync(p).mtimeMs;
    }
  } catch (_) {}

  if (
    globalThis._localEventsCache &&
    Array.isArray(globalThis._localEventsCache) &&
    globalThis._localEventsCache.length > 0 &&
    (!diskMtime || globalThis._localEventsMtimeMs === diskMtime)
  ) {
    return globalThis._localEventsCache;
  }
  try {
    if (diskMtime && fs.existsSync(p)) {
      const content = fs.readFileSync(p, 'utf8');
      lastWrittenJson = content;
      const data = JSON.parse(content);
      if (Array.isArray(data) && data.length > 0) {
        globalThis._localEventsCache = data;
        globalThis._localEventsMtimeMs = diskMtime;
        return data;
      }
    }
  } catch (_) {}
  globalThis._localEventsCache = DEFAULT_EVENTS;
  globalThis._localEventsMtimeMs = diskMtime;
  return DEFAULT_EVENTS;
}

// Fetch all events from DB (60s server TTL cache + grouped LEFT JOIN + local fallback)
export async function getEvents() {
  try {
    const p = getEventsFilePath();
    if (fs.existsSync(p)) {
      const diskMtime = fs.statSync(p).mtimeMs;
      if (globalThis._localEventsMtimeMs && globalThis._localEventsMtimeMs !== diskMtime) {
        invalidateEventsCache();
      }
    }
  } catch (_) {}

  const cached = getCachedValue('events:all');
  if (cached) {
    return cached;
  }

  let dbEvents = [];
  if (shouldAttemptDb()) {
    try {
      const res = await queryWithTableInit(`
        SELECT e.*,
               COALESCE(SUM(rc.cnt), 0)::int AS registration_count
        FROM events e
        LEFT JOIN (
          SELECT event_slug, COUNT(*)::int AS cnt
          FROM event_registrations
          GROUP BY event_slug
        ) rc ON (rc.event_slug = e.slug OR rc.event_slug = e.id::text)
        GROUP BY e.id
        ORDER BY e.id DESC
      `);
      dbEvents = res.rows.map(row => ({
        id: row.id,
        slug: row.slug || slugify(row.title) || String(row.id),
        dateDay: row.date_day,
        dateMonth: row.date_month,
        dateYear: row.date_year,
        category: row.category,
        title: row.title,
        subtitle: row.subtitle,
        imageUrl: row.image_url,
        filterType: row.filter_type,
        registrationCount: parseInt(row.registration_count, 10) || 0,
        details: row.details || {}
      }));
    } catch (error) {
      markDbOffline(error);
    }
  }

  // Merge DB events and local events seamlessly
  const local = readLocalEvents();
  const mergedMap = new Map();
  for (const e of dbEvents) {
    mergedMap.set(String(e.slug || e.id), e);
  }
  for (const e of local) {
    const key = String(e.slug || e.id);
    if (!mergedMap.has(key)) {
      mergedMap.set(key, e);
    }
  }

  const sorted = sortEventsLatestFirst(Array.from(mergedMap.values()));
  return setCachedValue('events:all', sorted);
}

// Add a new event to DB with automatic local fallback & duplicate-click idempotency
export async function addEvent(eventData) {
  const { dateDay, dateMonth, dateYear, category, title, subtitle, imageUrl, filterType, details, slug, requestId } = eventData;
  const rawTitle = String(title || 'New Event').trim();
  const candidateSlug = slugify(slug || rawTitle) || `event-${Date.now()}`;
  const finalDateDay = String(dateDay || '01').trim();
  const finalDateMonth = String(dateMonth || 'JAN').toUpperCase().trim();
  const finalDateYear = String(dateYear || '2025').trim();
  const finalCategory = String(category || 'CONFERENCE').toUpperCase().trim();
  const finalFilterType = String(filterType || 'Conferences').trim();
  const finalImageUrl = String(imageUrl && String(imageUrl).trim() ? imageUrl : '/events/e1.png').trim();
  const finalSubtitle = String(subtitle || '').trim();

  if (!globalThis._eventCreateIdempotency) {
    globalThis._eventCreateIdempotency = new Map();
  }
  const idempMap = globalThis._eventCreateIdempotency;
  const now = Date.now();
  for (const [k, v] of idempMap.entries()) {
    if (now - v.timestamp > 60000) idempMap.delete(k);
  }

  const reqKey = requestId ? `req:${String(requestId).trim()}` : null;
  const fpKey = `fp:${rawTitle.toLowerCase()}|${finalDateDay}|${finalDateMonth}|${finalDateYear}`;

  const existingReq = reqKey ? idempMap.get(reqKey) : null;
  if (existingReq) {
    if (existingReq.result) return existingReq.result;
    if (existingReq.promise) return existingReq.promise;
  }

  const existingFp = idempMap.get(fpKey);
  if (existingFp && now - existingFp.timestamp < 15000) {
    if (existingFp.result) return existingFp.result;
    if (existingFp.promise) return existingFp.promise;
  }

  const executeInsert = async () => {
    invalidateEventsCache();

    // 1. Try PostgreSQL insertion ONLY if DB is available
    if (shouldAttemptDb()) {
      try {
        const currentPool = getPool();
        await ensureEventsTableExist(currentPool);
        const finalSlug = await generateUniqueSlug(currentPool, 'events', candidateSlug);
        const query = `
          INSERT INTO events (slug, date_day, date_month, date_year, category, title, subtitle, image_url, filter_type, details)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb)
          RETURNING *;
        `;
        const values = [
          finalSlug,
          finalDateDay,
          finalDateMonth,
          finalDateYear,
          finalCategory,
          rawTitle,
          finalSubtitle,
          finalImageUrl,
          finalFilterType,
          JSON.stringify(details || {})
        ];

        const res = await currentPool.query(query, values);
        if (res && res.rows.length > 0) {
          markDbOnline();
          const row = res.rows[0];
          const newEvent = {
            id: row.id,
            slug: row.slug || finalSlug,
            dateDay: row.date_day,
            dateMonth: row.date_month,
            dateYear: row.date_year,
            category: row.category,
            title: row.title,
            subtitle: row.subtitle,
            imageUrl: row.image_url,
            filterType: row.filter_type,
            registrationCount: 0,
            details: row.details || {}
          };
          // Keep local store in sync
          const local = readLocalEvents().filter(e => String(e.id) !== String(newEvent.id) && e.slug !== newEvent.slug);
          saveLocalEvents([newEvent, ...local]);
          invalidateEventsCache();
          return newEvent;
        }
      } catch (dbErr) {
        markDbOffline(dbErr);
      }
    }

    // 2. Instant Local Fallback Persistence (0ms)
    const localEvents = readLocalEvents();
    let uniqueSlug = candidateSlug;
    let counter = 1;
    while (localEvents.some(e => e.slug === uniqueSlug)) {
      uniqueSlug = `${candidateSlug}-${counter++}`;
    }

    const fallbackEvent = {
      id: Date.now(),
      slug: uniqueSlug,
      dateDay: finalDateDay,
      dateMonth: finalDateMonth,
      dateYear: finalDateYear,
      category: finalCategory,
      title: rawTitle,
      subtitle: finalSubtitle,
      imageUrl: finalImageUrl,
      filterType: finalFilterType,
      registrationCount: 0,
      details: typeof details === 'object' && details !== null ? details : {}
    };

    saveLocalEvents([fallbackEvent, ...localEvents]);
    invalidateEventsCache();
    return fallbackEvent;
  };

  const entry = { timestamp: now, promise: null, result: null };
  const promise = executeInsert()
    .then((created) => {
      entry.result = created;
      return created;
    })
    .catch((err) => {
      if (reqKey) idempMap.delete(reqKey);
      idempMap.delete(fpKey);
      throw err;
    });

  entry.promise = promise;
  if (reqKey) idempMap.set(reqKey, entry);
  idempMap.set(fpKey, entry);
  return promise;
}

// Update an existing event in DB (by numeric ID or slug) with local fallback
export async function updateEvent(idOrSlug, eventData) {
  invalidateEventsCache();
  const { dateDay, dateMonth, dateYear, category, title, subtitle, imageUrl, filterType, details, slug } = eventData;

  // 1. Try PostgreSQL update ONLY if DB is available
  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureEventsTableExist(currentPool);
      const existing = await getEventById(idOrSlug);
      if (existing) {
        const canUseNumericId = existing.id && Number(existing.id) < 2147483647;
        const candidateSlug = slug || existing.slug || slugify(title || existing.title);
        const finalSlug = await generateUniqueSlug(currentPool, 'events', candidateSlug, canUseNumericId ? existing.id : null);

        const finalDateDay = String(dateDay !== undefined ? dateDay : existing.dateDay || '01').trim();
        const finalDateMonth = String(dateMonth !== undefined ? dateMonth : existing.dateMonth || 'JAN').toUpperCase().trim();
        const finalDateYear = String(dateYear !== undefined ? dateYear : existing.dateYear || '2025').trim();
        const finalCategory = String(category !== undefined ? category : existing.category || 'CONFERENCE').toUpperCase().trim();
        const finalFilterType = String(filterType !== undefined ? filterType : existing.filterType || 'Conferences').trim();
        const finalImageUrl = String(imageUrl !== undefined && String(imageUrl).trim() ? imageUrl : existing.imageUrl || '/events/e1.png').trim();
        const finalSubtitle = String(subtitle !== undefined ? subtitle : existing.subtitle || '').trim();
        const finalTitle = String(title !== undefined ? title : existing.title).trim();

        const query = canUseNumericId
          ? `UPDATE events SET slug = $1, date_day = $2, date_month = $3, date_year = $4, category = $5,
                 title = $6, subtitle = $7, image_url = $8, filter_type = $9, details = $10::jsonb
             WHERE id = $11 RETURNING *;`
          : `UPDATE events SET slug = $1, date_day = $2, date_month = $3, date_year = $4, category = $5,
                 title = $6, subtitle = $7, image_url = $8, filter_type = $9, details = $10::jsonb
             WHERE slug = $11 RETURNING *;`;

        const values = [
          finalSlug,
          finalDateDay,
          finalDateMonth,
          finalDateYear,
          finalCategory,
          finalTitle,
          finalSubtitle,
          finalImageUrl,
          finalFilterType,
          JSON.stringify(details !== undefined ? details : (existing.details || {})),
          canUseNumericId ? existing.id : String(existing.slug || idOrSlug)
        ];

        const res = await currentPool.query(query, values);
        if (res && res.rows.length > 0) {
          markDbOnline();
          const row = res.rows[0];
          const updated = {
            id: row.id,
            slug: row.slug,
            dateDay: row.date_day,
            dateMonth: row.date_month,
            dateYear: row.date_year,
            category: row.category,
            title: row.title,
            subtitle: row.subtitle,
            imageUrl: row.image_url,
            filterType: row.filter_type,
            registrationCount: existing.registrationCount || 0,
            details: row.details || {}
          };
          const local = readLocalEvents().map(e => (String(e.id) === String(updated.id) || e.slug === updated.slug) ? updated : e);
          saveLocalEvents(local);
          invalidateEventsCache();
          return updated;
        }
      }
    } catch (dbErr) {
      markDbOffline(dbErr);
    }
  }

  // 2. Instant Local Fallback Update (0ms)
  const localEvents = readLocalEvents();
  const idx = localEvents.findIndex(e => String(e.id) === String(idOrSlug) || e.slug === String(idOrSlug));
  if (idx !== -1) {
    const existing = localEvents[idx];
    const updated = {
      ...existing,
      ...eventData,
      id: existing.id,
      slug: slug || existing.slug || (eventData.title ? slugify(eventData.title) : existing.slug),
      details: {
        ...(existing.details || {}),
        ...(eventData.details || {})
      }
    };
    localEvents[idx] = updated;
    saveLocalEvents(localEvents);
    invalidateEventsCache();
    return updated;
  }

  // If not found in local events either, add it as a new event
  return await addEvent({ ...eventData, slug: idOrSlug });
}

function collectEventAssetUrls(evt) {
  const urls = [];
  if (!evt) return urls;
  if (evt.imageUrl || evt.image_url) urls.push(evt.imageUrl || evt.image_url);
  const details = evt.details && typeof evt.details === 'object' ? evt.details : {};
  if (Array.isArray(details.speakers)) {
    for (const sp of details.speakers) {
      if (sp?.imageUrl) urls.push(sp.imageUrl);
    }
  }
  if (Array.isArray(details.resources)) {
    for (const r of details.resources) {
      if (r?.link && r.link !== '#') urls.push(r.link);
    }
  }
  return urls.filter(Boolean);
}

// Delete an event from DB (by numeric ID or slug) with local fallback
export async function deleteEvent(idOrSlug, slugFallback) {
  invalidateEventsCache();
  const p1 = idOrSlug != null ? String(idOrSlug).trim() : '';
  const p2 = slugFallback != null ? String(slugFallback).trim() : '';
  const urlsToClean = [];
  let remainingEvents = [];

  // 1. Try DB deletion
  try {
    const currentPool = getPool();
    if (p1 || p2) {
      const res = await currentPool.query(`
        DELETE FROM events 
        WHERE (id::text = $1 AND $1 != '') 
           OR (slug IS NOT NULL AND slug = $1 AND $1 != '')
           OR ($2 != '' AND (id::text = $2 OR (slug IS NOT NULL AND slug = $2)))
        RETURNING id, slug, image_url, details;
      `, [p1, p2]);
      for (const row of res.rows) {
        urlsToClean.push(...collectEventAssetUrls({ imageUrl: row.image_url, details: row.details }));
      }
      const remRes = await currentPool.query('SELECT id, image_url, details FROM events;').catch(() => null);
      if (remRes?.rows) {
        remainingEvents = remRes.rows;
      }
      currentPool.query(
        'DELETE FROM event_registrations WHERE event_slug = $1 OR event_slug = $2',
        [p1, p2]
      ).catch(() => {});
    }
  } catch (dbErr) {
    console.warn("DB delete event notice:", dbErr?.message || dbErr);
  }

  // 2. Also delete from local fallback storage
  const allLocal = readLocalEvents();
  for (const e of allLocal) {
    const matches =
      String(e.id) === p1 || e.slug === p1 ||
      (p2 && (String(e.id) === p2 || e.slug === p2));
    if (matches) {
      urlsToClean.push(...collectEventAssetUrls(e));
    }
  }
  const local = allLocal.filter(e => 
    String(e.id) !== p1 && e.slug !== p1 &&
    (!p2 || (String(e.id) !== p2 && e.slug !== p2))
  );
  saveLocalEvents(local);
  invalidateEventsCache();

  if (remainingEvents.length === 0) {
    remainingEvents = local;
  }

  if (urlsToClean.length > 0) {
    await enqueueCloudinaryAssetsForDeletion(urlsToClean, `event-${p1 || p2}`, remainingEvents);
  }

  return { success: true, id: idOrSlug, slug: slugFallback };
}

// Get single event by ID or Slug (cached + DB first, local fallback)
export async function getEventById(idOrSlug) {
  const p = idOrSlug != null ? String(idOrSlug).trim() : '';
  if (!p) return null;

  const cacheKey = `events:item:${p}`;
  const cachedItem = getCachedValue(cacheKey);
  if (cachedItem !== undefined) return cachedItem;

  const cachedList = getCachedValue('events:all');
  if (Array.isArray(cachedList)) {
    const fromList = cachedList.find(e => String(e.id) === p || e.slug === p);
    if (fromList) return fromList;
  }

  // 1. Try DB only if DB is available
  if (shouldAttemptDb() && (!/^\d+$/.test(p) || Number(p) < 2147483647)) {
    try {
      const res = await queryWithTableInit(
        'SELECT * FROM events WHERE slug = $1 OR id::text = $1 LIMIT 1;',
        [p]
      );
      if (res && res.rows.length > 0) {
        const row = res.rows[0];
        const eventItem = {
          id: row.id,
          slug: row.slug || slugify(row.title) || String(row.id),
          dateDay: row.date_day,
          dateMonth: row.date_month,
          dateYear: row.date_year,
          category: row.category,
          title: row.title,
          subtitle: row.subtitle,
          imageUrl: row.image_url,
          filterType: row.filter_type,
          registrationCount: 0,
          details: row.details || {}
        };
        return setCachedValue(cacheKey, eventItem);
      }
    } catch (err) {
      markDbOffline(err);
    }
  }

  // 2. Check local fallback storage (instant 0ms)
  const local = readLocalEvents();
  const found = local.find(e => String(e.id) === p || e.slug === p);
  if (found) return found;

  return null;
}

// ==========================================
// EVENT SETTINGS
// ==========================================

export const DEFAULT_EVENT_SETTINGS = {
  id: 1,
  heroTag: 'EVENTS',
  heroTitle: 'Discover. Learn.\nConnect.',
  heroSubtitle: 'Explore our conferences, workshops, lectures, courses and STEM initiatives that inspire learning and create sustainable impact.',
  heroImage: '/events/e1.png',
  featuredTag: 'FEATURED INITIATIVE',
  featuredTitle: 'STEM 4 Girls',
  featuredSubtitle: 'Creating opportunities.<br/>Inspiring futures.',
  featuredImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop',
  featuredLink: '#',
  featuredInitiatives: [],
  stat1Number: '56+',
  stat1Text: 'Gifted Students<br/>Supported',
  stat2Number: '44',
  stat2Text: 'Schools in<br/>Kerala',
  stat3Number: '41',
  stat3Text: 'Educational<br/>Districts',
  stat4Number: '6+',
  stat4Text: 'Programmes<br/>Organized',
  newsletterTitle: 'Stay updated',
  newsletterText: 'Subscribe to our newsletter for upcoming events, insights and more.'
};

async function ensureEventSettingsTable(currentPool) {
  const store = getGlobalStore();
  if (store.eventSettingsTableEnsured) return;
  try {
    await currentPool.query(`
      CREATE TABLE IF NOT EXISTS event_settings (
        id INT PRIMARY KEY DEFAULT 1,
        hero_tag VARCHAR(255) DEFAULT 'EVENTS',
        hero_title TEXT DEFAULT 'Discover. Learn.\nConnect.',
        hero_subtitle TEXT DEFAULT 'Explore our conferences, workshops, lectures, courses and STEM initiatives that inspire learning and create sustainable impact.',
        hero_image TEXT DEFAULT '/events/e1.png',
        featured_tag VARCHAR(255) DEFAULT 'FEATURED INITIATIVE',
        featured_title VARCHAR(255) DEFAULT 'STEM 4 Girls',
        featured_subtitle TEXT DEFAULT 'Creating opportunities.<br/>Inspiring futures.',
        featured_image TEXT DEFAULT 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop',
        featured_link TEXT DEFAULT '#',
        stat1_number VARCHAR(100) DEFAULT '56+',
        stat1_text TEXT DEFAULT 'Gifted Students<br/>Supported',
        stat2_number VARCHAR(100) DEFAULT '44',
        stat2_text TEXT DEFAULT 'Schools in<br/>Kerala',
        stat3_number VARCHAR(100) DEFAULT '41',
        stat3_text TEXT DEFAULT 'Educational<br/>Districts',
        stat4_number VARCHAR(100) DEFAULT '6+',
        stat4_text TEXT DEFAULT 'Programmes<br/>Organized',
        newsletter_title VARCHAR(255) DEFAULT 'Stay updated',
        newsletter_text TEXT DEFAULT 'Subscribe to our newsletter for upcoming events, insights and more.',
        featured_initiatives JSONB DEFAULT '[]'::jsonb,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
      INSERT INTO event_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
    `);
    store.eventSettingsTableEnsured = true;
  } catch (e) {
    console.error('Error creating event_settings table:', e?.message || e);
  }
}

export async function getEventSettings() {
  const cached = getCachedValue('event_settings:1');
  if (cached) {
    return cached;
  }
  if (!shouldAttemptDb()) {
    return DEFAULT_EVENT_SETTINGS;
  }

  try {
    const currentPool = getPool();
    let res;
    try {
      res = await currentPool.query('SELECT * FROM event_settings WHERE id = 1 LIMIT 1;');
    } catch (err) {
      if (err.code === '42P01') {
        await ensureEventSettingsTable(currentPool);
        res = await currentPool.query('SELECT * FROM event_settings WHERE id = 1 LIMIT 1;');
      } else {
        throw err;
      }
    }
    markDbOnline();

    if (!res || res.rows.length === 0) {
      return setCachedValue('event_settings:1', DEFAULT_EVENT_SETTINGS);
    }
    const row = res.rows[0];

    let featuredInitiatives = [];
    if (row.featured_initiatives) {
      featuredInitiatives = typeof row.featured_initiatives === 'string'
        ? JSON.parse(row.featured_initiatives)
        : row.featured_initiatives;
    }

    if (!Array.isArray(featuredInitiatives)) {
      featuredInitiatives = [];
    }

    return setCachedValue('event_settings:1', {
      id: row.id,
      heroTag: row.hero_tag || DEFAULT_EVENT_SETTINGS.heroTag,
      heroTitle: row.hero_title || DEFAULT_EVENT_SETTINGS.heroTitle,
      heroSubtitle: row.hero_subtitle ?? DEFAULT_EVENT_SETTINGS.heroSubtitle,
      heroImage: row.hero_image || DEFAULT_EVENT_SETTINGS.heroImage,
      featuredTag: row.featured_tag || DEFAULT_EVENT_SETTINGS.featuredTag,
      featuredTitle: row.featured_title || DEFAULT_EVENT_SETTINGS.featuredTitle,
      featuredSubtitle: row.featured_subtitle ?? DEFAULT_EVENT_SETTINGS.featuredSubtitle,
      featuredImage: row.featured_image || DEFAULT_EVENT_SETTINGS.featuredImage,
      featuredLink: row.featured_link || DEFAULT_EVENT_SETTINGS.featuredLink,
      featuredInitiatives: featuredInitiatives,
      stat1Number: row.stat1_number || DEFAULT_EVENT_SETTINGS.stat1Number,
      stat1Text: row.stat1_text || DEFAULT_EVENT_SETTINGS.stat1Text,
      stat2Number: row.stat2_number || DEFAULT_EVENT_SETTINGS.stat2Number,
      stat2Text: row.stat2_text || DEFAULT_EVENT_SETTINGS.stat2Text,
      stat3Number: row.stat3_number || DEFAULT_EVENT_SETTINGS.stat3Number,
      stat3Text: row.stat3_text || DEFAULT_EVENT_SETTINGS.stat3Text,
      stat4Number: row.stat4_number || DEFAULT_EVENT_SETTINGS.stat4Number,
      stat4Text: row.stat4_text || DEFAULT_EVENT_SETTINGS.stat4Text,
      newsletterTitle: row.newsletter_title || DEFAULT_EVENT_SETTINGS.newsletterTitle,
      newsletterText: row.newsletter_text ?? DEFAULT_EVENT_SETTINGS.newsletterText,
    });
  } catch (error) {
    markDbOffline(error);
    console.warn("Could not fetch event settings from DB, returning defaults:", error?.message || error);
    return DEFAULT_EVENT_SETTINGS;
  }
}

export async function updateEventSettings(settings) {
  const currentPool = getPool();
  const {
    heroTag,
    heroTitle,
    heroSubtitle,
    heroImage,
    featuredTag,
    featuredTitle,
    featuredSubtitle,
    featuredImage,
    featuredLink,
    featuredInitiatives,
    stat1Number,
    stat1Text,
    stat2Number,
    stat2Text,
    stat3Number,
    stat3Text,
    stat4Number,
    stat4Text,
    newsletterTitle,
    newsletterText,
  } = settings;

  const initiativesJson = JSON.stringify(featuredInitiatives || []);

  const query = `
    INSERT INTO event_settings (
      id, hero_tag, hero_title, hero_subtitle, hero_image,
      featured_tag, featured_title, featured_subtitle, featured_image, featured_link,
      stat1_number, stat1_text, stat2_number, stat2_text, stat3_number, stat3_text, stat4_number, stat4_text,
      newsletter_title, newsletter_text, featured_initiatives
    ) VALUES (
      1, $1, $2, $3, $4,
      $5, $6, $7, $8, $9,
      $10, $11, $12, $13, $14, $15, $16, $17,
      $18, $19, $20::jsonb
    )
    ON CONFLICT (id) DO UPDATE SET
      hero_tag = EXCLUDED.hero_tag,
      hero_title = EXCLUDED.hero_title,
      hero_subtitle = EXCLUDED.hero_subtitle,
      hero_image = EXCLUDED.hero_image,
      featured_tag = EXCLUDED.featured_tag,
      featured_title = EXCLUDED.featured_title,
      featured_subtitle = EXCLUDED.featured_subtitle,
      featured_image = EXCLUDED.featured_image,
      featured_link = EXCLUDED.featured_link,
      stat1_number = EXCLUDED.stat1_number,
      stat1_text = EXCLUDED.stat1_text,
      stat2_number = EXCLUDED.stat2_number,
      stat2_text = EXCLUDED.stat2_text,
      stat3_number = EXCLUDED.stat3_number,
      stat3_text = EXCLUDED.stat3_text,
      stat4_number = EXCLUDED.stat4_number,
      stat4_text = EXCLUDED.stat4_text,
      newsletter_title = EXCLUDED.newsletter_title,
      newsletter_text = EXCLUDED.newsletter_text,
      featured_initiatives = EXCLUDED.featured_initiatives
    RETURNING *;
  `;

  const values = [
    heroTag || 'EVENTS',
    heroTitle || 'Discover. Learn.\nConnect.',
    heroSubtitle || '',
    heroImage || '/events/e1.png',
    featuredTag || 'FEATURED INITIATIVE',
    featuredTitle || 'STEM 4 Girls',
    featuredSubtitle || '',
    featuredImage || '/events/e1.png',
    featuredLink || '#',
    stat1Number || '56+',
    stat1Text || 'Gifted Students<br/>Supported',
    stat2Number || '44',
    stat2Text || 'Schools in<br/>Kerala',
    stat3Number || '41',
    stat3Text || 'Educational<br/>Districts',
    stat4Number || '6+',
    stat4Text || 'Programmes<br/>Organized',
    newsletterTitle || 'Stay Updated',
    newsletterText || '',
    initiativesJson
  ];

  try {
    let res;
    try {
      res = await currentPool.query(query, values);
    } catch (err) {
      if (err.code === '42P01') {
        await ensureEventSettingsTable(currentPool);
        res = await currentPool.query(query, values);
      } else {
        throw err;
      }
    }
    const row = res.rows[0];

    let parsedInitiatives = [];
    if (row.featured_initiatives) {
      parsedInitiatives = typeof row.featured_initiatives === 'string'
        ? JSON.parse(row.featured_initiatives)
        : row.featured_initiatives;
    }

    markDbOnline();
    invalidateEventSettingsCache();
    return {
      id: row.id,
      heroTag: row.hero_tag,
      heroTitle: row.hero_title,
      heroSubtitle: row.hero_subtitle,
      heroImage: row.hero_image,
      featuredTag: row.featured_tag,
      featuredTitle: row.featured_title,
      featuredSubtitle: row.featured_subtitle,
      featuredImage: row.featured_image,
      featuredLink: row.featured_link,
      featuredInitiatives: parsedInitiatives,
      stat1Number: row.stat1_number,
      stat1Text: row.stat1_text,
      stat2Number: row.stat2_number,
      stat2Text: row.stat2_text,
      stat3Number: row.stat3_number,
      stat3Text: row.stat3_text,
      stat4Number: row.stat4_number,
      stat4Text: row.stat4_text,
      newsletterTitle: row.newsletter_title,
      newsletterText: row.newsletter_text,
    };
  } catch (error) {
    console.error("Error updating event settings in DB:", error);
    throw error;
  }
}

// ==========================================
// EVENT REGISTRATIONS
// ==========================================
function getRegistrationsFilePath() {
  const dir = path.join(process.cwd(), 'data');
  const lensDir = path.join(process.cwd(), 'lens', 'data');
  const targetDir = fs.existsSync(lensDir) ? lensDir : dir;
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  return path.join(targetDir, 'registrations.json');
}

function readLocalRegistrations() {
  try {
    const p = getRegistrationsFilePath();
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(data)) return data;
    }
  } catch (_) {}
  return [];
}

function saveLocalRegistrations(regs) {
  try {
    const p = getRegistrationsFilePath();
    fs.writeFileSync(p, JSON.stringify(regs, null, 2), 'utf8');
  } catch (_) {}
}

async function ensureEventRegistrationsTableExist(currentPool) {
  const store = getGlobalStore();
  if (store.eventRegistrationsTableEnsured) return;
  await currentPool.query(`
    CREATE TABLE IF NOT EXISTS event_registrations (
      id SERIAL PRIMARY KEY,
      event_slug TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      dob TEXT NOT NULL,
      institution TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_event_registrations_slug ON event_registrations(event_slug);
    ALTER TABLE event_registrations ALTER COLUMN event_slug TYPE TEXT;
    ALTER TABLE event_registrations ALTER COLUMN name TYPE TEXT;
    ALTER TABLE event_registrations ALTER COLUMN phone TYPE TEXT;
    ALTER TABLE event_registrations ALTER COLUMN dob TYPE TEXT;
    ALTER TABLE event_registrations ALTER COLUMN institution TYPE TEXT;
  `);
  store.eventRegistrationsTableEnsured = true;
}

export async function registerForEvent(eventSlugOrId, data) {
  const rawSlug = String(eventSlugOrId || '').trim();
  const cleanName = String(data?.name || '').trim();
  const cleanPhone = String(data?.phone || '').trim();
  const cleanDob = String(data?.dob || '').trim();
  const cleanInst = String(data?.institution || '').trim();

  if (!rawSlug) throw new Error('Event identifier is required');
  if (!cleanName || !cleanPhone || !cleanDob) {
    throw new Error('Full name, phone number, and date of birth are required');
  }

  let canonicalSlug = rawSlug;
  try {
    const matchedEvent = await getEventById(rawSlug);
    if (matchedEvent?.slug) canonicalSlug = matchedEvent.slug;
  } catch (_) {}

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureEventRegistrationsTableExist(currentPool);
      const res = await currentPool.query(
        `INSERT INTO event_registrations (event_slug, name, phone, dob, institution)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *;`,
        [canonicalSlug, cleanName, cleanPhone, cleanDob, cleanInst]
      );
      markDbOnline();
      const row = res.rows[0];
      const created = {
        id: row?.id || Date.now(),
        eventSlug: row?.event_slug || canonicalSlug,
        name: row?.name || cleanName,
        phone: row?.phone || cleanPhone,
        dob: row?.dob || cleanDob,
        institution: row?.institution || cleanInst,
        createdAt: row?.created_at || new Date().toISOString()
      };
      const local = readLocalRegistrations().filter(r => String(r.id) !== String(created.id));
      saveLocalRegistrations([created, ...local]);
      invalidateEventsCache();
      return { success: true, registration: created };
    } catch (err) {
      markDbOffline(err);
      console.warn('DB registerForEvent failed, using local fallback:', err?.message || err);
    }
  }

  // Local fallback registration
  const local = readLocalRegistrations();
  const newReg = {
    id: Date.now(),
    eventSlug: canonicalSlug,
    name: cleanName,
    phone: cleanPhone,
    dob: cleanDob,
    institution: cleanInst,
    createdAt: new Date().toISOString()
  };
  saveLocalRegistrations([newReg, ...local]);
  invalidateEventsCache();
  return { success: true, registration: newReg };
}

export async function getEventRegistrations(eventSlugOrId) {
  const key = String(eventSlugOrId || '').trim();
  if (!key) return [];

  const keys = new Set([key]);
  try {
    const matchedEvent = await getEventById(key);
    if (matchedEvent?.slug) keys.add(String(matchedEvent.slug));
    if (matchedEvent?.id != null) keys.add(String(matchedEvent.id));
  } catch (_) {}
  const keyList = Array.from(keys);

  let dbRegs = [];
  let dbSucceeded = false;

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureEventRegistrationsTableExist(currentPool);
      const res = await currentPool.query(
        `SELECT * FROM event_registrations WHERE event_slug = ANY($1::text[]) ORDER BY created_at DESC, id DESC`,
        [keyList]
      );
      markDbOnline();
      dbSucceeded = true;
      dbRegs = res.rows.map(r => ({
        id: r.id,
        eventSlug: r.event_slug,
        name: r.name,
        phone: r.phone,
        dob: r.dob,
        institution: r.institution,
        createdAt: r.created_at
      }));
    } catch (err) {
      markDbOffline(err);
    }
  }

  const local = readLocalRegistrations().filter(r => keys.has(String(r.eventSlug)));
  const mergedMap = new Map();
  for (const r of dbRegs) mergedMap.set(String(r.id), r);
  for (const r of local) {
    if (!dbSucceeded || Number(r.id) >= 1000000000000) {
      if (!mergedMap.has(String(r.id))) mergedMap.set(String(r.id), r);
    }
  }
  return Array.from(mergedMap.values()).sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );
}

// ==========================================
// ENQUIRIES CRUD
// ==========================================
function getEnquiriesFilePath() {
  const dir = path.join(process.cwd(), 'data');
  const lensDir = path.join(process.cwd(), 'lens', 'data');
  const targetDir = fs.existsSync(lensDir) ? lensDir : dir;
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  return path.join(targetDir, 'enquiries.json');
}

function readLocalEnquiries() {
  try {
    const p = getEnquiriesFilePath();
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(data)) return data;
    }
  } catch (_) {}
  return [];
}

function saveLocalEnquiries(enquiries) {
  try {
    const p = getEnquiriesFilePath();
    fs.writeFileSync(p, JSON.stringify(Array.isArray(enquiries) ? enquiries : [], null, 2), 'utf8');
  } catch (err) {
    console.warn('Error writing enquiries to local storage:', err?.message || err);
  }
}

function mapEnquiryRow(row) {
  return {
    id: row.id,
    name: row.name || '',
    email: row.email || '',
    organization: row.organization || '',
    subject: row.subject || 'General Enquiry',
    message: row.message || '',
    status: row.status || 'unread',
    createdAt: row.created_at || row.createdAt || new Date().toISOString()
  };
}

async function ensureEnquiriesTableExist(currentPool) {
  const store = getGlobalStore();
  if (store.enquiriesTableEnsured) return;

  await currentPool.query(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      organization TEXT,
      subject TEXT,
      message TEXT NOT NULL,
      status TEXT DEFAULT 'unread',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
    ALTER TABLE enquiries ALTER COLUMN name TYPE TEXT;
    ALTER TABLE enquiries ALTER COLUMN email TYPE TEXT;
    ALTER TABLE enquiries ALTER COLUMN organization TYPE TEXT;
    ALTER TABLE enquiries ALTER COLUMN subject TYPE TEXT;
    ALTER TABLE enquiries ALTER COLUMN status TYPE TEXT;
  `);

  store.enquiriesTableEnsured = true;
}

export async function addEnquiry(data) {
  const cleanName = String(data?.name || '').trim();
  const cleanEmail = String(data?.email || '').trim();
  const cleanOrg = String(data?.organization || '').trim();
  const cleanSubject = String(data?.subject || 'General Enquiry').trim() || 'General Enquiry';
  const cleanMessage = String(data?.message || '').trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    throw new Error('Name, email, and message are required');
  }

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureEnquiriesTableExist(currentPool);
      const query = `
        INSERT INTO enquiries (name, email, organization, subject, message)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *;
      `;
      const res = await currentPool.query(query, [
        cleanName,
        cleanEmail,
        cleanOrg,
        cleanSubject,
        cleanMessage
      ]);
      markDbOnline();
      const created = mapEnquiryRow(res.rows[0]);
      const local = readLocalEnquiries().filter(e => String(e.id) !== String(created.id));
      saveLocalEnquiries([created, ...local]);
      return created;
    } catch (error) {
      markDbOffline(error);
      console.warn('DB insert failed for enquiry, using local fallback:', error?.message || error);
    }
  }

  // Resilient local fallback persistence
  const local = readLocalEnquiries();
  const fallbackEnquiry = {
    id: Date.now(),
    name: cleanName,
    email: cleanEmail,
    organization: cleanOrg,
    subject: cleanSubject,
    message: cleanMessage,
    status: 'unread',
    createdAt: new Date().toISOString()
  };
  saveLocalEnquiries([fallbackEnquiry, ...local]);
  return fallbackEnquiry;
}

export async function getEnquiries() {
  let dbEnquiries = [];
  let dbSucceeded = false;

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureEnquiriesTableExist(currentPool);
      const res = await currentPool.query('SELECT * FROM enquiries ORDER BY created_at DESC, id DESC');
      markDbOnline();
      dbSucceeded = true;
      dbEnquiries = res.rows.map(mapEnquiryRow);
    } catch (error) {
      markDbOffline(error);
      console.warn('Error fetching enquiries from DB, using local store:', error?.message || error);
    }
  }

  const local = readLocalEnquiries();
  if (dbSucceeded) {
    // Keep any purely-local offline entries intact until synced, and avoid resurrecting DB-deleted items
    const localOnly = local.filter(e => Number(e.id) >= 1000000000000 && !dbEnquiries.some(d => String(d.id) === String(e.id)));
    const combined = [...localOnly, ...dbEnquiries].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
    saveLocalEnquiries(combined);
    return combined;
  }

  return [...local].sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );
}

export async function markEnquiryAsRead(id, status = 'read') {
  const key = String(id || '').trim();
  if (!key) throw new Error('Enquiry ID is required');
  const nextStatus = status === 'unread' ? 'unread' : 'read';

  let updatedRecord = null;

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureEnquiriesTableExist(currentPool);
      const res = await currentPool.query(
        'UPDATE enquiries SET status = $1 WHERE id::text = $2 RETURNING *;',
        [nextStatus, key]
      );
      markDbOnline();
      if (res.rows.length > 0) {
        updatedRecord = mapEnquiryRow(res.rows[0]);
      }
    } catch (error) {
      markDbOffline(error);
      console.warn('DB status update failed for enquiry, updating locally:', error?.message || error);
    }
  }

  const local = readLocalEnquiries();
  let updatedLocally = false;
  const nextLocal = local.map((e) => {
    if (String(e.id) === key) {
      updatedLocally = true;
      return updatedRecord || { ...e, status: nextStatus };
    }
    return e;
  });

  if (updatedLocally) {
    saveLocalEnquiries(nextLocal);
  } else if (updatedRecord) {
    saveLocalEnquiries([updatedRecord, ...local]);
  }

  if (!updatedRecord && !updatedLocally) {
    throw new Error('Enquiry not found');
  }

  return updatedRecord || nextLocal.find((e) => String(e.id) === key);
}

export async function markAllEnquiriesAsRead() {
  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureEnquiriesTableExist(currentPool);
      await currentPool.query(`UPDATE enquiries SET status = 'read' WHERE status IS DISTINCT FROM 'read';`);
      markDbOnline();
    } catch (error) {
      markDbOffline(error);
      console.warn('DB mark-all-read failed for enquiries, updating locally:', error?.message || error);
    }
  }

  const local = readLocalEnquiries().map((e) => ({ ...e, status: 'read' }));
  saveLocalEnquiries(local);
  return { success: true };
}

export async function deleteEnquiry(id) {
  const key = String(id || '').trim();
  if (!key) throw new Error('Enquiry ID is required');

  let deletedInDb = false;

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureEnquiriesTableExist(currentPool);
      const res = await currentPool.query(
        'DELETE FROM enquiries WHERE id::text = $1 RETURNING id;',
        [key]
      );
      markDbOnline();
      deletedInDb = res.rows.length > 0;
    } catch (error) {
      markDbOffline(error);
      console.warn('DB delete failed for enquiry, deleting locally:', error?.message || error);
    }
  }

  const local = readLocalEnquiries();
  const filtered = local.filter((e) => String(e.id) !== key);
  const deletedLocally = filtered.length !== local.length;
  if (deletedLocally) {
    saveLocalEnquiries(filtered);
  }

  if (!deletedInDb && !deletedLocally) {
    throw new Error('Enquiry not found');
  }

  return { success: true, id: key };
}

// ==========================================
// NEWS CRUD
// ==========================================

function getNewsFilePath() {
  const dir = path.join(process.cwd(), 'data');
  const lensDir = path.join(process.cwd(), 'lens', 'data');
  const targetDir = fs.existsSync(lensDir) ? lensDir : dir;
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  return path.join(targetDir, 'news.json');
}

function saveLocalNews(newsItems) {
  try {
    const cleanList = Array.isArray(newsItems) ? newsItems : [];
    globalThis._localNewsCache = cleanList;
    fs.writeFileSync(getNewsFilePath(), JSON.stringify(cleanList, null, 2), 'utf8');
  } catch (err) {
    console.warn('Error writing news to local storage:', err?.message || err);
  }
}

function readLocalNews() {
  if (globalThis._localNewsCache && Array.isArray(globalThis._localNewsCache)) {
    return globalThis._localNewsCache;
  }
  try {
    const p = getNewsFilePath();
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(data)) {
        globalThis._localNewsCache = data;
        return data;
      }
    }
  } catch (_) {}
  const seeded = DEFAULT_NEWS.map(n => ({ ...n }));
  saveLocalNews(seeded);
  return seeded;
}

function parseJsonObjectField(val, fallback = {}) {
  if (val && typeof val === 'object' && !Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
    } catch (_) {}
  }
  return fallback;
}

function mapNewsRow(row) {
  return {
    id: row.id,
    slug: row.slug || slugify(row.title) || String(row.id),
    tag: row.tag || 'NEWS',
    category: row.category || 'Announcements',
    title: row.title || '',
    desc: row.desc || '',
    date: row.date || '',
    imageUrl: row.image_url || '/events/conference.jpg',
    author: row.author || 'LEnSE Admin',
    readTime: row.read_time || '3 min read',
    details: parseJsonObjectField(row.details, {})
  };
}

async function ensureNewsTableExist(currentPool) {
  const store = getGlobalStore();
  if (store.newsTableEnsured) return;

  await currentPool.query(`
    CREATE TABLE IF NOT EXISTS news (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(255),
      tag TEXT,
      category TEXT,
      title TEXT NOT NULL,
      "desc" TEXT,
      date TEXT,
      image_url TEXT,
      author TEXT,
      read_time TEXT,
      details JSONB DEFAULT '{}'::jsonb
    );
    ALTER TABLE news ADD COLUMN IF NOT EXISTS slug VARCHAR(255);
    ALTER TABLE news ADD COLUMN IF NOT EXISTS details JSONB DEFAULT '{}'::jsonb;
    ALTER TABLE news ADD COLUMN IF NOT EXISTS author TEXT;
    ALTER TABLE news ADD COLUMN IF NOT EXISTS read_time TEXT;
    CREATE UNIQUE INDEX IF NOT EXISTS idx_news_slug ON news(slug);
    ALTER TABLE news ALTER COLUMN tag TYPE TEXT;
    ALTER TABLE news ALTER COLUMN category TYPE TEXT;
    ALTER TABLE news ALTER COLUMN title TYPE TEXT;
    ALTER TABLE news ALTER COLUMN date TYPE TEXT;
    ALTER TABLE news ALTER COLUMN image_url TYPE TEXT;
    ALTER TABLE news ALTER COLUMN author TYPE TEXT;
    ALTER TABLE news ALTER COLUMN read_time TYPE TEXT;
  `);

  const countRes = await currentPool.query('SELECT COUNT(*)::int AS cnt FROM news');
  const count = countRes.rows[0]?.cnt || 0;
  if (count === 0 && !fs.existsSync(getNewsFilePath())) {
    for (const item of DEFAULT_NEWS) {
      await currentPool.query(
        `INSERT INTO news (slug, tag, category, title, "desc", date, image_url, details, author, read_time)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10)
         ON CONFLICT (slug) DO NOTHING`,
        [
          item.slug || slugify(item.title),
          item.tag || 'NEWS',
          item.category || 'Announcements',
          item.title,
          item.desc || '',
          item.date || '',
          item.imageUrl || '/events/conference.jpg',
          JSON.stringify(item.details || {}),
          item.author || 'LEnSE Admin',
          item.readTime || '3 min read'
        ]
      );
    }
  }

  store.newsTableEnsured = true;
}

export async function getNews() {
  const cached = getCachedValue('news:all');
  if (cached) {
    return cached;
  }

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureNewsTableExist(currentPool);
      const res = await currentPool.query('SELECT * FROM news ORDER BY id DESC');
      markDbOnline();
      const mapped = res.rows.map(mapNewsRow);
      saveLocalNews(mapped);
      triggerCloudinaryCleanupAsync();
      return setCachedValue('news:all', mapped);
    } catch (error) {
      markDbOffline(error);
      console.warn("Error fetching news, returning local store:", error?.message || error);
    }
  }

  const local = readLocalNews();
  triggerCloudinaryCleanupAsync();
  return setCachedValue('news:all', local);
}

export async function getNewsById(idOrSlug) {
  const p = idOrSlug != null ? String(idOrSlug).trim() : '';
  if (!p) return null;

  const cacheKey = `news:item:${p}`;
  const cachedItem = getCachedValue(cacheKey);
  if (cachedItem !== undefined) return cachedItem;

  const cachedList = getCachedValue('news:all');
  if (Array.isArray(cachedList)) {
    const fromList = cachedList.find(n => n.slug === p || String(n.id) === p);
    if (fromList) return fromList;
  }

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureNewsTableExist(currentPool);
      const res = await currentPool.query(
        'SELECT * FROM news WHERE slug = $1 OR id::text = $1 LIMIT 1;',
        [p]
      );
      markDbOnline();
      if (res.rows.length > 0) {
        return setCachedValue(cacheKey, mapNewsRow(res.rows[0]));
      }
    } catch (error) {
      markDbOffline(error);
      console.warn("Error fetching news by ID or slug from DB, checking local store:", error?.message || error);
    }
  }

  const local = readLocalNews();
  return local.find(n => n.slug === p || String(n.id) === p) || null;
}

export async function addNews(newsData) {
  invalidateNewsCache();
  const {
    tag = 'NEWS',
    category = 'Announcements',
    title,
    desc = '',
    date = '',
    imageUrl = '/events/conference.jpg',
    slug,
    details = {},
    author = 'LEnSE Admin',
    readTime = '3 min read'
  } = newsData || {};

  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) {
    throw new Error('News title is required');
  }
  const candidateSlug = slugify(slug || cleanTitle) || `news-${Date.now()}`;
  const cleanDetails = parseJsonObjectField(details, {});

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureNewsTableExist(currentPool);
      const finalSlug = await generateUniqueSlug(currentPool, 'news', candidateSlug);

      const query = `
        INSERT INTO news (slug, tag, category, title, "desc", date, image_url, details, author, read_time)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10)
        RETURNING *;
      `;
      const res = await currentPool.query(query, [
        finalSlug,
        tag || 'NEWS',
        category || 'Announcements',
        cleanTitle,
        desc,
        date,
        imageUrl || '/events/conference.jpg',
        JSON.stringify(cleanDetails),
        author || 'LEnSE Admin',
        readTime || '3 min read'
      ]);
      markDbOnline();
      const created = mapNewsRow(res.rows[0]);
      const local = readLocalNews().filter(
        n => String(n.id) !== String(created.id) && n.slug !== created.slug
      );
      saveLocalNews([created, ...local]);
      invalidateNewsCache();
      return created;
    } catch (error) {
      markDbOffline(error);
      console.warn("DB insert failed for news, using local fallback:", error?.message || error);
    }
  }

  const local = readLocalNews();
  let uniqueSlug = candidateSlug;
  let counter = 1;
  while (local.some(n => n.slug === uniqueSlug)) {
    uniqueSlug = `${candidateSlug}-${counter++}`;
  }

  const localCreated = {
    id: Date.now(),
    slug: uniqueSlug,
    tag: tag || 'NEWS',
    category: category || 'Announcements',
    title: cleanTitle,
    desc,
    date,
    imageUrl: imageUrl || '/events/conference.jpg',
    author: author || 'LEnSE Admin',
    readTime: readTime || '3 min read',
    details: cleanDetails
  };
  saveLocalNews([localCreated, ...local]);
  invalidateNewsCache();
  return localCreated;
}

export async function updateNews(idOrSlug, newsData) {
  invalidateNewsCache();
  const key = String(idOrSlug || '').trim();
  if (!key) throw new Error('News ID or slug is required');

  const d = newsData || {};

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureNewsTableExist(currentPool);

      const existingRes = await currentPool.query(
        'SELECT * FROM news WHERE slug = $1 OR id::text = $1 LIMIT 1',
        [key]
      );

      if (existingRes.rows.length > 0) {
        const existing = existingRes.rows[0];
        const targetId = existing.id;
        const finalTitle = d.title !== undefined ? String(d.title).trim() : existing.title;
        const candidateSlug = d.slug ? slugify(d.slug) : (existing.slug || slugify(finalTitle));
        const finalSlug = await generateUniqueSlug(currentPool, 'news', candidateSlug, targetId);
        const existingDetails = parseJsonObjectField(existing.details, {});
        const nextDetails = d.details !== undefined
          ? { ...existingDetails, ...parseJsonObjectField(d.details, {}) }
          : existingDetails;

        const res = await currentPool.query(
          `UPDATE news
           SET slug = $1, tag = $2, category = $3, title = $4, "desc" = $5, date = $6,
               image_url = $7, details = $8::jsonb, author = $9, read_time = $10
           WHERE id = $11
           RETURNING *;`,
          [
            finalSlug,
            d.tag !== undefined ? d.tag : (existing.tag || 'NEWS'),
            d.category !== undefined ? d.category : (existing.category || 'Announcements'),
            finalTitle,
            d.desc !== undefined ? d.desc : (existing.desc || ''),
            d.date !== undefined ? d.date : (existing.date || ''),
            d.imageUrl !== undefined ? (d.imageUrl || '/events/conference.jpg') : (existing.image_url || '/events/conference.jpg'),
            JSON.stringify(nextDetails),
            d.author !== undefined ? (d.author || 'LEnSE Admin') : (existing.author || 'LEnSE Admin'),
            d.readTime !== undefined ? (d.readTime || '3 min read') : (existing.read_time || '3 min read'),
            targetId
          ]
        );
        markDbOnline();
        const updated = mapNewsRow(res.rows[0]);
        const local = readLocalNews();
        const idx = local.findIndex(n => String(n.id) === String(updated.id) || n.slug === updated.slug || String(n.id) === key);
        if (idx !== -1) local[idx] = updated;
        else local.unshift(updated);
        saveLocalNews(local);
        invalidateNewsCache();

        if (existing.image_url && existing.image_url !== updated.imageUrl) {
          await enqueueCloudinaryAssetsForDeletion([existing.image_url], `news-${updated.id}`, local);
        }

        return updated;
      }
    } catch (error) {
      markDbOffline(error);
      console.warn("DB update failed for news, using local fallback:", error?.message || error);
    }
  }

  const local = readLocalNews();
  const idx = local.findIndex(n => String(n.id) === key || n.slug === key);
  if (idx === -1) {
    throw new Error('News not found');
  }

  const existing = local[idx];
  const finalTitle = d.title !== undefined ? String(d.title).trim() : existing.title;
  const updated = {
    ...existing,
    slug: d.slug ? slugify(d.slug) : (existing.slug || slugify(finalTitle)),
    tag: d.tag !== undefined ? d.tag : existing.tag,
    category: d.category !== undefined ? d.category : existing.category,
    title: finalTitle,
    desc: d.desc !== undefined ? d.desc : existing.desc,
    date: d.date !== undefined ? d.date : existing.date,
    imageUrl: d.imageUrl !== undefined ? (d.imageUrl || '/events/conference.jpg') : existing.imageUrl,
    author: d.author !== undefined ? (d.author || 'LEnSE Admin') : existing.author,
    readTime: d.readTime !== undefined ? (d.readTime || '3 min read') : existing.readTime,
    details: d.details !== undefined ? { ...(existing.details || {}), ...parseJsonObjectField(d.details, {}) } : (existing.details || {})
  };
  local[idx] = updated;
  saveLocalNews(local);
  invalidateNewsCache();

  if (existing.imageUrl && existing.imageUrl !== updated.imageUrl) {
    await enqueueCloudinaryAssetsForDeletion([existing.imageUrl], `news-${updated.id}`, local);
  }

  return updated;
}

export async function deleteNews(idOrSlug) {
  invalidateNewsCache();
  const key = String(idOrSlug || '').trim();
  if (!key) throw new Error('News ID or slug is required');

  const urlsToClean = [];
  let deletedInDb = false;
  let remainingNews = [];
  let deletedMeta = null;

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureNewsTableExist(currentPool);
      const res = await currentPool.query(
        'DELETE FROM news WHERE id::text = $1 OR slug = $1 RETURNING id, slug, image_url;',
        [key]
      );
      markDbOnline();
      deletedInDb = res.rows.length > 0;
      for (const row of res.rows) {
        if (!deletedMeta) deletedMeta = { id: row.id, slug: row.slug };
        if (row.image_url) urlsToClean.push(row.image_url);
      }
      if (deletedInDb) {
        const remRes = await currentPool.query('SELECT id, image_url FROM news;');
        remainingNews = remRes.rows;
      }
    } catch (error) {
      markDbOffline(error);
      console.warn("DB delete failed for news, deleting locally:", error?.message || error);
    }
  }

  const local = readLocalNews();
  const removedLocal = local.filter(n => String(n.id) === key || n.slug === key);
  for (const n of removedLocal) {
    if (!deletedMeta) deletedMeta = { id: n.id, slug: n.slug };
    if (n.imageUrl) urlsToClean.push(n.imageUrl);
  }
  const filtered = local.filter(n => String(n.id) !== key && n.slug !== key);
  const deletedLocally = filtered.length !== local.length;
  if (deletedLocally) {
    saveLocalNews(filtered);
  }

  if (!deletedInDb && !deletedLocally) {
    throw new Error('News not found');
  }

  if (remainingNews.length === 0) {
    remainingNews = filtered;
  }

  if (urlsToClean.length > 0) {
    await enqueueCloudinaryAssetsForDeletion(urlsToClean, `news-${key}`, remainingNews);
  }

  invalidateNewsCache();
  return { success: true, id: deletedMeta?.id ?? key, slug: deletedMeta?.slug ?? key };
}

// ==========================================
// RESOURCES CRUD
// ==========================================

function getResourcesFilePath() {
  const dir = path.join(process.cwd(), 'data');
  const lensDir = path.join(process.cwd(), 'lens', 'data');
  const targetDir = fs.existsSync(lensDir) ? lensDir : dir;
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  return path.join(targetDir, 'resources.json');
}

function saveLocalResources(resources) {
  try {
    const cleanList = Array.isArray(resources) ? resources : [];
    globalThis._localResourcesCache = cleanList;
    fs.writeFileSync(getResourcesFilePath(), JSON.stringify(cleanList, null, 2), 'utf8');
  } catch (err) {
    console.warn('Error writing resources to local storage:', err?.message || err);
  }
}

function readLocalResources() {
  if (globalThis._localResourcesCache && Array.isArray(globalThis._localResourcesCache)) {
    return globalThis._localResourcesCache;
  }
  try {
    const p = getResourcesFilePath();
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(data)) {
        globalThis._localResourcesCache = data;
        return data;
      }
    }
  } catch (_) {}
  const seeded = DEFAULT_RESOURCES.map(r => ({ ...r }));
  saveLocalResources(seeded);
  return seeded;
}

function mapResourceRow(row) {
  return {
    id: row.id,
    slug: row.slug || slugify(row.title) || String(row.id),
    title: row.title,
    category: row.category,
    type: row.type,
    size: row.size,
    desc: row.desc,
    date: row.date,
    downloadUrl: row.download_url,
    coverType: row.cover_type || null,
    themeColor: row.theme_color || null,
    customBadge: row.custom_badge || null,
    coverImage: row.cover_image || null,
    coverTitle: row.cover_title || null,
    coverSubtitle: row.cover_subtitle || null,
    coverDate: row.cover_date || null
  };
}

async function ensureResourcesTableExist(currentPool) {
  const store = getGlobalStore();
  if (store.resourcesTableEnsured) return;

  await currentPool.query(`
    CREATE TABLE IF NOT EXISTS resources (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(255),
      title VARCHAR(255),
      category VARCHAR(100),
      type VARCHAR(100),
      size VARCHAR(50),
      "desc" TEXT,
      date VARCHAR(100),
      download_url VARCHAR(500),
      cover_type VARCHAR(50),
      theme_color VARCHAR(50),
      custom_badge VARCHAR(50),
      cover_image VARCHAR(500),
      cover_title VARCHAR(255),
      cover_subtitle VARCHAR(255),
      cover_date VARCHAR(100)
    );
    ALTER TABLE resources ADD COLUMN IF NOT EXISTS slug VARCHAR(255);
    ALTER TABLE resources ADD COLUMN IF NOT EXISTS cover_type VARCHAR(50);
    ALTER TABLE resources ADD COLUMN IF NOT EXISTS theme_color VARCHAR(50);
    ALTER TABLE resources ADD COLUMN IF NOT EXISTS custom_badge VARCHAR(50);
    ALTER TABLE resources ADD COLUMN IF NOT EXISTS cover_image VARCHAR(500);
    ALTER TABLE resources ADD COLUMN IF NOT EXISTS cover_title VARCHAR(255);
    ALTER TABLE resources ADD COLUMN IF NOT EXISTS cover_subtitle VARCHAR(255);
    ALTER TABLE resources ADD COLUMN IF NOT EXISTS cover_date VARCHAR(100);
  `);

  // Seed default resources once if table is empty and no local file exists yet
  const countRes = await currentPool.query('SELECT COUNT(*)::int AS cnt FROM resources');
  const count = countRes.rows[0]?.cnt || 0;
  if (count === 0 && !fs.existsSync(getResourcesFilePath())) {
    for (const r of DEFAULT_RESOURCES) {
      await currentPool.query(
        `INSERT INTO resources (
          slug, title, category, type, size, "desc", date, download_url,
          cover_type, theme_color, custom_badge, cover_image,
          cover_title, cover_subtitle, cover_date
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`,
        [
          r.slug || slugify(r.title),
          r.title,
          r.category,
          r.type,
          r.size,
          r.desc,
          r.date,
          r.downloadUrl || '#',
          r.coverType || 'report',
          r.themeColor || 'emerald',
          r.customBadge || '',
          r.coverImage || '/campus_building.jpg',
          r.coverTitle || '',
          r.coverSubtitle || '',
          r.coverDate || ''
        ]
      );
    }
  }

  store.resourcesTableEnsured = true;
}

export async function getResources() {
  const cached = getCachedValue('resources:all');
  if (cached) {
    return cached;
  }

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureResourcesTableExist(currentPool);
      const res = await currentPool.query('SELECT * FROM resources ORDER BY id DESC');
      markDbOnline();
      const dbMapped = res.rows.map(mapResourceRow);
      saveLocalResources(dbMapped);
      triggerCloudinaryCleanupAsync();
      return setCachedValue('resources:all', dbMapped);
    } catch (error) {
      markDbOffline(error);
      console.warn("Error fetching resources, returning local store:", error?.message || error);
    }
  }

  const local = readLocalResources();
  triggerCloudinaryCleanupAsync();
  return setCachedValue('resources:all', local);
}

// ==========================================
// CLOUDINARY 24-HOUR DELETION QUEUE
// ==========================================

const CLOUDINARY_PURGE_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours
const CLOUDINARY_SWEEP_INTERVAL_MS = 60 * 60 * 1000; // 1 hour

function hasValidCloudinaryConfig() {
  const url = (process.env.CLOUDINARY_URL || '').trim();
  return Boolean(url && url !== 'CLOUDINARY_URL' && url.startsWith('cloudinary://'));
}

function getCleanupQueueFilePath() {
  const dir = path.join(process.cwd(), 'data');
  const lensDir = path.join(process.cwd(), 'lens', 'data');
  const targetDir = fs.existsSync(lensDir) ? lensDir : dir;
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  return path.join(targetDir, 'cloudinary-cleanup-queue.json');
}

function readLocalCleanupQueue() {
  try {
    const p = getCleanupQueueFilePath();
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(data)) return data;
    }
  } catch (_) {}
  return [];
}

function saveLocalCleanupQueue(items) {
  try {
    const clean = Array.isArray(items) ? items : [];
    fs.writeFileSync(getCleanupQueueFilePath(), JSON.stringify(clean, null, 2), 'utf8');
  } catch (err) {
    console.warn('Error writing Cloudinary cleanup queue:', err?.message || err);
  }
}

async function ensureCleanupQueueTable(currentPool) {
  if (globalThis._cloudinaryQueueTableEnsured) return;
  await currentPool.query(`
    CREATE TABLE IF NOT EXISTS cloudinary_cleanup_queue (
      id SERIAL PRIMARY KEY,
      url TEXT NOT NULL,
      public_id TEXT NOT NULL,
      resource_type VARCHAR(20) NOT NULL DEFAULT 'image',
      resource_key VARCHAR(255),
      status VARCHAR(20) NOT NULL DEFAULT 'pending',
      attempts INT NOT NULL DEFAULT 0,
      last_error TEXT,
      deleted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      purge_before TIMESTAMP WITH TIME ZONE NOT NULL,
      completed_at TIMESTAMP WITH TIME ZONE
    );
    CREATE INDEX IF NOT EXISTS idx_ccq_status ON cloudinary_cleanup_queue(status);
  `);
  globalThis._cloudinaryQueueTableEnsured = true;
}

function ensureCloudinaryCleanupScheduler() {
  if (globalThis._cloudinaryCleanupTimer) return;
  const timer = setInterval(() => {
    processCloudinaryCleanupQueue().catch(() => {});
  }, CLOUDINARY_SWEEP_INTERVAL_MS);
  if (typeof timer.unref === 'function') {
    timer.unref();
  }
  globalThis._cloudinaryCleanupTimer = timer;
}

export function triggerCloudinaryCleanupAsync() {
  ensureCloudinaryCleanupScheduler();
  if (!hasValidCloudinaryConfig()) return;
  const queue = readLocalCleanupQueue();
  if (!queue.some((item) => item.status === 'pending')) return;
  setTimeout(() => {
    processCloudinaryCleanupQueue().catch(() => {});
  }, 50);
}

function isAssetReferenced(url, recordsList) {
  if (!url || !Array.isArray(recordsList)) return false;
  return recordsList.some((r) => {
    if (!r) return false;
    if (
      r.downloadUrl === url ||
      r.download_url === url ||
      r.coverImage === url ||
      r.cover_image === url ||
      r.img === url ||
      r.imageUrl === url ||
      r.image_url === url
    ) {
      return true;
    }
    const details = r.details && typeof r.details === 'object' ? r.details : null;
    if (details) {
      if (Array.isArray(details.speakers) && details.speakers.some((s) => s?.imageUrl === url)) return true;
      if (Array.isArray(details.resources) && details.resources.some((d) => d?.link === url)) return true;
    }
    return false;
  });
}

async function enqueueCloudinaryAssetsForDeletion(urls, resourceKey, remainingResources = []) {
  const uniqueUrls = Array.from(new Set((urls || []).filter(Boolean)));
  const nowMs = Date.now();
  const deletedAtIso = new Date(nowMs).toISOString();
  const purgeBeforeIso = new Date(nowMs + CLOUDINARY_PURGE_WINDOW_MS).toISOString();

  const itemsToQueue = [];
  for (const url of uniqueUrls) {
    if (isAssetReferenced(url, remainingResources)) continue;
    const parsed = parseCloudinaryUrl(url);
    if (!parsed) continue;
    itemsToQueue.push({
      id: `${nowMs}_${Math.random().toString(36).slice(2, 8)}`,
      url,
      publicId: parsed.publicId,
      resourceType: parsed.resourceType,
      resourceKey: String(resourceKey || ''),
      status: 'pending',
      attempts: 0,
      lastError: null,
      deletedAt: deletedAtIso,
      purgeBefore: purgeBeforeIso,
      completedAt: null
    });
  }

  if (itemsToQueue.length === 0) return [];

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureCleanupQueueTable(currentPool);
      for (const item of itemsToQueue) {
        const dbRes = await currentPool.query(
          `INSERT INTO cloudinary_cleanup_queue (url, public_id, resource_type, resource_key, status, deleted_at, purge_before)
           VALUES ($1, $2, $3, $4, 'pending', $5, $6)
           RETURNING id;`,
          [item.url, item.publicId, item.resourceType, item.resourceKey, item.deletedAt, item.purgeBefore]
        );
        if (dbRes.rows[0]?.id) {
          item.dbId = dbRes.rows[0].id;
        }
      }
      markDbOnline();
    } catch (err) {
      markDbOffline(err);
      console.warn('Could not persist Cloudinary cleanup item to DB, using local queue:', err?.message || err);
    }
  }

  const localQueue = readLocalCleanupQueue();
  saveLocalCleanupQueue([...itemsToQueue, ...localQueue]);
  triggerCloudinaryCleanupAsync();
  return itemsToQueue;
}

export async function processCloudinaryCleanupQueue() {
  if (globalThis._cloudinaryCleanupRunning) {
    return { skipped: true, reason: 'already running' };
  }
  if (!hasValidCloudinaryConfig()) {
    return { skipped: true, reason: 'CLOUDINARY_URL not configured' };
  }

  globalThis._cloudinaryCleanupRunning = true;
  let processed = 0;
  let failed = 0;

  try {
    ensureCloudinaryCleanupScheduler();

    // Load pending items from DB (if online) and local queue
    let pendingFromDb = [];
    if (shouldAttemptDb()) {
      try {
        const currentPool = getPool();
        await ensureCleanupQueueTable(currentPool);
        const res = await currentPool.query(
          `SELECT id, url, public_id, resource_type, resource_key, status, attempts, deleted_at, purge_before
           FROM cloudinary_cleanup_queue
           WHERE status = 'pending'
           ORDER BY deleted_at ASC
           LIMIT 50;`
        );
        markDbOnline();
        pendingFromDb = res.rows.map((row) => ({
          dbId: row.id,
          url: row.url,
          publicId: row.public_id,
          resourceType: row.resource_type,
          resourceKey: row.resource_key,
          status: row.status,
          attempts: row.attempts || 0,
          deletedAt: row.deleted_at,
          purgeBefore: row.purge_before
        }));
      } catch (err) {
        markDbOffline(err);
      }
    }

    const localQueue = readLocalCleanupQueue();
    const mergedMap = new Map();
    for (const item of pendingFromDb) {
      mergedMap.set(`${item.resourceType}:${item.publicId}`, item);
    }
    for (const item of localQueue) {
      if (item.status !== 'pending') continue;
      const k = `${item.resourceType}:${item.publicId}`;
      if (!mergedMap.has(k)) {
        mergedMap.set(k, item);
      }
    }

    const pendingItems = Array.from(mergedMap.values());
    if (pendingItems.length === 0) {
      return { processed: 0, failed: 0, remaining: 0 };
    }

    for (const item of pendingItems) {
      try {
        await deleteFromCloudinary({
          url: item.url,
          publicId: item.publicId,
          resourceType: item.resourceType
        });

        const completedAt = new Date().toISOString();
        processed++;

        if (shouldAttemptDb() && item.dbId) {
          try {
            const currentPool = getPool();
            await currentPool.query(
              `UPDATE cloudinary_cleanup_queue
               SET status = 'completed', attempts = attempts + 1, last_error = NULL, completed_at = $1
               WHERE id = $2;`,
              [completedAt, item.dbId]
            );
          } catch (_) {}
        }

        const idx = localQueue.findIndex(
          (q) => q.publicId === item.publicId && q.resourceType === item.resourceType && q.status === 'pending'
        );
        if (idx !== -1) {
          localQueue[idx] = {
            ...localQueue[idx],
            status: 'completed',
            attempts: (localQueue[idx].attempts || 0) + 1,
            lastError: null,
            completedAt
          };
        }
      } catch (err) {
        failed++;
        const errMsg = err?.message || 'Cloudinary delete failed';

        if (shouldAttemptDb() && item.dbId) {
          try {
            const currentPool = getPool();
            await currentPool.query(
              `UPDATE cloudinary_cleanup_queue
               SET attempts = attempts + 1, last_error = $1
               WHERE id = $2;`,
              [errMsg, item.dbId]
            );
          } catch (_) {}
        }

        const idx = localQueue.findIndex(
          (q) => q.publicId === item.publicId && q.resourceType === item.resourceType && q.status === 'pending'
        );
        if (idx !== -1) {
          localQueue[idx] = {
            ...localQueue[idx],
            attempts: (localQueue[idx].attempts || 0) + 1,
            lastError: errMsg
          };
        }
      }
    }

    // Prune completed items older than 7 days to keep local JSON tidy
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const prunedQueue = localQueue.filter(
      (q) => q.status === 'pending' || !q.completedAt || new Date(q.completedAt).getTime() > weekAgo
    );
    saveLocalCleanupQueue(prunedQueue);

    return {
      processed,
      failed,
      remaining: prunedQueue.filter((q) => q.status === 'pending').length
    };
  } finally {
    globalThis._cloudinaryCleanupRunning = false;
  }
}

export async function getCloudinaryCleanupQueueStatus() {
  const localQueue = readLocalCleanupQueue();
  let dbItems = [];
  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureCleanupQueueTable(currentPool);
      const res = await currentPool.query(
        'SELECT id, url, public_id, resource_type, resource_key, status, attempts, last_error, deleted_at, purge_before, completed_at FROM cloudinary_cleanup_queue ORDER BY deleted_at DESC LIMIT 50;'
      );
      markDbOnline();
      dbItems = res.rows.map((r) => ({
        dbId: r.id,
        url: r.url,
        publicId: r.public_id,
        resourceType: r.resource_type,
        resourceKey: r.resource_key,
        status: r.status,
        attempts: r.attempts,
        lastError: r.last_error,
        deletedAt: r.deleted_at,
        purgeBefore: r.purge_before,
        completedAt: r.completed_at
      }));
    } catch (err) {
      markDbOffline(err);
    }
  }

  const items = dbItems.length > 0 ? dbItems : localQueue;
  return {
    pending: items.filter((i) => i.status === 'pending').length,
    completed: items.filter((i) => i.status === 'completed').length,
    items
  };
}

export async function addResource(resData) {
  invalidateResourcesCache();
  const {
    title,
    slug,
    category = 'Brochures',
    type = 'PDF',
    size = 'Auto',
    desc = '',
    date = '',
    downloadUrl = '#',
    coverType = 'report',
    themeColor = 'emerald',
    customBadge = '',
    coverImage = '/campus_building.jpg',
    coverTitle = '',
    coverSubtitle = '',
    coverDate = ''
  } = resData || {};

  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) {
    throw new Error('Resource title is required');
  }
  const candidateSlug = slugify(slug || cleanTitle) || `resource-${Date.now()}`;

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureResourcesTableExist(currentPool);
      const finalSlug = await generateUniqueSlug(currentPool, 'resources', candidateSlug);

      const query = `
        INSERT INTO resources (
          slug, title, category, type, size, "desc", date, download_url,
          cover_type, theme_color, custom_badge, cover_image,
          cover_title, cover_subtitle, cover_date
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
        RETURNING *;
      `;
      const res = await currentPool.query(query, [
        finalSlug,
        cleanTitle,
        category,
        type,
        size,
        desc,
        date,
        downloadUrl,
        coverType,
        themeColor,
        customBadge,
        coverImage,
        coverTitle,
        coverSubtitle,
        coverDate
      ]);
      markDbOnline();
      const created = mapResourceRow(res.rows[0]);
      const local = readLocalResources().filter(
        r => String(r.id) !== String(created.id) && r.slug !== created.slug
      );
      saveLocalResources([created, ...local]);
      invalidateResourcesCache();
      return created;
    } catch (error) {
      markDbOffline(error);
      console.warn('DB insert failed for resource, using local fallback:', error?.message || error);
    }
  }

  const local = readLocalResources();
  let uniqueSlug = candidateSlug;
  let counter = 1;
  while (local.some(r => r.slug === uniqueSlug)) {
    uniqueSlug = `${candidateSlug}-${counter++}`;
  }

  const localCreated = {
    id: Date.now(),
    slug: uniqueSlug,
    title: cleanTitle,
    category,
    type,
    size,
    desc,
    date,
    downloadUrl,
    coverType,
    themeColor,
    customBadge,
    coverImage,
    coverTitle,
    coverSubtitle,
    coverDate
  };
  saveLocalResources([localCreated, ...local]);
  invalidateResourcesCache();
  return localCreated;
}

export async function updateResource(idOrSlug, resData) {
  invalidateResourcesCache();
  const key = String(idOrSlug || '').trim();
  if (!key) throw new Error('Resource ID or slug is required');

  const {
    title,
    slug,
    category,
    type,
    size,
    desc,
    date,
    downloadUrl,
    coverType,
    themeColor,
    customBadge,
    coverImage,
    coverTitle,
    coverSubtitle,
    coverDate
  } = resData || {};

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureResourcesTableExist(currentPool);

      const existingRes = await currentPool.query(
        'SELECT * FROM resources WHERE slug = $1 OR id::text = $1 LIMIT 1',
        [key]
      );

      if (existingRes.rows.length > 0) {
        const existing = existingRes.rows[0];
        const targetId = existing.id;
        const finalTitle = title !== undefined ? String(title).trim() : existing.title;
        const candidateSlug = slug ? slugify(slug) : (existing.slug || slugify(finalTitle));
        const finalSlug = await generateUniqueSlug(currentPool, 'resources', candidateSlug, targetId);

        const res = await currentPool.query(
          `UPDATE resources
           SET slug = $1, title = $2, category = $3, type = $4, size = $5, "desc" = $6, date = $7, download_url = $8,
               cover_type = $9, theme_color = $10, custom_badge = $11, cover_image = $12,
               cover_title = $13, cover_subtitle = $14, cover_date = $15
           WHERE id = $16
           RETURNING *;`,
          [
            finalSlug,
            finalTitle,
            category !== undefined ? category : existing.category,
            type !== undefined ? type : existing.type,
            size !== undefined ? size : existing.size,
            desc !== undefined ? desc : existing.desc,
            date !== undefined ? date : existing.date,
            downloadUrl !== undefined ? downloadUrl : existing.download_url,
            coverType !== undefined ? coverType : (existing.cover_type || 'report'),
            themeColor !== undefined ? themeColor : (existing.theme_color || 'emerald'),
            customBadge !== undefined ? customBadge : (existing.custom_badge || ''),
            coverImage !== undefined ? coverImage : (existing.cover_image || '/campus_building.jpg'),
            coverTitle !== undefined ? coverTitle : (existing.cover_title || ''),
            coverSubtitle !== undefined ? coverSubtitle : (existing.cover_subtitle || ''),
            coverDate !== undefined ? coverDate : (existing.cover_date || ''),
            targetId
          ]
        );
        markDbOnline();
        const updated = mapResourceRow(res.rows[0]);
        const local = readLocalResources();
        const idx = local.findIndex(r => String(r.id) === String(updated.id) || r.slug === updated.slug || String(r.id) === key);
        if (idx !== -1) local[idx] = updated;
        else local.unshift(updated);
        saveLocalResources(local);
        invalidateResourcesCache();

        const replacedUrls = [];
        if (existing.download_url && existing.download_url !== updated.downloadUrl) replacedUrls.push(existing.download_url);
        if (existing.cover_image && existing.cover_image !== updated.coverImage) replacedUrls.push(existing.cover_image);
        if (replacedUrls.length > 0) {
          await enqueueCloudinaryAssetsForDeletion(replacedUrls, updated.id, local);
        }

        return updated;
      }
    } catch (error) {
      markDbOffline(error);
      console.warn('DB update failed for resource, using local fallback:', error?.message || error);
    }
  }

  const local = readLocalResources();
  const idx = local.findIndex(r => String(r.id) === key || r.slug === key);
  if (idx === -1) {
    throw new Error('Resource not found');
  }

  const existing = local[idx];
  const finalTitle = title !== undefined ? String(title).trim() : existing.title;
  const updated = {
    ...existing,
    slug: slug ? slugify(slug) : (existing.slug || slugify(finalTitle)),
    title: finalTitle,
    category: category !== undefined ? category : existing.category,
    type: type !== undefined ? type : existing.type,
    size: size !== undefined ? size : existing.size,
    desc: desc !== undefined ? desc : existing.desc,
    date: date !== undefined ? date : existing.date,
    downloadUrl: downloadUrl !== undefined ? downloadUrl : existing.downloadUrl,
    coverType: coverType !== undefined ? coverType : (existing.coverType || 'report'),
    themeColor: themeColor !== undefined ? themeColor : (existing.themeColor || 'emerald'),
    customBadge: customBadge !== undefined ? customBadge : (existing.customBadge || ''),
    coverImage: coverImage !== undefined ? coverImage : (existing.coverImage || '/campus_building.jpg'),
    coverTitle: coverTitle !== undefined ? coverTitle : (existing.coverTitle || ''),
    coverSubtitle: coverSubtitle !== undefined ? coverSubtitle : (existing.coverSubtitle || ''),
    coverDate: coverDate !== undefined ? coverDate : (existing.coverDate || '')
  };
  local[idx] = updated;
  saveLocalResources(local);
  invalidateResourcesCache();

  const replacedUrls = [];
  if (existing.downloadUrl && existing.downloadUrl !== updated.downloadUrl) replacedUrls.push(existing.downloadUrl);
  if (existing.coverImage && existing.coverImage !== updated.coverImage) replacedUrls.push(existing.coverImage);
  if (replacedUrls.length > 0) {
    await enqueueCloudinaryAssetsForDeletion(replacedUrls, updated.id, local);
  }

  return updated;
}

export async function deleteResource(idOrSlug) {
  invalidateResourcesCache();
  const key = String(idOrSlug || '').trim();
  if (!key) throw new Error('Resource ID or slug is required');

  const urlsToClean = [];
  let deletedInDb = false;
  let remainingResources = [];

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureResourcesTableExist(currentPool);
      const res = await currentPool.query(
        'DELETE FROM resources WHERE id::text = $1 OR slug = $1 RETURNING id, slug, download_url, cover_image;',
        [key]
      );
      markDbOnline();
      deletedInDb = res.rows.length > 0;
      for (const row of res.rows) {
        if (row.download_url) urlsToClean.push(row.download_url);
        if (row.cover_image) urlsToClean.push(row.cover_image);
      }
      if (deletedInDb) {
        const remRes = await currentPool.query('SELECT id, download_url, cover_image FROM resources;');
        remainingResources = remRes.rows;
      }
    } catch (error) {
      markDbOffline(error);
      console.warn('DB delete failed for resource, deleting locally:', error?.message || error);
    }
  }

  const local = readLocalResources();
  const removedLocal = local.filter(r => String(r.id) === key || r.slug === key);
  for (const r of removedLocal) {
    if (r.downloadUrl) urlsToClean.push(r.downloadUrl);
    if (r.coverImage) urlsToClean.push(r.coverImage);
  }
  const filtered = local.filter(r => String(r.id) !== key && r.slug !== key);
  const deletedLocally = filtered.length !== local.length;
  if (deletedLocally) {
    saveLocalResources(filtered);
  }

  if (!deletedInDb && !deletedLocally) {
    throw new Error('Resource not found');
  }

  if (remainingResources.length === 0) {
    remainingResources = filtered;
  }

  if (urlsToClean.length > 0) {
    await enqueueCloudinaryAssetsForDeletion(urlsToClean, key, remainingResources);
  }

  invalidateResourcesCache();
  return { success: true, id: key };
}

// ==========================================
// INITIATIVES CRUD
// ==========================================

export function invalidateInitiativesCache() {
  invalidateCachePrefix('initiatives');
}

function getInitiativesFilePath() {
  const dir = path.join(process.cwd(), 'data');
  const lensDir = path.join(process.cwd(), 'lens', 'data');
  const targetDir = fs.existsSync(lensDir) ? lensDir : dir;
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  return path.join(targetDir, 'initiatives.json');
}

function saveLocalInitiatives(initiatives) {
  try {
    const cleanList = Array.isArray(initiatives) ? initiatives : [];
    globalThis._localInitiativesCache = cleanList;
    const p = getInitiativesFilePath();
    fs.writeFileSync(p, JSON.stringify(cleanList, null, 2), 'utf8');
    try {
      globalThis._localInitiativesMtimeMs = fs.statSync(p).mtimeMs;
    } catch (_) {}
  } catch (err) {
    console.warn('Error writing initiatives to local storage:', err?.message || err);
  }
}

function readLocalInitiatives() {
  const p = getInitiativesFilePath();
  let diskMtime = 0;
  try {
    if (fs.existsSync(p)) {
      diskMtime = fs.statSync(p).mtimeMs;
    }
  } catch (_) {}

  if (
    globalThis._localInitiativesCache &&
    Array.isArray(globalThis._localInitiativesCache) &&
    (!diskMtime || globalThis._localInitiativesMtimeMs === diskMtime)
  ) {
    return globalThis._localInitiativesCache;
  }
  try {
    if (diskMtime && fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(data)) {
        globalThis._localInitiativesCache = data;
        globalThis._localInitiativesMtimeMs = diskMtime;
        return data;
      }
    }
  } catch (_) {}
  const seeded = DEFAULT_INITIATIVES.map(i => ({ ...i }));
  saveLocalInitiatives(seeded);
  return seeded;
}

function parseJsonArrayField(val, fallback = []) {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed;
    } catch (_) {}
  }
  return fallback;
}

function mapInitiativeRow(row) {
  const stats = parseJsonArrayField(row.stats, []);
  const mobileStatsRaw = parseJsonArrayField(row.mobile_stats, []);
  return {
    id: row.id,
    slug: row.slug || slugify(row.title) || String(row.id),
    tag: row.tag || 'INITIATIVE',
    mobileTag: row.mobile_tag || row.tag || 'INITIATIVE',
    title: row.title || '',
    mobileTitle: row.mobile_title || row.title || '',
    partner: row.partner || '',
    mobilePartner: row.mobile_partner || row.partner || '',
    lead: row.lead || '',
    locations: row.locations || '',
    mobileLocations: row.mobile_locations || row.locations || '',
    desc: row.desc || '',
    mobileDesc: row.mobile_desc || row.desc || '',
    outcomes: row.outcomes || '',
    stats,
    mobileStats: mobileStatsRaw.length > 0 ? mobileStatsRaw : stats,
    img: row.img || '/events/workshop.jpg',
    displayOrder: Number(row.display_order) || 0
  };
}

async function ensureInitiativesTableExist(currentPool) {
  const store = getGlobalStore();
  if (store.initiativesTableEnsured) return;

  await currentPool.query(`
    CREATE TABLE IF NOT EXISTS initiatives (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(255),
      tag TEXT,
      mobile_tag TEXT,
      title TEXT NOT NULL,
      mobile_title TEXT,
      partner TEXT,
      mobile_partner TEXT,
      lead TEXT,
      locations TEXT,
      mobile_locations TEXT,
      "desc" TEXT,
      mobile_desc TEXT,
      outcomes TEXT,
      stats JSONB DEFAULT '[]'::jsonb,
      mobile_stats JSONB DEFAULT '[]'::jsonb,
      img TEXT,
      display_order INT DEFAULT 0,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_initiatives_slug ON initiatives(slug);
    ALTER TABLE initiatives ALTER COLUMN tag TYPE TEXT;
    ALTER TABLE initiatives ALTER COLUMN mobile_tag TYPE TEXT;
    ALTER TABLE initiatives ALTER COLUMN title TYPE TEXT;
    ALTER TABLE initiatives ALTER COLUMN mobile_title TYPE TEXT;
    ALTER TABLE initiatives ALTER COLUMN partner TYPE TEXT;
    ALTER TABLE initiatives ALTER COLUMN mobile_partner TYPE TEXT;
    ALTER TABLE initiatives ALTER COLUMN lead TYPE TEXT;
  `);

  const countRes = await currentPool.query('SELECT COUNT(*)::int AS cnt FROM initiatives');
  const count = countRes.rows[0]?.cnt || 0;
  if (count === 0) {
    const seedItems = readLocalInitiatives();
    const listToSeed = seedItems.length > 0 ? seedItems : DEFAULT_INITIATIVES;
    for (const item of listToSeed) {
      await currentPool.query(
        `INSERT INTO initiatives (
          slug, tag, mobile_tag, title, mobile_title, partner, mobile_partner,
          lead, locations, mobile_locations, "desc", mobile_desc, outcomes,
          stats, mobile_stats, img, display_order
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15::jsonb, $16, $17)
        ON CONFLICT (slug) DO NOTHING`,
        [
          item.slug || slugify(item.title),
          item.tag || 'INITIATIVE',
          item.mobileTag || item.tag || 'INITIATIVE',
          item.title,
          item.mobileTitle || item.title,
          item.partner || '',
          item.mobilePartner || item.partner || '',
          item.lead || '',
          item.locations || '',
          item.mobileLocations || item.locations || '',
          item.desc || '',
          item.mobileDesc || item.desc || '',
          item.outcomes || '',
          JSON.stringify(item.stats || []),
          JSON.stringify(item.mobileStats || []),
          item.img || '/events/workshop.jpg',
          item.displayOrder || 0
        ]
      );
    }
  }

  store.initiativesTableEnsured = true;
}

export async function getInitiatives() {
  try {
    const p = getInitiativesFilePath();
    if (fs.existsSync(p)) {
      const diskMtime = fs.statSync(p).mtimeMs;
      if (globalThis._localInitiativesMtimeMs && globalThis._localInitiativesMtimeMs !== diskMtime) {
        invalidateInitiativesCache();
      }
    }
  } catch (_) {}

  const cached = getCachedValue('initiatives:all');
  if (cached) {
    return cached;
  }

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureInitiativesTableExist(currentPool);
      const res = await currentPool.query('SELECT * FROM initiatives ORDER BY display_order ASC, id ASC');
      markDbOnline();
      const result = res.rows.map(mapInitiativeRow);
      if (result.length > 0) {
        saveLocalInitiatives(result);
        triggerCloudinaryCleanupAsync();
        return setCachedValue('initiatives:all', result);
      }
    } catch (error) {
      markDbOffline(error);
      console.warn("Error fetching initiatives from DB, returning local store:", error?.message || error);
    }
  }

  const local = readLocalInitiatives();
  triggerCloudinaryCleanupAsync();
  return setCachedValue('initiatives:all', local);
}

export async function getInitiativeById(idOrSlug) {
  const p = idOrSlug != null ? String(idOrSlug).trim() : '';
  if (!p) return null;

  const cacheKey = `initiatives:item:${p}`;
  const cachedItem = getCachedValue(cacheKey);
  if (cachedItem !== undefined) return cachedItem;

  const cachedList = getCachedValue('initiatives:all');
  if (Array.isArray(cachedList)) {
    const found = cachedList.find(i => i.slug === p || String(i.id) === p);
    if (found) return found;
  }

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureInitiativesTableExist(currentPool);
      const res = await currentPool.query(
        'SELECT * FROM initiatives WHERE id::text = $1 OR slug = $1 LIMIT 1',
        [p]
      );
      markDbOnline();
      if (res.rows.length > 0) {
        return setCachedValue(cacheKey, mapInitiativeRow(res.rows[0]));
      }
    } catch (error) {
      markDbOffline(error);
      console.warn("Error fetching initiative by id/slug from DB, checking local store:", error?.message || error);
    }
  }

  const local = readLocalInitiatives();
  return local.find(i => i.slug === p || String(i.id) === p) || null;
}

export async function addInitiative(data) {
  invalidateInitiativesCache();

  const {
    tag = 'INITIATIVE',
    mobileTag,
    title,
    mobileTitle,
    partner = '',
    mobilePartner,
    lead = '',
    locations = '',
    mobileLocations,
    desc = '',
    mobileDesc,
    outcomes = '',
    stats = [],
    mobileStats = [],
    img = '/events/workshop.jpg',
    displayOrder = 0,
    slug
  } = data || {};

  const cleanTitle = String(title || '').trim();
  if (!cleanTitle) {
    throw new Error('Initiative title is required');
  }
  const candidateSlug = slugify(slug || cleanTitle) || `initiative-${Date.now()}`;
  const cleanStats = Array.isArray(stats) ? stats : [];
  const cleanMobileStats = Array.isArray(mobileStats) && mobileStats.length > 0 ? mobileStats : cleanStats;
  const cleanOrder = Number(displayOrder) || 0;

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureInitiativesTableExist(currentPool);
      const finalSlug = await generateUniqueSlug(currentPool, 'initiatives', candidateSlug);

      const query = `
        INSERT INTO initiatives (
          slug, tag, mobile_tag, title, mobile_title, partner, mobile_partner,
          lead, locations, mobile_locations, "desc", mobile_desc, outcomes,
          stats, mobile_stats, img, display_order
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15::jsonb, $16, $17
        ) RETURNING *;
      `;

      const res = await currentPool.query(query, [
        finalSlug,
        tag,
        mobileTag || tag,
        cleanTitle,
        mobileTitle || cleanTitle,
        partner,
        mobilePartner || partner,
        lead,
        locations,
        mobileLocations || locations,
        desc,
        mobileDesc || desc,
        outcomes,
        JSON.stringify(cleanStats),
        JSON.stringify(cleanMobileStats),
        img || '/events/workshop.jpg',
        cleanOrder
      ]);
      markDbOnline();
      const created = mapInitiativeRow(res.rows[0]);
      const local = readLocalInitiatives().filter(
        i => String(i.id) !== String(created.id) && i.slug !== created.slug
      );
      local.push(created);
      local.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0) || Number(a.id) - Number(b.id));
      saveLocalInitiatives(local);
      invalidateInitiativesCache();
      return created;
    } catch (error) {
      markDbOffline(error);
      console.warn("DB insert failed for initiative, using local fallback:", error?.message || error);
    }
  }

  const local = readLocalInitiatives();
  let uniqueSlug = candidateSlug;
  let counter = 1;
  while (local.some(i => i.slug === uniqueSlug)) {
    uniqueSlug = `${candidateSlug}-${counter++}`;
  }

  const localCreated = {
    id: Date.now(),
    slug: uniqueSlug,
    tag,
    mobileTag: mobileTag || tag,
    title: cleanTitle,
    mobileTitle: mobileTitle || cleanTitle,
    partner,
    mobilePartner: mobilePartner || partner,
    lead,
    locations,
    mobileLocations: mobileLocations || locations,
    desc,
    mobileDesc: mobileDesc || desc,
    outcomes,
    stats: cleanStats,
    mobileStats: cleanMobileStats,
    img: img || '/events/workshop.jpg',
    displayOrder: cleanOrder
  };
  const nextLocal = [...local, localCreated].sort(
    (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0) || Number(a.id) - Number(b.id)
  );
  saveLocalInitiatives(nextLocal);
  invalidateInitiativesCache();
  return localCreated;
}

export async function updateInitiative(idOrSlug, data) {
  invalidateInitiativesCache();
  const key = String(idOrSlug || '').trim();
  if (!key) throw new Error('Initiative ID or slug is required');

  const d = data || {};

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureInitiativesTableExist(currentPool);

      const existingRes = await currentPool.query(
        'SELECT * FROM initiatives WHERE id::text = $1 OR slug = $1 LIMIT 1',
        [key]
      );

      if (existingRes.rows.length > 0) {
        const existing = existingRes.rows[0];
        const targetId = existing.id;
        const finalTitle = d.title !== undefined ? String(d.title).trim() : existing.title;
        const candidateSlug = d.slug ? slugify(d.slug) : (existing.slug || slugify(finalTitle));
        const finalSlug = await generateUniqueSlug(currentPool, 'initiatives', candidateSlug, targetId);

        const nextTag = d.tag !== undefined ? d.tag : (existing.tag || 'INITIATIVE');
        const nextPartner = d.partner !== undefined ? d.partner : (existing.partner || '');
        const nextLocations = d.locations !== undefined ? d.locations : (existing.locations || '');
        const nextDesc = d.desc !== undefined ? d.desc : (existing.desc || '');
        const nextStats = d.stats !== undefined ? d.stats : parseJsonArrayField(existing.stats, []);
        const nextMobileStats = d.mobileStats !== undefined ? d.mobileStats : parseJsonArrayField(existing.mobile_stats, nextStats);

        const res = await currentPool.query(
          `UPDATE initiatives
           SET slug = $1, tag = $2, mobile_tag = $3, title = $4, mobile_title = $5,
               partner = $6, mobile_partner = $7, lead = $8, locations = $9,
               mobile_locations = $10, "desc" = $11, mobile_desc = $12, outcomes = $13,
               stats = $14::jsonb, mobile_stats = $15::jsonb, img = $16, display_order = $17
           WHERE id = $18
           RETURNING *;`,
          [
            finalSlug,
            nextTag,
            d.mobileTag !== undefined ? d.mobileTag : (d.tag !== undefined ? d.tag : (existing.mobile_tag || nextTag)),
            finalTitle,
            d.mobileTitle !== undefined ? d.mobileTitle : (d.title !== undefined ? d.title : (existing.mobile_title || finalTitle)),
            nextPartner,
            d.mobilePartner !== undefined ? d.mobilePartner : (d.partner !== undefined ? d.partner : (existing.mobile_partner || nextPartner)),
            d.lead !== undefined ? d.lead : (existing.lead || ''),
            nextLocations,
            d.mobileLocations !== undefined ? d.mobileLocations : (d.locations !== undefined ? d.locations : (existing.mobile_locations || nextLocations)),
            nextDesc,
            d.mobileDesc !== undefined ? d.mobileDesc : (d.desc !== undefined ? d.desc : (existing.mobile_desc || nextDesc)),
            d.outcomes !== undefined ? d.outcomes : (existing.outcomes || ''),
            JSON.stringify(Array.isArray(nextStats) ? nextStats : []),
            JSON.stringify(Array.isArray(nextMobileStats) ? nextMobileStats : []),
            d.img !== undefined ? (d.img || '/events/workshop.jpg') : (existing.img || '/events/workshop.jpg'),
            d.displayOrder !== undefined ? (Number(d.displayOrder) || 0) : (existing.display_order || 0),
            targetId
          ]
        );
        markDbOnline();
        const updated = mapInitiativeRow(res.rows[0]);
        const local = readLocalInitiatives();
        const idx = local.findIndex(i => String(i.id) === String(updated.id) || i.slug === updated.slug || String(i.id) === key);
        if (idx !== -1) local[idx] = updated;
        else local.push(updated);
        local.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0) || Number(a.id) - Number(b.id));
        saveLocalInitiatives(local);
        invalidateInitiativesCache();

        if (existing.img && existing.img !== updated.img) {
          await enqueueCloudinaryAssetsForDeletion([existing.img], `initiative-${updated.id}`, local);
        }

        return updated;
      }
    } catch (error) {
      markDbOffline(error);
      console.warn("DB update failed for initiative, using local fallback:", error?.message || error);
    }
  }

  const local = readLocalInitiatives();
  const idx = local.findIndex(i => String(i.id) === key || i.slug === key);
  if (idx === -1) {
    throw new Error('Initiative not found');
  }

  const existing = local[idx];
  const finalTitle = d.title !== undefined ? String(d.title).trim() : existing.title;
  const nextTag = d.tag !== undefined ? d.tag : existing.tag;
  const nextPartner = d.partner !== undefined ? d.partner : existing.partner;
  const nextLocations = d.locations !== undefined ? d.locations : existing.locations;
  const nextDesc = d.desc !== undefined ? d.desc : existing.desc;
  const nextStats = d.stats !== undefined ? d.stats : (existing.stats || []);

  const updated = {
    ...existing,
    slug: d.slug ? slugify(d.slug) : (existing.slug || slugify(finalTitle)),
    tag: nextTag,
    mobileTag: d.mobileTag !== undefined ? d.mobileTag : (d.tag !== undefined ? d.tag : existing.mobileTag),
    title: finalTitle,
    mobileTitle: d.mobileTitle !== undefined ? d.mobileTitle : (d.title !== undefined ? d.title : existing.mobileTitle),
    partner: nextPartner,
    mobilePartner: d.mobilePartner !== undefined ? d.mobilePartner : (d.partner !== undefined ? d.partner : existing.mobilePartner),
    lead: d.lead !== undefined ? d.lead : existing.lead,
    locations: nextLocations,
    mobileLocations: d.mobileLocations !== undefined ? d.mobileLocations : (d.locations !== undefined ? d.locations : existing.mobileLocations),
    desc: nextDesc,
    mobileDesc: d.mobileDesc !== undefined ? d.mobileDesc : (d.desc !== undefined ? d.desc : existing.mobileDesc),
    outcomes: d.outcomes !== undefined ? d.outcomes : existing.outcomes,
    stats: nextStats,
    mobileStats: d.mobileStats !== undefined ? d.mobileStats : nextStats,
    img: d.img !== undefined ? (d.img || '/events/workshop.jpg') : existing.img,
    displayOrder: d.displayOrder !== undefined ? (Number(d.displayOrder) || 0) : existing.displayOrder
  };
  local[idx] = updated;
  local.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0) || Number(a.id) - Number(b.id));
  saveLocalInitiatives(local);
  invalidateInitiativesCache();

  if (existing.img && existing.img !== updated.img) {
    await enqueueCloudinaryAssetsForDeletion([existing.img], `initiative-${updated.id}`, local);
  }

  return updated;
}

export async function deleteInitiative(idOrSlug) {
  invalidateInitiativesCache();
  const key = String(idOrSlug || '').trim();
  if (!key) throw new Error('Initiative ID or slug is required');

  const urlsToClean = [];
  let deletedInDb = false;
  let remainingInitiatives = [];
  let deletedMeta = null;

  if (shouldAttemptDb()) {
    try {
      const currentPool = getPool();
      await ensureInitiativesTableExist(currentPool);
      const res = await currentPool.query(
        'DELETE FROM initiatives WHERE id::text = $1 OR slug = $1 RETURNING id, slug, img;',
        [key]
      );
      markDbOnline();
      deletedInDb = res.rows.length > 0;
      for (const row of res.rows) {
        if (!deletedMeta) deletedMeta = { id: row.id, slug: row.slug };
        if (row.img) urlsToClean.push(row.img);
      }
      if (deletedInDb) {
        const remRes = await currentPool.query('SELECT id, img FROM initiatives;');
        remainingInitiatives = remRes.rows;
      }
    } catch (error) {
      markDbOffline(error);
      console.warn("DB delete failed for initiative, deleting locally:", error?.message || error);
    }
  }

  const local = readLocalInitiatives();
  const removedLocal = local.filter(i => String(i.id) === key || i.slug === key);
  for (const i of removedLocal) {
    if (!deletedMeta) deletedMeta = { id: i.id, slug: i.slug };
    if (i.img) urlsToClean.push(i.img);
  }
  const filtered = local.filter(i => String(i.id) !== key && i.slug !== key);
  const deletedLocally = filtered.length !== local.length;
  if (deletedLocally) {
    saveLocalInitiatives(filtered);
  }

  if (!deletedInDb && !deletedLocally) {
    throw new Error('Initiative not found');
  }

  if (remainingInitiatives.length === 0) {
    remainingInitiatives = filtered;
  }

  if (urlsToClean.length > 0) {
    await enqueueCloudinaryAssetsForDeletion(urlsToClean, `initiative-${key}`, remainingInitiatives);
  }

  invalidateInitiativesCache();
  return { success: true, id: deletedMeta?.id ?? key, slug: deletedMeta?.slug ?? key };
}
