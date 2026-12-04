import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';
import { slugify, generateUniqueSlug } from './slug.js';
import { sortEventsLatestFirst } from './eventUtils.js';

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
    id: 2,
    tag: 'GOVERNMENT OF KERALA COLLABORATION',
    mobileTag: 'GOVERNMENT COLLABORATION',
    title: 'STEM Training for Gifted Students Across 41 Educational Districts',
    mobileTitle: 'STEM Training for Gifted Students Across 41 Districts',
    slug: 'stem-training-for-gifted-students-across-41-educational-districts',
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
    id: 3,
    tag: 'GLOBAL ACADEMIC ENGAGEMENT',
    mobileTag: 'GLOBAL ACADEMIC ENGAGEMENT',
    title: 'LEnSE – Clarkson University International STEM Partnership',
    mobileTitle: 'LEnSE – Clarkson University International STEM Partnership',
    slug: 'lense-clarkson-university-international-stem-partnership',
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
    id: 4,
    tag: 'HANDS-ON INFRASTRUCTURE',
    mobileTag: 'HANDS-ON INFRASTRUCTURE',
    title: 'Dedicated STEM Learning Lab at Kazhakkoottam',
    mobileTitle: 'Dedicated STEM Learning Lab at Kazhakkoottam',
    slug: 'dedicated-stem-learning-lab-at-kazhakkoottam',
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
            cover_image VARCHAR(500)
          );
          ALTER TABLE resources ADD COLUMN IF NOT EXISTS slug VARCHAR(255);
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
  } catch (err) {
    console.warn("Error writing events to local storage:", err?.message || err);
  }
}

export function readLocalEvents() {
  if (globalThis._localEventsCache && Array.isArray(globalThis._localEventsCache) && globalThis._localEventsCache.length > 0) {
    return globalThis._localEventsCache;
  }
  try {
    const p = getEventsFilePath();
    if (fs.existsSync(p)) {
      const content = fs.readFileSync(p, 'utf8');
      lastWrittenJson = content;
      const data = JSON.parse(content);
      if (Array.isArray(data) && data.length > 0) {
        globalThis._localEventsCache = data;
        return data;
      }
    }
  } catch (_) {}
  globalThis._localEventsCache = DEFAULT_EVENTS;
  return DEFAULT_EVENTS;
}

