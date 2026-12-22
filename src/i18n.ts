import { Category, FilterCategory, Language, Product } from './types';

export interface LocalizedProductContent {
  name: string;
  subcategory: string;
  tag?: string;
  description: string;
  materials: string[];
  fitNote: string;
  colorways: Record<string, string>;
}

export const CATEGORY_LABELS: Record<Language, Record<FilterCategory, string>> = {
  en: {
    All: 'All',
    Shoes: 'Shoes',
    Hoodies: 'Hoodies',
    Accessories: 'Accessories',
    Saved: 'Saved',
  },
  ar: {
    All: 'الكل',
    Shoes: 'أحذية',
    Hoodies: 'هوديز',
    Accessories: 'إكسسوارات',
    Saved: 'المحفوظة',
  },
};

export const PRODUCT_AR_CONTENT: Record<string, LocalizedProductContent> = {
  'obsidian-01': {
    name: 'أوبسيديان 01 لو',
    subcategory: 'أحذية',
    tag: 'إصدار محدود',
    description:
      'مصنوع من جلد العجل الإيطالي المطفي وألواح شبكية بالستية مقاومة للاحتكاك مع نعل منحوت مزدوج الكثافة. يتميز بعروة كعب قرمزية أنيقة لتباين هادئ.',
    materials: [
      'وجه من جلد العجل الإيطالي الكامل',
      'ألواح شبكية كوردورا بالستية',
      'نعل مطاطي منحوت مزدوج الكثافة',
      'بطانة قدم من الجلد المدبوغ نباتياً',
    ],
    fitNote: 'المقاس مطابق للواقع. اختر مقاساً أكبر لمساحة أوسع عند الأصابع.',
    colorways: {
      'Obsidian / Crimson': 'أسود أوبسيديان / قرمزي',
      'Graphite / Ash': 'جرافيتي / رمادي فاتح',
    },
  },
  'strata-runner': {
    name: 'ستراتا رانر التقني',
    subcategory: 'أحذية',
    tag: 'إصدار جديد',
    description:
      'حذاء جري معماري منخفض يجمع بين الشبك التقني الأبيض العظمي وطبقات الشامواه الفحمي مع حلقة رباط قرمزية مؤكسدة. مصمم للارتداء اليومي مع تبطين مريح للكعب.',
    materials: [
      'طبقات شامواه إيطالي فحمي مصقول',
      'شبك هيكلي عظمي جيد التهوية',
      'نعل أوسط EVA مضغوط',
      'نعل خارجي مطاطي عالي الثبات',
    ],
    fitNote: 'المقاس مطابق مع تثبيت رياضي مريح لوسط القدم.',
    colorways: {
      'Bone / Charcoal': 'عظمي / فحمي',
      'Obsidian / Slate': 'أسود أوبسيديان / أردوازي',
    },
  },
  'heavyweight-terry-hoodie': {
    name: 'هودي تيري ثقيل الوزن',
    subcategory: 'ملابس',
    tag: 'متوفر مجدداً',
    description:
      'قصة واسعة معمارية من قطن فرينش تيري المخصص بوزن 480 جم/م². مغسول ليمنح ملمساً فحمياً هادئاً مع قبعة مزدوجة الطبقات تحافظ على شكلها المشدود.',
    materials: [
      'قطن ياباني عضوي 100% (480 جم/م²)',
      'قبعة مزدوجة الطبقات متماسكة',
      'أطراف وحلقات معدنية بلون الرصاص المطفي',
      'درزات مسطحة مزدوجة معززة',
    ],
    fitNote: 'قصة واسعة مربعة. اختر مقاساً أصغر لإطلالة أقرب للجسم.',
    colorways: {
      'Washed Charcoal': 'فحمي مغسول',
      'Jet Black': 'أسود داكن',
    },
  },
  'boxy-zip-hoodie': {
    name: 'هودي بسحاب ثنائي الاتجاه',
    subcategory: 'ملابس',
    tag: 'إصدار جديد',
    description:
      'قصة مربعة مخصّرة عند الخصر مع أكتاف منسدلة وأساور مضلعة عريضة. مزود بسحاب Excella معدني أسود مطفي ثنائي الاتجاه لتنسيق مثالي مع المعاطف والجاكيتات.',
    materials: [
      'فليس قطني ممشط ثقيل (460 جم/م²)',
      'سحاب معدني أسود مطفي ثنائي الاتجاه',
      'جيوب جانبية مخفية في الدرزات',
      'معالجة إنزيمية ضد الانكماش',
    ],
    fitNote: 'قصة مربعة قصيرة قليلاً. خذ مقاسك المعتاد.',
    colorways: {
      'Raw Bone': 'عظمي طبيعي',
      Slate: 'أردوازي',
    },
  },
  'ballistic-sling-bag': {
    name: 'حقيبة كروس بالستية',
    subcategory: 'حمل وتنقل',
    description:
      'حقيبة يومية منظمة مصنوعة من نايلون بالستي 1680D طارد للماء. تتميز بإبزيم مغناطيسي سريع الفتح بلون رمادي معدني وسحابات YKK AquaGuard محكمة ضد الطقس.',
    materials: [
      'نايلون بالستي 1680D طارد للماء',
      'إبزيم مغناطيسي معدني مؤكسد',
      'سحابات YKK AquaGuard مانعة للماء',
      'حزام قابل للتعديل بدرجة أحزمة الأمان',
    ],
    fitNote: 'السعة 4.5 لتر · الأبعاد 24 × 16 × 8 سم.',
    colorways: {
      'Obsidian Matte': 'أسود أوبسيديان مطفي',
    },
  },
  'structured-wool-cap': {
    name: 'كاب صوف بستة ألواح',
    subcategory: 'قبعات',
    description:
      'تصميم أنيق بستة ألواح مفصل من تويل الصوف البكر المصقول مع فتحات تهوية مطرزة بنفس اللون وعصابة داخلية من القطن. يكتمل بحزام خلفي بسيط ومشبك أسود مطفي.',
    materials: [
      'صوف إيطالي تويل مصقول 100%',
      'ألواح أمامية مقواة للحفاظ على الشكل',
      'شريط داخلي قطني جيد التهوية',
      'معدل مقاس خلفي من الفولاذ الأسود المطفي',
    ],
    fitNote: 'حزام خلفي قابل للتعديل يناسب محيط 55–61 سم.',
    colorways: {
      'Obsidian Wool': 'صوف أسود أوبسيديان',
      'Charcoal Melange': 'فحمي ميلانج',
    },
  },
};

