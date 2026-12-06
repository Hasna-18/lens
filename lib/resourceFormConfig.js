export const RESOURCE_CATEGORIES = [
  'Brochures',
  'Submissions',
  'Courseware',
  'Toolkits',
  'Guides',
  'Reports'
];

export function getDefaultTemplateForCategory(cat) {
  const c = (cat || '').toLowerCase();
  if (c.includes('guide')) return { template: 'guide', theme: 'cyan', badge: 'LEnSE', l1: 'AI', l2: 'in Education' };
  if (c.includes('toolkit')) return { template: 'toolkit', theme: 'amber', badge: 'LEnSE', l1: 'STEM', l2: 'Activity Toolkit' };
  if (c.includes('course')) return { template: 'courseware', theme: 'lime', badge: 'FYUGP', l1: 'Learning', l2: 'Module' };
  if (c.includes('submission')) return { template: 'submission', theme: 'indigo', badge: 'SIET', l1: 'Call', l2: 'for Papers' };
  if (c.includes('brochure')) return { template: 'brochure', theme: 'crimson', badge: 'BROCHURE', l1: 'SIET 2025', l2: 'Conference' };
  return { template: 'report', theme: 'emerald', badge: 'LEnSE', l1: 'Annual', l2: 'Report' };
}

export function normalizeResourceRecord(item) {
  const defaults = getDefaultTemplateForCategory(item?.category);
  return {
    ...item,
    title: item?.title || '',
    category: item?.category || 'Brochures',
    type: item?.type || 'PDF',
    size: item?.size || 'Auto',
    desc: item?.desc || '',
    date: item?.date || '',
    downloadUrl: item?.downloadUrl || item?.download_url || '#',
    coverType: item?.coverType || item?.cover_type || defaults.template,
    themeColor: item?.themeColor || item?.theme_color || defaults.theme,
    customBadge: item?.customBadge || item?.custom_badge || defaults.badge,
    coverImage: item?.coverImage || item?.cover_image || '/campus_building.jpg',
    coverTitle: item?.coverTitle || item?.cover_title || '',
    coverSubtitle: item?.coverSubtitle || item?.cover_subtitle || '',
    coverDate: item?.coverDate || item?.cover_date || item?.date || ''
  };
}

export function createDefaultResourceForm(category = 'Brochures') {
  const defaults = getDefaultTemplateForCategory(category);
  const curDate = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });
  return {
    title: '',
    coverTitle: '',
    coverSubtitle: '',
    coverDate: curDate,
    category,
    type: 'PDF',
    size: 'Auto',
    desc: '',
    date: curDate,
    downloadUrl: '#',
    coverType: defaults.template,
    themeColor: defaults.theme,
    customBadge: defaults.badge,
    coverImage: '/campus_building.jpg'
  };
}

export function clearClientResourceCache() {
  if (typeof window === 'undefined') return;
  try { localStorage.removeItem('clese_resources_cache'); } catch {}
  try { sessionStorage.removeItem('clese_resources_cache'); } catch {}
}