// Fetch all events from DB (60s server TTL cache + grouped LEFT JOIN + local fallback)
export async function getEvents() {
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

// Add a new event to DB with automatic local fallback
export async function addEvent(eventData) {
  invalidateEventsCache();
  const { dateDay, dateMonth, dateYear, category, title, subtitle, imageUrl, filterType, details, slug } = eventData;
  const rawTitle = String(title || 'New Event').trim();
  const candidateSlug = slugify(slug || rawTitle) || `event-${Date.now()}`;
  const finalDateDay = String(dateDay || '01').trim();
  const finalDateMonth = String(dateMonth || 'JAN').toUpperCase().trim();
  const finalDateYear = String(dateYear || '2025').trim();
  const finalCategory = String(category || 'CONFERENCE').toUpperCase().trim();
  const finalFilterType = String(filterType || 'Conferences').trim();
  const finalImageUrl = String(imageUrl && String(imageUrl).trim() ? imageUrl : '/events/e1.png').trim();
  const finalSubtitle = String(subtitle || '').trim();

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

// Delete an event from DB (by numeric ID or slug) with local fallback
export async function deleteEvent(idOrSlug, slugFallback) {
  invalidateEventsCache();
  const p1 = idOrSlug != null ? String(idOrSlug).trim() : '';
  const p2 = slugFallback != null ? String(slugFallback).trim() : '';

  // 1. Try DB deletion
  try {
    const currentPool = getPool();
    if (p1 || p2) {
      await currentPool.query(`
        DELETE FROM events 
        WHERE (id::text = $1 AND $1 != '') 
           OR (slug IS NOT NULL AND slug = $1 AND $1 != '')
           OR ($2 != '' AND (id::text = $2 OR (slug IS NOT NULL AND slug = $2)))
      `, [p1, p2]);
      currentPool.query(
        'DELETE FROM event_registrations WHERE event_slug = $1 OR event_slug = $2',
        [p1, p2]
      ).catch(() => {});
    }
  } catch (dbErr) {
    console.warn("DB delete event notice:", dbErr?.message || dbErr);
  }

  // 2. Also delete from local fallback storage
  const local = readLocalEvents().filter(e => 
    String(e.id) !== p1 && e.slug !== p1 &&
    (!p2 || (String(e.id) !== p2 && e.slug !== p2))
  );
  saveLocalEvents(local);
  invalidateEventsCache();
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

export async function registerForEvent(eventSlug, data) {
  if (shouldAttemptDb()) {
    try {
      await ensureTablesExist();
      const currentPool = getPool();
      await currentPool.query(
        `INSERT INTO event_registrations (event_slug, name, phone, dob, institution)
         VALUES ($1, $2, $3, $4, $5)`,
        [eventSlug, data.name, data.phone, data.dob, data.institution || '']
      );
      markDbOnline();
      invalidateEventsCache();
      return { success: true };
    } catch (err) {
      markDbOffline(err);
    }
  }

  // Local fallback registration
  const local = readLocalRegistrations();
  const newReg = {
    id: Date.now(),
    eventSlug: String(eventSlug),
    name: data.name,
    phone: data.phone,
    dob: data.dob,
    institution: data.institution || '',
    createdAt: new Date().toISOString()
  };
  saveLocalRegistrations([newReg, ...local]);
  invalidateEventsCache();
  return { success: true };
}

export async function getEventRegistrations(eventSlug) {
  let dbRegs = [];
  if (shouldAttemptDb()) {
    try {
      await ensureTablesExist();
      const currentPool = getPool();
      const res = await currentPool.query(
        `SELECT * FROM event_registrations WHERE event_slug = $1 ORDER BY created_at DESC`,
        [String(eventSlug)]
      );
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

  const local = readLocalRegistrations().filter(r => String(r.eventSlug) === String(eventSlug));
  const mergedMap = new Map();
  for (const r of dbRegs) mergedMap.set(String(r.id), r);
  for (const r of local) {
    if (!mergedMap.has(String(r.id))) mergedMap.set(String(r.id), r);
  }
  return Array.from(mergedMap.values());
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
    fs.writeFileSync(p, JSON.stringify(enquiries, null, 2), 'utf8');
  } catch (_) {}
}

export async function addEnquiry(data) {
  if (shouldAttemptDb()) {
    try {
      await ensureTablesExist();
      const currentPool = getPool();
      const query = `
        INSERT INTO enquiries (name, email, organization, subject, message)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *;
      `;
      const values = [
        data.name,
        data.email,
        data.organization || '',
        data.subject || 'General Enquiry',
        data.message
      ];
      const res = await currentPool.query(query, values);
      return res.rows[0];
    } catch (error) {
      markDbOffline(error);
    }
  }

  // Resilient local fallback persistence
  const local = readLocalEnquiries();
  const fallbackEnquiry = {
    id: Date.now(),
    name: data.name,
    email: data.email,
    organization: data.organization || '',
    subject: data.subject || 'General Enquiry',
    message: data.message,
    status: 'unread',
    createdAt: new Date().toISOString()
  };
  saveLocalEnquiries([fallbackEnquiry, ...local]);
  return fallbackEnquiry;
}

export async function getEnquiries() {
  let dbEnquiries = [];
  if (shouldAttemptDb()) {
    try {
      await ensureTablesExist();
      const currentPool = getPool();
      const res = await currentPool.query('SELECT * FROM enquiries ORDER BY created_at DESC');
      dbEnquiries = res.rows.map(row => ({
        id: row.id,
        name: row.name,
        email: row.email,
        organization: row.organization,
        subject: row.subject,
        message: row.message,
        status: row.status,
        createdAt: row.created_at
      }));
    } catch (error) {
      markDbOffline(error);
    }
  }

  const local = readLocalEnquiries();
  const mergedMap = new Map();
  for (const e of dbEnquiries) mergedMap.set(String(e.id), e);
  for (const e of local) {
    if (!mergedMap.has(String(e.id))) mergedMap.set(String(e.id), e);
  }
  return Array.from(mergedMap.values());
}

export async function markEnquiryAsRead(id) {
  await ensureTablesExist();
  const currentPool = getPool();
  try {
    const query = `UPDATE enquiries SET status = 'read' WHERE id = $1 RETURNING *;`;
    const res = await currentPool.query(query, [id]);
    return res.rows[0];
  } catch (error) {
    console.error("Error updating enquiry status:", error);
    throw error;
  }
}

export async function deleteEnquiry(id) {
  await ensureTablesExist();
  const currentPool = getPool();
  try {
    await currentPool.query(`DELETE FROM enquiries WHERE id = $1`, [id]);
    return { success: true };
  } catch (error) {
    console.error("Error deleting enquiry:", error);
    throw error;
  }
}

// ==========================================
// NEWS CRUD
// ==========================================

export async function getNews() {
  const cached = getCachedValue('news:all');
  if (cached) {
    return cached;
  }

  if (shouldAttemptDb()) {
    try {
      const res = await queryWithTableInit('SELECT * FROM news ORDER BY id DESC');
      if (!res || res.rows.length === 0) {
        return setCachedValue('news:all', DEFAULT_NEWS);
      }
      const mapped = res.rows.map(row => ({
        id: row.id,
        slug: row.slug || slugify(row.title) || String(row.id),
        tag: row.tag,
        category: row.category,
        title: row.title,
        desc: row.desc,
        date: row.date,
        imageUrl: row.image_url,
        author: row.author || 'LEnSE Admin',
        readTime: row.read_time || '5 min read',
        details: row.details || {}
      }));
      return setCachedValue('news:all', mapped);
    } catch (error) {
      markDbOffline(error);
      console.warn("Error fetching news, returning default news:", error?.message || error);
    }
  }
  return DEFAULT_NEWS;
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
      const res = await queryWithTableInit(
        'SELECT * FROM news WHERE slug = $1 OR id::text = $1 LIMIT 1;',
        [p]
      );
      if (res.rows.length === 0) return null;
      const row = res.rows[0];
      return setCachedValue(cacheKey, {
        id: row.id,
        slug: row.slug || slugify(row.title) || String(row.id),
        tag: row.tag,
        category: row.category,
        title: row.title,
        desc: row.desc,
        date: row.date,
        imageUrl: row.image_url,
        author: row.author || 'LEnSE Admin',
        readTime: row.read_time || '5 min read',
        details: row.details || {}
      });
    } catch (error) {
      markDbOffline(error);
      console.error("Error fetching news by ID or slug:", error);
    }
  }

  return DEFAULT_NEWS.find(n => n.slug === p || String(n.id) === p) || null;
}

export async function addNews(newsData) {
  await ensureTablesExist();
  const currentPool = getPool();
  const { tag, category, title, desc, date, imageUrl, slug, details, author, readTime } = newsData;

  const finalSlug = await generateUniqueSlug(currentPool, 'news', slug || title || 'news');

  const query = `
    INSERT INTO news (slug, tag, category, title, "desc", date, image_url, details, author, read_time)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10)
    RETURNING *;
  `;
  try {
    const res = await currentPool.query(query, [
      finalSlug,
      tag,
      category,
      title,
      desc,
      date,
      imageUrl,
      JSON.stringify(details || {}),
      author || 'LEnSE Admin',
      readTime || '5 min read'
    ]);
    markDbOnline();
    invalidateNewsCache();
    const row = res.rows[0];
    return {
      id: row.id,
      slug: row.slug,
      tag: row.tag,
      category: row.category,
      title: row.title,
      desc: row.desc,
      date: row.date,
      imageUrl: row.image_url,
      author: row.author,
      readTime: row.read_time,
      details: row.details || {}
    };
  } catch (error) {
    console.error("Error inserting news:", error);
    throw error;
  }
}

export async function updateNews(idOrSlug, newsData) {
  invalidateNewsCache();
  await ensureTablesExist();
  const currentPool = getPool();
  const { tag, category, title, desc, date, imageUrl, slug, details, author, readTime } = newsData;

  const existing = await getNewsById(idOrSlug);
  if (!existing) throw new Error("News not found");

  const targetId = existing.id;
  const candidateSlug = slug || existing.slug || slugify(title);
  const finalSlug = await generateUniqueSlug(currentPool, 'news', candidateSlug, targetId);

  const query = `
    UPDATE news
    SET slug = $1, tag = $2, category = $3, title = $4, "desc" = $5, date = $6,
        image_url = $7, details = $8::jsonb, author = $9, read_time = $10
    WHERE id = $11
    RETURNING *;
  `;
  try {
    const res = await currentPool.query(query, [
      finalSlug,
      tag,
      category,
      title,
      desc,
      date,
      imageUrl,
      JSON.stringify(details || {}),
      author || 'LEnSE Admin',
      readTime || '5 min read',
      targetId
    ]);
    if (res.rows.length === 0) throw new Error("News not found");
    markDbOnline();
    invalidateNewsCache();
    const row = res.rows[0];
    return {
      id: row.id,
      slug: row.slug,
      tag: row.tag,
      category: row.category,
      title: row.title,
      desc: row.desc,
      date: row.date,
      imageUrl: row.image_url,
      author: row.author,
      readTime: row.read_time,
      details: row.details || {}
    };
  } catch (error) {
    console.error("Error updating news:", error);
    throw error;
  }
}

export async function deleteNews(idOrSlug) {
  await ensureTablesExist();
  const currentPool = getPool();
  try {
    const res = await currentPool.query(
      'DELETE FROM news WHERE id::text = $1 OR slug = $1 RETURNING id, slug;',
      [String(idOrSlug)]
    );
    if (res.rows.length === 0) throw new Error("News not found");
    markDbOnline();
    invalidateNewsCache();
    return { success: true, id: res.rows[0].id, slug: res.rows[0].slug };
  } catch (error) {
    console.error("Error deleting news:", error);
    throw error;
  }
}

// ==========================================
// RESOURCES CRUD
// ==========================================

export async function getResources() {
  const cached = getCachedValue('resources:all');
  if (cached) {
    return cached;
  }

  if (shouldAttemptDb()) {
    try {
      const res = await queryWithTableInit('SELECT * FROM resources ORDER BY id DESC');
      if (!res || res.rows.length === 0) {
        return setCachedValue('resources:all', DEFAULT_RESOURCES);
      }

      const mapped = res.rows.map(row => ({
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
      }));
      return setCachedValue('resources:all', mapped);
    } catch (error) {
      markDbOffline(error);
      console.warn("Error fetching resources, returning defaults:", error?.message || error);
    }
  }
  return DEFAULT_RESOURCES;
}

export async function addResource(resData) {
  await ensureTablesExist();
  const currentPool = getPool();
  const {
    title,
    slug,
    category,
    type,
    size,
    desc,
    date,
    downloadUrl,
    coverType = 'report',
    themeColor = 'emerald',
    customBadge = '',
    coverImage = '/campus_building.jpg',
    coverTitle = '',
    coverSubtitle = '',
    coverDate = ''
  } = resData;

  const finalSlug = await generateUniqueSlug(currentPool, 'resources', slug || title || 'resource');

  const query = `
    INSERT INTO resources (
      slug, title, category, type, size, "desc", date, download_url,
      cover_type, theme_color, custom_badge, cover_image,
      cover_title, cover_subtitle, cover_date
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
    RETURNING *;
  `;
  try {
    const res = await currentPool.query(query, [
      finalSlug,
      title,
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
    invalidateResourcesCache();
    const row = res.rows[0];
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category,
      type: row.type,
      size: row.size,
      desc: row.desc,
      date: row.date,
      downloadUrl: row.download_url,
      coverType: row.cover_type,
      themeColor: row.theme_color,
      customBadge: row.custom_badge,
      coverImage: row.cover_image,
      coverTitle: row.cover_title,
      coverSubtitle: row.cover_subtitle,
      coverDate: row.cover_date
    };
  } catch (error) {
    console.error("Error inserting resource:", error);
    throw error;
  }
}

export async function updateResource(idOrSlug, resData) {
  invalidateResourcesCache();
  await ensureTablesExist();
  const currentPool = getPool();
  const {
    title,
    slug,
    category,
    type,
    size,
    desc,
    date,
    downloadUrl,
    coverType = 'report',
    themeColor = 'emerald',
    customBadge = '',
    coverImage = '/campus_building.jpg',
    coverTitle = '',
    coverSubtitle = '',
    coverDate = ''
  } = resData;

  const existingRes = await currentPool.query(
    'SELECT * FROM resources WHERE slug = $1 OR id::text = $1 LIMIT 1',
    [String(idOrSlug)]
  );
  if (existingRes.rows.length === 0) throw new Error("Resource not found");
  const existing = existingRes.rows[0];

  const targetId = existing.id;
  const finalTitle = title !== undefined ? title : existing.title;
  const candidateSlug = slug || existing.slug || slugify(finalTitle);
  const finalSlug = await generateUniqueSlug(currentPool, 'resources', candidateSlug, targetId);

  const finalCategory = category !== undefined ? category : existing.category;
  const finalType = type !== undefined ? type : existing.type;
  const finalSize = size !== undefined ? size : existing.size;
  const finalDesc = desc !== undefined ? desc : existing.desc;
  const finalDate = date !== undefined ? date : existing.date;
  const finalDownloadUrl = downloadUrl !== undefined ? downloadUrl : existing.download_url;
  const finalCoverType = coverType !== undefined ? coverType : (existing.cover_type || 'report');
  const finalThemeColor = themeColor !== undefined ? themeColor : (existing.theme_color || 'emerald');
  const finalCustomBadge = customBadge !== undefined ? customBadge : (existing.custom_badge || '');
  const finalCoverImage = coverImage !== undefined ? coverImage : (existing.cover_image || '/campus_building.jpg');
  const finalCoverTitle = coverTitle !== undefined ? coverTitle : (existing.cover_title || '');
  const finalCoverSubtitle = coverSubtitle !== undefined ? coverSubtitle : (existing.cover_subtitle || '');
  const finalCoverDate = coverDate !== undefined ? coverDate : (existing.cover_date || '');

  const query = `
    UPDATE resources
    SET slug = $1, title = $2, category = $3, type = $4, size = $5, "desc" = $6, date = $7, download_url = $8,
        cover_type = $9, theme_color = $10, custom_badge = $11, cover_image = $12,
        cover_title = $13, cover_subtitle = $14, cover_date = $15
    WHERE id = $16
    RETURNING *;
  `;
  try {
    const res = await currentPool.query(query, [
      finalSlug,
      finalTitle,
      finalCategory,
      finalType,
      finalSize,
      finalDesc,
      finalDate,
      finalDownloadUrl,
      finalCoverType,
      finalThemeColor,
      finalCustomBadge,
      finalCoverImage,
      finalCoverTitle,
      finalCoverSubtitle,
      finalCoverDate,
      targetId
    ]);
    if (res.rows.length === 0) throw new Error("Resource not found");
    markDbOnline();
    invalidateResourcesCache();
    const row = res.rows[0];
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: row.category,
      type: row.type,
      size: row.size,
      desc: row.desc,
      date: row.date,
      downloadUrl: row.download_url,
      coverType: row.cover_type,
      themeColor: row.theme_color,
      customBadge: row.custom_badge,
      coverImage: row.cover_image,
      coverTitle: row.cover_title,
      coverSubtitle: row.cover_subtitle,
      coverDate: row.cover_date
    };
  } catch (error) {
    console.error("Error updating resource:", error);
    throw error;
  }
}

export async function deleteResource(idOrSlug) {
  await ensureTablesExist();
  const currentPool = getPool();
  try {
    const res = await currentPool.query(
      'DELETE FROM resources WHERE id::text = $1 OR slug = $1 RETURNING id, slug;',
      [String(idOrSlug)]
    );
    if (res.rows.length === 0) throw new Error("Resource not found");
    markDbOnline();
    invalidateResourcesCache();
    return { success: true, id: res.rows[0].id, slug: res.rows[0].slug };
  } catch (error) {
    console.error("Error deleting resource:", error);
    throw error;
  }
}

// ==========================================
// INITIATIVES CRUD
// ==========================================

export function invalidateInitiativesCache() {
  invalidateCachePrefix('initiatives');
}

export async function getInitiatives() {
  const cached = getCachedValue('initiatives:all');
  if (cached) {
    return cached;
  }

  if (shouldAttemptDb()) {
    try {
      const res = await queryWithTableInit('SELECT * FROM initiatives ORDER BY display_order ASC, id ASC');
      if (!res || res.rows.length === 0) {
        return setCachedValue('initiatives:all', DEFAULT_INITIATIVES);
      }
      const result = res.rows.map(row => ({
        id: row.id,
        slug: row.slug || slugify(row.title) || String(row.id),
        tag: row.tag || 'INITIATIVE',
        mobileTag: row.mobile_tag || row.tag || 'INITIATIVE',
        title: row.title,
        mobileTitle: row.mobile_title || row.title,
        partner: row.partner || '',
        mobilePartner: row.mobile_partner || row.partner || '',
        lead: row.lead || '',
        locations: row.locations || '',
        mobileLocations: row.mobile_locations || row.locations || '',
        desc: row.desc || '',
        mobileDesc: row.mobile_desc || row.desc || '',
        outcomes: row.outcomes || '',
        stats: Array.isArray(row.stats) ? row.stats : [],
        mobileStats: Array.isArray(row.mobile_stats) && row.mobile_stats.length > 0 ? row.mobile_stats : (Array.isArray(row.stats) ? row.stats : []),
        img: row.img || '/events/workshop.jpg',
        displayOrder: row.display_order || 0
      }));

      return setCachedValue('initiatives:all', result);
    } catch (error) {
      markDbOffline(error);
      console.warn("Error fetching initiatives from DB, returning defaults:", error?.message || error);
    }
  }
  return DEFAULT_INITIATIVES;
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
      const res = await queryWithTableInit(
        'SELECT * FROM initiatives WHERE id::text = $1 OR slug = $1 LIMIT 1',
        [p]
      );
      if (res.rows.length === 0) return null;
      const row = res.rows[0];
      return setCachedValue(cacheKey, {
        id: row.id,
        slug: row.slug || slugify(row.title) || String(row.id),
        tag: row.tag || 'INITIATIVE',
        mobileTag: row.mobile_tag || row.tag || 'INITIATIVE',
        title: row.title,
        mobileTitle: row.mobile_title || row.title,
        partner: row.partner || '',
        mobilePartner: row.mobile_partner || row.partner || '',
        lead: row.lead || '',
        locations: row.locations || '',
        mobileLocations: row.mobile_locations || row.locations || '',
        desc: row.desc || '',
        mobileDesc: row.mobile_desc || row.desc || '',
        outcomes: row.outcomes || '',
        stats: Array.isArray(row.stats) ? row.stats : [],
        mobileStats: Array.isArray(row.mobile_stats) && row.mobile_stats.length > 0 ? row.mobile_stats : (Array.isArray(row.stats) ? row.stats : []),
        img: row.img || '/events/workshop.jpg',
        displayOrder: row.display_order || 0
      });
    } catch (error) {
      markDbOffline(error);
      console.error("Error fetching initiative by id/slug:", error);
    }
  }

  return DEFAULT_INITIATIVES.find(i => i.slug === p || String(i.id) === p) || null;
}

