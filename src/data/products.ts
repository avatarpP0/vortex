import { Product } from '../types';

export const FREE_SHIPPING_THRESHOLD = 350;
export const STANDARD_SHIPPING_FEE = 18;

export const PRODUCTS: Product[] = [
  {
    id: 'obsidian-01',
    sku: 'VX-FW-01',
    name: 'Obsidian 01 Low',
    category: 'Shoes',
    subcategory: 'Footwear',
    price: 380,
    tag: 'Limited Run',
    featured: true,
    image: '/src/assets/images/hero_obsidian_sneaker_1797700269478.jpg',
    imageAlt: 'VORTEX Obsidian 01 Low sneaker in matte black leather and ballistic mesh resting on dark basalt stone',
    description:
      'Constructed with full-grain matte calf leather, abrasion-resistant ballistic mesh panels, and a custom dual-density sculpted outsole. Finished with a signature crimson grosgrain heel pull for restrained contrast.',
    materials: [
      'Full-grain Italian calf leather upper',
      'Ballistic Cordura mesh quarters',
      'Dual-density sculpted rubber outsole',
      'Vegetable-tanned leather footbed',
    ],
    colorways: [
      { name: 'Obsidian / Crimson', hex: '#141417' },
      { name: 'Graphite / Ash', hex: '#3F3F46' },
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    fitNote: 'True to size. Take the next size up for a relaxed toe box.',
  },
  {
    id: 'strata-runner',
    sku: 'VX-FW-04',
    name: 'Strata Technical Runner',
    category: 'Shoes',
    subcategory: 'Footwear',
    price: 320,
    tag: 'New Release',
    image: '/src/assets/images/shoe_strata_runner_1797700267970.jpg',
    imageAlt: 'VORTEX Strata Technical Runner sneaker in bone white mesh and charcoal suede on dark slate',
    description:
      'A low-profile architectural runner blending breathable bone-white technical mesh with raw charcoal suede overlays and an anodized crimson upper eyelet. Engineered for daily urban wear with responsive heel cushioning.',
    materials: [
      'Brushed charcoal Italian suede overlays',
      'Open-cell structured bone mesh',
      'Compression-molded EVA midsole',
      'Lugged carbon-rubber traction outsole',
    ],
    colorways: [
      { name: 'Bone / Charcoal', hex: '#D6D3D1' },
      { name: 'Obsidian / Slate', hex: '#18181B' },
    ],
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    fitNote: 'True to size with an athletic midfoot lockdown.',
  },
  {
    id: 'heavyweight-terry-hoodie',
    sku: 'VX-AP-12',
    name: 'Heavyweight Terry Hoodie',
    category: 'Hoodies',
    subcategory: 'Apparel',
    price: 215,
    tag: 'Restocked',
    image: '/src/assets/images/hoodie_heavy_charcoal_1797700268008.jpg',
    imageAlt: 'VORTEX Heavyweight Terry Hoodie in washed charcoal black fleece with double-layer hood',
    description:
      'Cut in an architectural oversized block from custom-milled 480 GSM loop-back French terry. Garment-washed for a muted charcoal patina with a self-lined double-layer hood that holds structure without sagging.',
    materials: [
      '100% organic Japanese cotton (480 GSM)',
      'Double-layer structured hood',
      'Matte gunmetal aglets and eyelets',
      'Reinforced double-needle flatlock seams',
    ],
    colorways: [
      { name: 'Washed Charcoal', hex: '#27272A' },
      { name: 'Jet Black', hex: '#09090B' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fitNote: 'Boxy oversized silhouette. Size down for a closer drape.',
  },
  {
    id: 'boxy-zip-hoodie',
    sku: 'VX-AP-15',
    name: 'Boxy Two-Way Zip Hoodie',
    category: 'Hoodies',
    subcategory: 'Apparel',
    price: 240,
    tag: 'New Release',
    image: '/src/assets/images/hoodie_bone_zip_1797700268343.jpg',
    imageAlt: 'VORTEX Boxy Two-Way Zip Hoodie in warm bone fleece with matte black two-way metal zipper',
    description:
      'Cropped cleanly at the waist with dropped shoulders and wide ribbed cuffs. Equipped with a brushed matte black Excella two-way zipper for adaptable layering across tailored outerwear and technical shells.',
    materials: [
      'Heavyweight combed fleece (460 GSM)',
      'Matte black two-way metal zipper',
      'Concealed welt side seam pockets',
      'Pre-shrunk enzyme finish',
    ],
    colorways: [
      { name: 'Raw Bone', hex: '#E7E5E4' },
      { name: 'Slate', hex: '#3F3F46' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fitNote: 'Slightly cropped boxy fit. Take your usual size.',
  },
  {
    id: 'ballistic-sling-bag',
    sku: 'VX-AC-07',
    name: 'Ballistic Crossbody Sling',
    category: 'Accessories',
    subcategory: 'Carry',
    price: 165,
    image: '/src/assets/images/acc_crossbody_sling_1797700271245.jpg',
    imageAlt: 'VORTEX Ballistic Crossbody Sling bag in black technical nylon with gunmetal magnetic buckle',
    description:
      'A structured everyday carry built from water-repellent 1680D ballistic nylon. Anchored by a precision-milled gunmetal magnetic quick-release buckle and weather-sealed YKK AquaGuard side zippers.',
    materials: [
      '1680D water-repellent ballistic nylon',
      'Anodized gunmetal magnetic clasp',
      'YKK AquaGuard sealed zippers',
      'Adjustable seatbelt-grade webbing strap',
    ],
    colorways: [
      { name: 'Obsidian Matte', hex: '#141417' },
    ],
    sizes: ['One Size'],
    fitNote: 'Capacity 4.5 L · Dimensions 24 × 16 × 8 cm.',
  },
  {
    id: 'structured-wool-cap',
    sku: 'VX-AC-09',
    name: 'Structured Six-Panel Cap',
    category: 'Accessories',
    subcategory: 'Headwear',
    price: 85,
    image: '/src/assets/images/acc_structured_cap_1797700269742.jpg',
    imageAlt: 'VORTEX Structured Six-Panel Cap in deep obsidian wool twill on dark slate plinth',
    description:
      'Refined six-panel silhouette tailored in brushed virgin wool twill with subtle tonal stitched eyelets and an internal cotton sweatband. Finished with a low-profile rear strap and matte black slide clasp.',
    materials: [
      '100% brushed Italian wool twill',
      'Structured buckram front panels',
      'Breathable cotton twill sweatband',
      'Matte black stainless slide adjuster',
    ],
    colorways: [
      { name: 'Obsidian Wool', hex: '#18181B' },
      { name: 'Charcoal Melange', hex: '#3F3F46' },
    ],
    sizes: ['One Size'],
    fitNote: 'Adjustable rear strap fits 55–61 cm circumference.',
  },
];

export const HERO_PRODUCT_ID = 'obsidian-01';