export function getLocalizedProduct(product: Product, lang: Language) {
  if (lang === 'en') {
    return {
      name: product.name,
      categoryLabel: product.category,
      subcategory: product.subcategory,
      tag: product.tag,
      description: product.description,
      materials: product.materials,
      fitNote: product.fitNote,
      getColorwayLabel: (name: string) => name,
      getSizeLabel: (size: string) => size,
    };
  }
  const ar = PRODUCT_AR_CONTENT[product.id];
  return {
    name: ar?.name ?? product.name,
    categoryLabel: CATEGORY_LABELS.ar[product.category as Category] ?? product.category,
    subcategory: ar?.subcategory ?? product.subcategory,
    tag: ar?.tag ?? product.tag,
    description: ar?.description ?? product.description,
    materials: ar?.materials ?? product.materials,
    fitNote: ar?.fitNote ?? product.fitNote,
    getColorwayLabel: (name: string) => ar?.colorways[name] ?? name,
    getSizeLabel: (size: string) => (size === 'One Size' ? 'مقاس واحد' : size),
  };
}

export const UI_TEXT = {
  en: {
    brand: 'VORTEX',
    pageTitle: 'VORTEX — Luxury Streetwear & Footwear',
    nav: {
      shop: 'Shop',
      shoes: 'Shoes',
      hoodies: 'Hoodies',
      accessories: 'Accessories',
      bag: 'Bag',
      switchLabel: 'العربية',
      switchAria: 'Switch language to Arabic',
    },
    hero: {
      kicker: 'Featured Release',
      season: 'Winter Collection',
      title: 'Engineered for the concrete.',
      subtitle:
        'Architectural silhouettes built from Italian calf leather, ballistic nylon, and heavyweight Japanese fleece. Small-batch drops shipped worldwide.',
      shopFeatured: 'Shop',
      explore: 'Explore Collection',
      inStock: 'In Stock',
      materialCaption: 'Obsidian / Crimson · Full-grain calf leather',
      quickView: 'Quick View',
    },
    catalog: {
      kicker: 'Archive & Current Drop',
      title: 'The Collection',
      subtitle:
        'Six essential silhouettes spanning architectural footwear, heavyweight fleece, and weather-sealed carry.',
      sort: 'Sort',
      sortFeatured: 'Featured',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      searchPlaceholder: 'Search by name or SKU...',
      clearSearch: 'Clear search',
      emptySearchTitle: 'No matching pieces found',
      emptySearchBody: 'Try another keyword or reset your filters to view the full collection.',
      emptySavedTitle: 'No saved pieces yet',
      emptySavedBody: 'Tap the heart on any piece to keep a curated shortlist here.',
      resetFilters: 'Reset filters',
      saveItem: 'Save item',
      unsaveItem: 'Remove from saved',
      savedToast: (name: string) => `Saved ${name}`,
      removedSavedToast: (name: string) => `Removed ${name} from saved`,
      quickView: 'Quick View',
      quickAdd: 'Quick Add',
      colorway: 'colorway',
      colorways: 'colorways',
      addedToast: (name: string, size: string) => `Added ${name} (${size}) to bag`,
      viewBag: 'View Bag',
    },
    craft: {
      kicker: 'Design Philosophy',
      title: 'Built to outlast seasons.',
      subtitle:
        'No loud branding, no seasonal markdown cycles. Every piece is proportioned for repeat wear across years of city transit.',
      pillars: [
        {
          index: '01.',
          title: 'Material Discipline',
          detail:
            'Italian full-grain calf leather, 1680D ballistic Cordura nylon, and custom-milled 480 GSM Japanese loop-back French terry selected strictly for longevity and drape.',
        },
        {
          index: '02.',
          title: 'Small-Batch Construction',
          detail:
            'Each release is produced in numbered runs across specialist ateliers in northern Portugal and Osaka with flatlock reinforcement and hand-finished edges.',
        },
        {
          index: '03.',
          title: 'Direct Global Dispatch',
          detail:
            'Complimentary express shipping on orders over $350 with tracked customs clearance and 30-day unworn returns on every pair and garment.',
        },
      ],
    },
    quickView: {
      close: 'Close quick view',
      colorway: 'Colorway',
      selectSize: 'Select Size',
      inStock: 'In Stock',
      construction: 'Construction Details',
      addToBag: 'Add to Bag',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      sizeGuide: 'Size Guide',
      hideSizeGuide: 'Hide Guide',
      saveItem: 'Save',
      savedItem: 'Saved',
      shoeSizeHeaders: ['US', 'EU', 'CM'],
      hoodieSizeHeaders: ['Size', 'Chest (cm)', 'Length (cm)'],
      accessoryGuideNote: 'One-size structured fit with full adjustment range.',
    },
    cart: {
      bagTitle: 'Your Bag',
      checkoutTitle: 'Checkout',
      confirmedTitle: 'Order Confirmed',
      close: 'Close shopping bag',
      back: 'Back to bag',
      freeShippingMore: (amt: string) => `Add ${amt} more for complimentary express shipping.`,
      freeShippingUnlocked: 'You qualify for complimentary express shipping.',
      emptyTitle: 'Your bag is empty',
      emptyBody: 'Explore the collection to add sneakers, heavyweight fleece, or accessories.',
      continueShopping: 'Continue Shopping',
      remove: 'Remove',
      promoLabel: 'Promo Code',
      promoPlaceholder: 'Try VORTEX10 or FIRST15',
      promoApply: 'Apply',
      promoRemove: 'Remove code',
      promoInvalid: 'Invalid code. Try VORTEX10 or FIRST15.',
      promoApplied: (code: string, pct: number) => `${code} applied (${pct}% off)`,
      discount: 'Discount',
      subtotal: 'Subtotal',
      shipping: 'Express Shipping',
      free: 'Free',
      total: 'Total',
      proceedToCheckout: 'Proceed to Checkout',
      checkoutNote: 'Enter your dispatch details to confirm your order. Demo checkout — no real payment is charged.',
      validationError: 'Please complete all required shipping fields.',
      fullName: 'Full Name',
      email: 'Email Address',
      address: 'Shipping Address',
      city: 'City',
      postalCode: 'Postal Code',
      orderTotal: 'Order Total',
      item: 'item',
      items: 'items',
      placeOrder: 'Place Order',
      orderLabel: 'Order',
      preparingShipment: 'Preparing Shipment',
      thankYou: (name: string, email: string) =>
        `Thank you, ${name}. Your confirmation summary has been recorded for ${email}.`,
      dispatchAddress: 'Dispatch Address',
      totalPaid: 'Total Paid',
      placeholders: {
        name: 'Jordan Mercer',
        email: 'jordan@example.com',
        address: '420 Mercer Street, Apt 4B',
        city: 'New York',
        postal: '10012',
      },
    },
    footer: {
      tagline:
        'Architectural streetwear and footwear studio. Independent releases from Milan, Lisbon, and Tokyo workshops.',
      collectionTitle: 'Collection',
      allReleases: 'All Releases',
      earlyAccessTitle: 'Early Access',
      earlyAccessBody: 'Receive private links ahead of upcoming footwear and fleece drops.',
      emailPlaceholder: 'Enter your email',
      subscribedMessage: "You're on the list for next release.",
      copyright: (year: number) => `© ${year} VORTEX Studio. All rights reserved.`,
      madeBy: 'Made by Mohamed Tamer · صنع بواسطه محمد تامر',
      shippingNote: (threshold: string) => `Free express shipping over ${threshold}`,
      returnsNote: '30-day returns',
      currencyLabel: 'Currency',
    },
  },
  ar: {
    brand: 'VORTEX',
    pageTitle: 'VORTEX — أزياء شارع فاخرة وأحذية',
    nav: {
      shop: 'المتجر',
      shoes: 'أحذية',
      hoodies: 'هوديز',
      accessories: 'إكسسوارات',
      bag: 'الحقيبة',
      switchLabel: 'EN',
      switchAria: 'تغيير اللغة إلى الإنجليزية',
    },
    hero: {
      kicker: 'الإصدار المميز',
      season: 'مجموعة الشتاء',
      title: 'مصمم لقسوة المدينة.',
      subtitle:
        'قصّات معمارية مصنوعة من جلد العجل الإيطالي والنايلون البالستي والفليس الياباني الثقيل. إصدارات محدودة تشحن إلى جميع أنحاء العالم.',
      shopFeatured: 'تسوّق',
      explore: 'استكشف المجموعة',
      inStock: 'متوفر',
      materialCaption: 'أوبسيديان / قرمزي · جلد عجل كامل',
      quickView: 'معاينة سريعة',
    },
    catalog: {
      kicker: 'الأرشيف والإصدار الحالي',
      title: 'المجموعة',
      subtitle:
        'ست قطع أساسية تجمع بين الأحذية المعمارية والفليس الثقيل وإكسسوارات الحمل المقاومة للطقس.',
      sort: 'ترتيب',
      sortFeatured: 'المميز',
      sortPriceAsc: 'السعر: من الأقل للأعلى',
      sortPriceDesc: 'السعر: من الأعلى للأقل',
      searchPlaceholder: 'ابحث بالاسم أو الرمز...',
      clearSearch: 'مسح البحث',
      emptySearchTitle: 'لم يتم العثور على قطع مطابقة',
      emptySearchBody: 'جرّب كلمة أخرى أو أعد ضبط الفلاتر لعرض المجموعة كاملة.',
      emptySavedTitle: 'لا توجد قطع محفوظة بعد',
      emptySavedBody: 'اضغط على أيقونة القلب لحفظ قطعك المفضلة هنا.',
      resetFilters: 'إعادة ضبط الفلاتر',
      saveItem: 'حفظ القطعة',
      unsaveItem: 'إزالة من المحفوظة',
      savedToast: (name: string) => `تم حفظ ${name}`,
      removedSavedToast: (name: string) => `تمت إزالة ${name} من المحفوظة`,
      quickView: 'معاينة سريعة',
      quickAdd: 'إضافة سريعة',
      colorway: 'لون',
      colorways: 'ألوان',
      addedToast: (name: string, size: string) => `تمت إضافة ${name} (${size}) إلى الحقيبة`,
      viewBag: 'عرض الحقيبة',
    },
    craft: {
      kicker: 'فلسفة التصميم',
      title: 'صُنع ليدوم طويلاً.',
      subtitle:
        'دون شعارات صاخبة أو مواسم تخفيضات متكررة. كل قطعة مصممة بنسب دقيقة لترافقك لسنوات.',
      pillars: [
        {
          index: '01.',
          title: 'انضباط الخامات',
          detail:
            'جلد عجل إيطالي كامل ونايلون كوردورا بالستي 1680D وقطن فرينش تيري ياباني بوزن 480 جم/م² مختارة بعناية للمتانة وجودة الانسدال.',
        },
        {
          index: '02.',
          title: 'تصنيع بكميات محدودة',
          detail:
            'يُنتج كل إصدار بأعداد مرقمة في مشاغل متخصصة بشمال البرتغال وأوساكا مع درزات معززة وتشطيب يدوي للحواف.',
        },
        {
          index: '03.',
          title: 'شحن عالمي مباشر',
          detail:
            'شحن سريع مجاني للطلبات فوق 350 دولاراً مع تتبع كامل وتخليص جمركي وإمكانية الاسترجاع خلال 30 يوماً.',
        },
      ],
    },
    quickView: {
      close: 'إغلاق المعاينة السريعة',
      colorway: 'اللون',
      selectSize: 'اختر المقاس',
      inStock: 'متوفر',
      construction: 'تفاصيل التصنيع',
      addToBag: 'أضف إلى الحقيبة',
      decreaseQty: 'إنقاص الكمية',
      increaseQty: 'زيادة الكمية',
      sizeGuide: 'دليل المقاسات',
      hideSizeGuide: 'إخفاء الدليل',
      saveItem: 'حفظ',
      savedItem: 'محفوظة',
      shoeSizeHeaders: ['US', 'EU', 'CM'],
      hoodieSizeHeaders: ['المقاس', 'الصدر (سم)', 'الطول (سم)'],
      accessoryGuideNote: 'مقاس واحد منظم وقابل للتعديل ليناسب مختلف المقاسات.',
    },
    cart: {
      bagTitle: 'حقيبة التسوق',
      checkoutTitle: 'إتمام الطلب',
      confirmedTitle: 'تم تأكيد الطلب',
      close: 'إغلاق حقيبة التسوق',
      back: 'العودة إلى الحقيبة',
      freeShippingMore: (amt: string) => `أضف ${amt} إضافية للحصول على شحن سريع مجاني.`,
      freeShippingUnlocked: 'طلبك مؤهل للشحن السريع المجاني.',
      emptyTitle: 'حقيبتك فارغة',
      emptyBody: 'استكشف المجموعة لإضافة الأحذية أو الهوديز الثقيلة أو الإكسسوارات.',
      continueShopping: 'متابعة التسوق',
      remove: 'حذف',
      promoLabel: 'كود الخصم',
      promoPlaceholder: 'جرّب VORTEX10 أو FIRST15',
      promoApply: 'تطبيق',
      promoRemove: 'إزالة الكود',
      promoInvalid: 'كود غير صحيح. جرّب VORTEX10 أو FIRST15.',
      promoApplied: (code: string, pct: number) => `تم تطبيق ${code} (خصم ${pct}%)`,
      discount: 'الخصم',
      subtotal: 'المجموع الفرعي',
      shipping: 'الشحن السريع',
      free: 'مجاني',
      total: 'الإجمالي',
      proceedToCheckout: 'المتابعة لإتمام الطلب',
      checkoutNote: 'أدخل بيانات الشحن لتأكيد طلبك. عملية دفع تجريبية — لن يتم خصم أي مبلغ حقيقي.',
      validationError: 'يرجى إكمال جميع حقول الشحن المطلوبة.',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      address: 'عنوان الشحن',
      city: 'المدينة',
      postalCode: 'الرمز البريدي',
      orderTotal: 'إجمالي الطلب',
      item: 'قطعة',
      items: 'قطع',
      placeOrder: 'تأكيد الطلب',
      orderLabel: 'طلب',
      preparingShipment: 'جارٍ تجهيز الشحنة',
      thankYou: (name: string, email: string) =>
        `شكراً لك، ${name}. تم تسجيل ملخص تأكيد طلبك للبريد ${email}.`,
      dispatchAddress: 'عنوان التوصيل',
      totalPaid: 'الإجمالي المدفوع',
      placeholders: {
        name: 'محمد تامر',
        email: 'name@example.com',
        address: 'شارع التحرير، الدور الرابع',
        city: 'القاهرة',
        postal: '11511',
      },
    },
    footer: {
      tagline:
        'استوديو أزياء شارع فاخرة وأحذية معمارية. إصدارات مستقلة من ورش ميلانو ولشبونة وطوكيو.',
      collectionTitle: 'المجموعة',
      allReleases: 'جميع الإصدارات',
      earlyAccessTitle: 'الوصول المبكر',
      earlyAccessBody: 'احصل على روابط خاصة قبل إطلاق الأحذية والهوديز القادمة.',
      emailPlaceholder: 'أدخل بريدك الإلكتروني',
      subscribedMessage: 'تم تسجيلك للإصدار القادم بنجاح.',
      copyright: (year: number) => `© ${year} VORTEX Studio. جميع الحقوق محفوظة.`,
      madeBy: 'صنع بواسطه محمد تامر',
      shippingNote: (threshold: string) => `شحن سريع مجاني فوق ${threshold}`,
      returnsNote: 'استرجاع خلال 30 يوماً',
      currencyLabel: 'العملة',
    },
  },
} as const;