export async function addInitiative(data) {
  invalidateInitiativesCache();
  await ensureTablesExist();
  const currentPool = getPool();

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
  } = data;

  const finalSlug = await generateUniqueSlug(currentPool, 'initiatives', slug || title || 'initiative');

  const query = `
    INSERT INTO initiatives (
      slug, tag, mobile_tag, title, mobile_title, partner, mobile_partner,
      lead, locations, mobile_locations, "desc", mobile_desc, outcomes,
      stats, mobile_stats, img, display_order
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15::jsonb, $16, $17
    ) RETURNING *;
  `;

  try {
    const res = await currentPool.query(query, [
      finalSlug,
      tag,
      mobileTag || tag,
      title,
      mobileTitle || title,
      partner,
      mobilePartner || partner,
      lead,
      locations,
      mobileLocations || locations,
      desc,
      mobileDesc || desc,
      outcomes,
      JSON.stringify(stats),
      JSON.stringify(mobileStats),
      img,
      displayOrder
    ]);
    markDbOnline();
    invalidateInitiativesCache();
    const row = res.rows[0];
    return {
      id: row.id,
      slug: row.slug,
      tag: row.tag,
      mobileTag: row.mobile_tag,
      title: row.title,
      mobileTitle: row.mobile_title,
      partner: row.partner,
      mobilePartner: row.mobile_partner,
      lead: row.lead,
      locations: row.locations,
      mobileLocations: row.mobile_locations,
      desc: row.desc,
      mobileDesc: row.mobile_desc,
      outcomes: row.outcomes,
      stats: row.stats,
      mobileStats: row.mobile_stats,
      img: row.img,
      displayOrder: row.display_order
    };
  } catch (error) {
    console.error("Error inserting initiative:", error);
    throw error;
  }
}

