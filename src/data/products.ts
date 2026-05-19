---
import Layout from '../layouts/Layout.astro';
import { getLanguageFromURL, useTranslations, defaultLang, type Language } from '../i18n/translations';

const url = new URL(Astro.request.url);
const lang = getLanguageFromURL(url);
const t = useTranslations(lang);

// Product data for individual product pages
const productPages: Record<string, { titleKey: string; headingKey: string; descKey: string; productKey: string; features: string[]; highlights: { icon: string; title: string; desc: string }[] }> = {
  'powdercoat-equipment': {
    titleKey: 'powderCoatingMachine',
    headingKey: 'powderCoatingMachine',
    descKey: 'powderCoatingMachine',
    productKey: 'powderCoatingMachine',
    features: [],
    highlights: [
      { icon: '🎯', title: 'Complete System', desc: 'Turnkey solution with everything you need' },
      { icon: '⚡', title: 'Reliable Performance', desc: 'Built for consistent production output' },
      { icon: '📹', title: 'Video Demos', desc: 'See the equipment in action before purchase' },
    ],
  },
  'enamel-powdercoat': {
    titleKey: 'enamelLine',
    headingKey: 'enamelLine',
    descKey: 'enamelLine',
    productKey: 'enamelLine',
    features: [],
    highlights: [
      { icon: '🔥', title: 'High Temperature', desc: 'Furnace rated for enamel curing temperatures' },
      { icon: '🛡️', title: 'Acid Resistant', desc: 'Built to handle demanding industrial environments' },
      { icon: '🏭', title: 'Industrial Grade', desc: 'Designed for bakeware and appliance production' },
    ],
  },
  'powdercoat-aluminium-profiles': {
    titleKey: 'aluminiumProfiles',
    headingKey: 'aluminiumProfiles',
    descKey: 'aluminiumProfiles',
    productKey: 'aluminiumProfiles',
    features: [],
    highlights: [
      { icon: '🤖', title: 'Automated Lines', desc: 'Consistent quality through automation' },
      { icon: '📐', title: 'Space Efficient', desc: 'Optimized floor space utilization' },
      { icon: '📦', title: 'High Volume', desc: 'Designed for large-scale production' },
    ],
  },
  'cnc-machine-supplier': {
    titleKey: 'cncNewUsed',
    headingKey: 'cncNewUsed',
    descKey: 'cncNewUsed',
    productKey: 'cncNewUsed',
    features: [],
    highlights: [
      { icon: '⚙️', title: 'New Models', desc: 'Latest CNC technology available' },
      { icon: '🔄', title: 'Weekly Used', desc: 'Regularly updated used machine inventory' },
      { icon: '🤝', title: 'Installation Support', desc: 'Help with startup and setup' },
    ],
  },
  'used-machines': {
    titleKey: 'cncNewUsed',
    headingKey: 'cncNewUsed',
    descKey: 'cncNewUsed',
    productKey: 'cncNewUsed',
    features: [],
    highlights: [
      { icon: '💰', title: 'Cost Effective', desc: 'Quality used machines at competitive prices' },
      { icon: '✅', title: 'Inspected', desc: 'All used machines thoroughly checked' },
      { icon: '🚛', title: 'Transport Support', desc: 'Help with logistics across GCC' },
    ],
  },
  'fiber-laser': {
    titleKey: 'fiberLaser',
    headingKey: 'fiberLaser',
    descKey: 'fiberLaser',
    productKey: 'fiberLaser',
    features: [],
    highlights: [
      { icon: '⚡', title: '5x Faster', desc: 'Significant workflow improvement' },
      { icon: '🔬', title: 'Precision Welding', desc: 'Clean, accurate results' },
      { icon: '📱', title: 'Portable Design', desc: 'Suitable for mobile and outdoor use' },
    ],
  },
  'holographic-fan-display': {
    titleKey: 'holographicFan',
    headingKey: 'holographicFan',
    descKey: 'holographicFan',
    productKey: 'holographicFan',
    features: [],
    highlights: [
      { icon: '🌀', title: '3D Visual Effects', desc: 'Attention-grabbing holographic display' },
      { icon: '🏪', title: 'Business Ready', desc: 'Perfect for retail and exhibitions' },
      { icon: '💡', title: 'Easy Setup', desc: 'Quick installation and content management' },
    ],
  },
};
