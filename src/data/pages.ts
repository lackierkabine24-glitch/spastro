export const staticPages = ['about-us', 'contact', 'offers', 'videos'];

export interface ProductPageData {
  productKey: string;
  emoji: string;
  relatedLinks: { label: string; productKey: string; slug: string }[];
  specs: { label: string; value: string }[];
}

export const productPages: Record<string, ProductPageData> = {
  'powdercoat-equipment': { productKey: 'powderCoatingMachine', emoji: '🎨', relatedLinks: [{ label: 'automatedLine', productKey: 'automatedLine', slug: 'automated' }, { label: 'powderBooth', productKey: 'powderBooth', slug: 'powder-coating-booth' }, { label: 'powderOven', productKey: 'powderOven', slug: 'powder-coating-oven' }, { label: 'enamelLine', productKey: 'enamelLine', slug: 'enamel-powdercoat' }, { label: 'mdfPowderLine', productKey: 'mdfPowderLine', slug: 'mdf-powder-coating-line' }, { label: 'aluminiumProfiles', productKey: 'aluminiumProfiles', slug: 'powdercoat-aluminium-profiles' }, { label: 'powderCoatingGuide', productKey: 'powderCoatingGuide', slug: 'get-started-powder-coating' }], specs: [{ label: 'Type', value: 'Turnkey powder coating system' }, { label: 'Components', value: 'Spray guns, booth, curing oven' }] },
  'automated': { productKey: 'automatedLine', emoji: '🤖', relatedLinks: [], specs: [{ label: 'Type', value: 'Automatic powder coating line' }, { label: 'Features', value: 'Turnkey design, build, install, train' }] },
  'powder-coating-booth': { productKey: 'powderBooth', emoji: '🏪', relatedLinks: [], specs: [{ label: 'Type', value: 'Powder coating booths & recovery systems' }, { label: 'Efficiency', value: 'Up to 98% powder recovery' }] },
  'powder-coating-oven': { productKey: 'powderOven', emoji: '🔥', relatedLinks: [], specs: [{ label: 'Type', value: 'Powder coating curing ovens' }, { label: 'Types', value: 'Convection, infrared, combination' }] },
  'enamel-powdercoat': { productKey: 'enamelLine', emoji: '🔥', relatedLinks: [], specs: [{ label: 'Type', value: 'Enamel powder coating line' }, { label: 'Temperature', value: 'High-temperature furnace' }] },
  'mdf-powder-coating-line': { productKey: 'mdfPowderLine', emoji: '🪑', relatedLinks: [], specs: [{ label: 'Type', value: 'MDF powder coating line' }, { label: 'Process', value: '20-minute cycle, VOC-free' }] },
  'powdercoat-aluminium-profiles': { productKey: 'aluminiumProfiles', emoji: '🏗️', relatedLinks: [], specs: [{ label: 'Type', value: 'Automated aluminium profile coating line' }, { label: 'Capacity', value: 'High-volume production' }] },
  'get-started-powder-coating': { productKey: 'powderCoatingGuide', emoji: '📘', relatedLinks: [], specs: [{ label: 'Type', value: 'Powder coating equipment guide' }, { label: 'Content', value: 'Complete buying guide & cost estimator' }] },
  'powder-coating-machine': { productKey: 'powderCoatingMachine', emoji: '🎨', relatedLinks: [], specs: [{ label: 'Type', value: 'Powder coating machine' }, { label: 'Components', value: 'Spray guns, booth, curing oven' }] },
  'cnc-machine-supplier': { productKey: 'cncNewUsed', emoji: '⚙️', relatedLinks: [{ label: 'fiberLaser', productKey: 'fiberLaser', slug: 'fiber-laser' }, { label: 'cncMilling', productKey: 'cncMilling', slug: 'cnc-milling-machines' }, { label: 'latheMachine', productKey: 'latheMachine', slug: 'lathe-machine-supplier' }], specs: [{ label: 'Type', value: 'New & used CNC machines' }, { label: 'Region', value: 'GCC' }] },
  'used-machines': { productKey: 'cncNewUsed', emoji: '🔄', relatedLinks: [], specs: [{ label: 'Type', value: 'Used CNC machines' }, { label: 'Condition', value: 'Thoroughly inspected' }] },
  'fiber-laser': { productKey: 'fiberLaser', emoji: '🔬', relatedLinks: [], specs: [{ label: 'Type', value: 'Portable fiber laser welding' }, { label: 'Speed', value: 'Up to 5x faster' }] },
  'cnc-milling-machines': { productKey: 'cncMilling', emoji: '🔩', relatedLinks: [], specs: [{ label: 'Type', value: 'CNC milling machines' }, { label: 'Application', value: 'Precision machining, complex parts' }] },
  'lathe-machine-supplier': { productKey: 'latheMachine', emoji: '🔧', relatedLinks: [], specs: [{ label: 'Type', value: 'CNC lathe machines' }, { label: 'Application', value: 'Cylindrical parts, shafts, turning' }] },
  'aluminium-profile-machining-center-axis': { productKey: 'aluminiumProfileMachining', emoji: '🏭', relatedLinks: [], specs: [{ label: 'Type', value: '5-axis aluminium profile machining center' }, { label: 'Application', value: 'Windows, doors, profile processing' }] },
  'grinding-machines': { productKey: 'grindingMachine', emoji: '🪚', relatedLinks: [], specs: [{ label: 'Type', value: 'Grinding, drilling & metalworking' }, { label: 'Application', value: 'Finishing, drilling, presses' }] },
  'cnc-router': { productKey: 'cncRouter', emoji: '🪵', relatedLinks: [], specs: [{ label: 'Type', value: 'CNC router / woodworking' }, { label: 'Application', value: 'Woodworking, signage, panel cutting' }] },
  'edge-banding': { productKey: 'edgeBanding', emoji: '📐', relatedLinks: [], specs: [{ label: 'Type', value: 'Edge banding machines' }, { label: 'Application', value: 'Furniture, panel processing' }] },
  'holographic-fan-display': { productKey: 'holographicFan', emoji: '🌀', relatedLinks: [], specs: [{ label: 'Type', value: '3D hologram fan display' }, { label: 'Usage', value: 'Retail, exhibitions' }] },
  'polished-marble': { productKey: 'polishedMarble', emoji: '🪨', relatedLinks: [{ label: 'marbleHDPrint', productKey: 'marbleHDPrint', slug: 'marble-wall-panel' }], specs: [{ label: 'Type', value: 'Polished marble' }, { label: 'Colors', value: 'Multiple options' }] },
  'polished-marble2': { productKey: 'polishedMarble', emoji: '🪨', relatedLinks: [], specs: [{ label: 'Type', value: 'Polished marble' }, { label: 'Colors', value: 'Multiple options' }] },
  'marble-wall-panel': { productKey: 'marbleHDPrint', emoji: '🧱', relatedLinks: [], specs: [{ label: 'Type', value: 'Marble HD print tile' }, { label: 'Material', value: 'Ultra-lightweight' }] },
  'lime-stone': { productKey: 'limestone', emoji: '⛰️', relatedLinks: [], specs: [{ label: 'Type', value: 'Natural limestone' }, { label: 'Application', value: 'Gardens, pools' }] },
  'mini-tractor': { productKey: 'miniTractor', emoji: '🚜', relatedLinks: [], specs: [{ label: 'Brand', value: 'ANKEBOOT' }, { label: 'Type', value: 'Mini tractor' }] },
  'dubai-rak-flat-finder': { productKey: 'miniTractor', emoji: '🏠', relatedLinks: [], specs: [{ label: 'Service', value: 'Flat Finder' }, { label: 'Location', value: 'Dubai & RAK' }] },
  'manufacturer-price-offer': { productKey: 'cncNewUsed', emoji: '🏷️', relatedLinks: [], specs: [{ label: 'Type', value: 'Price offers' }, { label: 'Products', value: 'All categories' }] },
  'industrial-equipment-supplier': { productKey: 'powderCoatingMachine', emoji: '🏭', relatedLinks: [], specs: [{ label: 'Supplier', value: 'Industrial equipment' }, { label: 'Region', value: 'USA, UAE, GCC, EU' }] },
};