export async function updateInitiative(idOrSlug, data) {
  invalidateInitiativesCache();
  await ensureTablesExist();
  const currentPool = getPool();

  const existing = await getInitiativeById(idOrSlug);
  if (!existing) throw new Error("Initiative not found");

  const targetId = existing.id;
  const candidateSlug = data.slug || existing.slug || slugify(data.title);
  const finalSlug = await generateUniqueSlug(currentPool, 'initiatives', candidateSlug, targetId);

  const query = `
    UPDATE initiatives
    SET slug = $1, tag = $2, mobile_tag = $3, title = $4, mobile_title = $5,
        partner = $6, mobile_partner = $7, lead = $8, locations = $9,
        mobile_locations = $10, "desc" = $11, mobile_desc = $12, outcomes = $13,
        stats = $14::jsonb, mobile_stats = $15::jsonb, img = $16, display_order = $17
    WHERE id = $18
    RETURNING *;
  `;

  try {
    const res = await currentPool.query(query, [
      finalSlug,
      data.tag || existing.tag,
      data.mobileTag || data.tag || existing.mobileTag,
      data.title || existing.title,
      data.mobileTitle || data.title || existing.mobileTitle,
      data.partner ?? existing.partner,
      data.mobilePartner ?? data.partner ?? existing.mobilePartner,
      data.lead ?? existing.lead,
      data.locations ?? existing.locations,
      data.mobileLocations ?? data.locations ?? existing.mobileLocations,
      data.desc ?? existing.desc,
      data.mobileDesc ?? data.desc ?? existing.mobileDesc,
      data.outcomes ?? existing.outcomes,
      JSON.stringify(data.stats ?? existing.stats),
      JSON.stringify(data.mobileStats ?? existing.mobileStats),
      data.img || existing.img,
      data.displayOrder ?? existing.displayOrder,
      targetId
    ]);
    markDbOnline();
    invalidateInitiativesCache();
    const row = res.rows[0];
    return {
      id: row.id,
      slug: row.slug,
      tag: row.tag,
      mobileTag: row.mobile_tag,
      title: row.title,
      mobileTitle: row.mobile_title,
      partner: row.partner,
      mobilePartner: row.mobile_partner,
      lead: row.lead,
      locations: row.locations,
      mobileLocations: row.mobile_locations,
      desc: row.desc,
      mobileDesc: row.mobile_desc,
      outcomes: row.outcomes,
      stats: row.stats,
      mobileStats: row.mobile_stats,
      img: row.img,
      displayOrder: row.display_order
    };
  } catch (error) {
    console.error("Error updating initiative:", error);
    throw error;
  }
}

export async function deleteInitiative(idOrSlug) {
  invalidateInitiativesCache();
  await ensureTablesExist();
  const currentPool = getPool();
  try {
    const res = await currentPool.query(
      'DELETE FROM initiatives WHERE id::text = $1 OR slug = $1 RETURNING id, slug;',
      [String(idOrSlug)]
    );
    if (res.rows.length === 0) throw new Error("Initiative not found");
    markDbOnline();
    invalidateInitiativesCache();
    return { success: true, id: res.rows[0].id, slug: res.rows[0].slug };
  } catch (error) {
    console.error("Error deleting initiative:", error);
    throw error;
  }
}
