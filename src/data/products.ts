import type { ImageName } from './image-meta';

export type CategorySlug =
  | 'agricultural-commodities-and-flours'
  | 'spices-and-seasonings'
  | 'dehydrated-products'
  | 'indian-handicrafts'
  | 'handloom-sarees';

export type Category = {
  slug: CategorySlug;
  name: string;
  short: string;
  intro: string;
  image: ImageName;
  seoTitle: string;
  seoDescription: string;
};

export type Product = {
  slug: string;
  category: CategorySlug;
  name: string;
  alsoKnownAs?: string;
  summary: string;
  description: string[];
  formats: string[];
  applications: string[];
  /** Parameters agreed with the buyer before an order is confirmed. */
  confirmAtEnquiry: string[];
  note?: string;
  images: ImageName[];
  /** True when the photographs are of actual product samples rather than illustrative imagery. */
  samplePhotos?: boolean;
  seoTitle: string;
  seoDescription: string;
  /** Search terms shown on the product page and used as meta keywords. */
  keywords: string[];
};

export const CATEGORIES: Category[] = [
  {
    slug: 'agricultural-commodities-and-flours',
    name: 'Agricultural Commodities & Flours',
    short: 'Wheat and wheat flour',
    intro:
      'Indian wheat and wheat flour for milling, food processing and other commercial uses, offered subject to availability and the requirements of your destination market.',
    image: 'category-wheat-ears',
    seoTitle: 'Indian Wheat & Atta Supplier',
    seoDescription:
      'Enquire about Indian wheat and wheat flour (atta) from Lavaith Exports. Variety, grade, packing and quantities agreed with each buyer, subject to export policy.',
  },
  {
    slug: 'spices-and-seasonings',
    name: 'Spices & Seasonings',
    short: 'Turmeric and Indian spices',
    intro:
      'Turmeric and a selection of whole and ground Indian spices, with grade, form and quality parameters agreed for each destination market.',
    image: 'category-spice-assortment',
    seoTitle: 'Indian Spices & Turmeric Exporter',
    seoDescription:
      'Source turmeric, cumin, coriander, chilli, black pepper, cardamom and other Indian spices. Whole or ground, with specifications agreed per order.',
  },
  {
    slug: 'dehydrated-products',
    name: 'Dehydration Products',
    short: 'Dehydrated onion, garlic, moringa and amla',
    intro:
      'The best Indian dehydrated products: dehydrated onion and garlic powders, moringa leaf powder and amla powder in convenient ingredient formats for food processing and selected applications.',
    image: 'category-onion-powder',
    seoTitle: 'Best Indian Dehydrated Products Exporter',
    seoDescription:
      'Best Indian dehydrated products: dehydrated onion powder, garlic powder, moringa powder and amla powder. Grade, mesh size and packaging agreed per order.',
  },
  {
    slug: 'indian-handicrafts',
    name: 'Indian Handicrafts',
    short: 'Decorative crafts and wooden toys',
    intro:
      'Decorative pieces, brassware, wooden articles, traditional wooden toys and other craft products that reflect the skills and design traditions of communities across India.',
    image: 'category-wood-carving',
    seoTitle: 'Indian Handicrafts & Wooden Toys',
    seoDescription:
      'Indian handicrafts and traditional wooden toys for importers: brassware, wooden articles and decor. Photos, sizes and quantities on request.',
  },
  {
    slug: 'handloom-sarees',
    name: 'Handloom Sarees',
    short: 'Handwoven cotton, silk and blends',
    intro:
      'Handwoven sarees that celebrate the artistry of skilled weavers, in cotton, silk and blended fabrics across traditional and contemporary designs.',
    image: 'category-handloom-weaving',
    seoTitle: 'Indian Handloom Sarees Wholesale',
    seoDescription:
      'Indian handloom sarees in cotton, silk and blended fabrics. Fabric composition, weaving details, colours and order quantities shared for selected designs.',
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: 'dehydrated-onion-powder',
    category: 'dehydrated-products',
    name: 'Dehydrated Onion Powder',
    summary: 'The familiar savoury character of onion in a convenient, easy-to-handle powder.',
    description: [
      'Dehydrated onion powder offers the familiar savoury character of onion in a convenient, easy-to-handle format. It can be suitable for seasoning blends, snack foods, sauces, soups and other food-processing applications, depending on the buyer’s specifications.',
      'White and pink (red) onion varieties can be discussed, as powder or flakes subject to availability. Product grade, mesh size, moisture parameters, packaging and available documentation can be discussed during enquiry.',
    ],
    formats: ['White onion powder', 'Pink onion powder', 'Flakes, subject to availability'],
    applications: ['Seasoning blends', 'Snack foods', 'Sauces and soups', 'Food processing'],
    confirmAtEnquiry: ['Product grade', 'Mesh size', 'Moisture parameters', 'Packaging', 'Available documentation'],
    images: ['product-onion-powder'],
    keywords: ['best Indian dehydrated products', 'dehydrated onion powder', 'onion powder exporter India', 'white onion powder', 'pink onion powder', 'dehydrated onion flakes', 'bulk onion powder supplier'],
    seoTitle: 'Dehydrated Onion Powder Exporter India',
    seoDescription:
      'Dehydrated white and pink onion powder and flakes for seasoning blends, snacks, sauces and soups. Grade, mesh size, moisture and packaging agreed per order.',
  },
  {
    slug: 'dehydrated-garlic-powder',
    category: 'dehydrated-products',
    name: 'Dehydrated Garlic Powder',
    summary: 'The distinctive aroma and flavour of garlic in a convenient ingredient format.',
    description: [
      'Dehydrated garlic powder provides the distinctive aroma and flavour of garlic in a convenient ingredient format. Potential applications include spice blends, seasonings, sauces, snacks and prepared foods.',
      'Available formats and technical specifications are confirmed for each order.',
    ],
    formats: ['Garlic powder', 'Garlic flakes, subject to availability'],
    applications: ['Spice blends', 'Seasonings', 'Sauces', 'Snacks', 'Prepared foods'],
    confirmAtEnquiry: ['Available formats', 'Technical specifications', 'Packaging', 'Documentation'],
    images: ['product-garlic-powder-scoop', 'product-garlic-slices'],
    keywords: ['best Indian dehydrated products', 'dehydrated garlic powder', 'garlic powder exporter India', 'dehydrated garlic flakes', 'Indian garlic powder', 'bulk garlic powder supplier'],
    seoTitle: 'Dehydrated Garlic Powder Exporter India',
    seoDescription:
      'Dehydrated garlic powder and flakes for spice blends, seasonings, sauces, snacks and prepared foods. Formats and technical specifications confirmed per order.',
  },
  {
    slug: 'wheat',
    category: 'agricultural-commodities-and-flours',
    name: 'Wheat',
    summary: 'Indian wheat for milling, food processing and other suitable commercial applications.',
    description: [
      'Lavaith Exports can offer Indian wheat for milling, food processing and other suitable commercial applications, subject to availability and destination-market requirements.',
      'Variety, crop year, grade, quality parameters, packing and shipment quantity can be specified at enquiry stage.',
    ],
    formats: ['Whole grain'],
    applications: ['Milling', 'Food processing', 'Other commercial applications'],
    confirmAtEnquiry: ['Variety', 'Crop year', 'Grade', 'Quality parameters', 'Packing', 'Shipment quantity'],
    note: 'Shipments are subject to India’s prevailing export policy for wheat, which we confirm with you at the time of enquiry.',
    images: ['product-wheat-flour-scoops'],
    keywords: ['Indian wheat exporter', 'wheat for milling', 'bulk wheat supplier India', 'Madhya Pradesh wheat'],
    seoTitle: 'Indian Wheat Supplier for Milling',
    seoDescription:
      'Enquire about Indian wheat for milling and food processing. Variety, crop year, grade, packing and shipment quantity agreed per order, subject to export policy.',
  },
  {
    slug: 'wheat-flour-atta',
    category: 'agricultural-commodities-and-flours',
    name: 'Wheat Flour',
    alsoKnownAs: 'Atta',
    summary: 'A versatile staple flour for a wide range of food applications.',
    description: [
      'Wheat flour is a versatile staple used in a wide range of food applications, from everyday flatbreads such as chapati and roti to other prepared foods.',
      'Flour type, milling requirements, intended use, packaging format and shelf-life details are agreed with the buyer before order confirmation. Availability may depend on the required specification and destination regulations.',
    ],
    formats: ['Whole wheat flour (atta)', 'Other flour types on agreed specification'],
    applications: ['Chapati and roti', 'Food service', 'Retail packs', 'Food processing'],
    confirmAtEnquiry: ['Flour type', 'Milling requirements', 'Intended use', 'Packaging format', 'Shelf-life details'],
    note: 'Shipments are subject to India’s prevailing export policy for wheat products, which we confirm with you at the time of enquiry.',
    images: ['product-flour-sack'],
    keywords: ['wheat flour atta exporter', 'whole wheat atta bulk', 'chapati flour supplier India', 'Indian atta exporter'],
    seoTitle: 'Wheat Flour (Atta) Supplier India',
    seoDescription:
      'Indian wheat flour (atta) for food service, retail and processing. Flour type, milling, packaging and shelf life agreed before order confirmation.',
  },
  {
    slug: 'turmeric',
    category: 'spices-and-seasonings',
    name: 'Turmeric',
    alsoKnownAs: 'Haldi',
    summary: 'Valued for its golden colour, earthy aroma and place in cuisines worldwide.',
    description: [
      'Turmeric is valued for its golden colour, earthy aroma and role in Indian and international cuisines.',
      'Depending on availability and buyer requirements, enquiries may be made for whole turmeric fingers or turmeric powder. Grade, curcumin specification, testing, packaging and other parameters can be confirmed for each product lot.',
    ],
    formats: ['Whole turmeric fingers', 'Turmeric powder'],
    applications: ['Spice blends and curry powders', 'Food manufacturing', 'Retail and food service'],
    confirmAtEnquiry: ['Grade', 'Curcumin specification', 'Testing', 'Packaging', 'Lot parameters'],
    images: ['product-turmeric-mortar'],
    keywords: ['turmeric exporter India', 'turmeric fingers', 'bulk turmeric powder', 'haldi exporter', 'Indian turmeric supplier'],
    seoTitle: 'Turmeric Fingers & Powder Exporter',
    seoDescription:
      'Whole turmeric fingers and turmeric powder from India. Grade, curcumin specification, testing and packaging confirmed for each product lot.',
  },
  {
    slug: 'indian-spices',
    category: 'spices-and-seasonings',
    name: 'Indian Spices',
    summary: 'Selected whole and ground spices with distinctive regional flavour profiles.',
    description: [
      'India is known for its diverse range of spices and distinctive regional flavour profiles. Lavaith Exports aims to offer selected whole and ground spices, potentially including cumin, coriander, chilli, black pepper, cardamom and other varieties according to availability.',
      'Share the required spice, grade, form, quality parameters and destination market for a tailored quotation.',
    ],
    formats: ['Whole spices', 'Ground spices'],
    applications: ['Cumin', 'Coriander', 'Chilli', 'Black pepper', 'Cardamom', 'Other varieties on request'],
    confirmAtEnquiry: ['Spice and variety', 'Grade', 'Form', 'Quality parameters', 'Destination market'],
    images: ['product-spice-market', 'product-spices-on-board'],
    keywords: ['Indian spices exporter', 'cumin coriander chilli exporter', 'whole spices wholesale India', 'ground spices supplier', 'black pepper cardamom exporter'],
    seoTitle: 'Indian Spices Exporter: Cumin & Chilli',
    seoDescription:
      'Whole and ground Indian spices including cumin, coriander, chilli, black pepper and cardamom. Tailored quotations by spice, grade, form and destination.',
  },
  {
    slug: 'moringa-powder',
    category: 'dehydrated-products',
    name: 'Moringa Powder',
    alsoKnownAs: 'Moringa leaf powder',
    summary: 'An ingredient for selected food, beverage and plant-based applications.',
    description: [
      'Moringa leaf powder is used as an ingredient in selected food, beverage and plant-based product applications.',
      'Buyers can enquire about available grade, processing details, product specifications, packaging and relevant quality documentation. Product suitability and permitted claims should be assessed according to the regulations of the destination market.',
    ],
    formats: ['Leaf powder'],
    applications: ['Food applications', 'Beverages', 'Plant-based products'],
    confirmAtEnquiry: ['Grade', 'Processing details', 'Product specifications', 'Packaging', 'Quality documentation'],
    note: 'Product suitability and any permitted claims depend on the regulations of your destination market.',
    images: ['product-moringa-powder'],
    keywords: ['best Indian dehydrated products', 'moringa leaf powder', 'moringa powder exporter India', 'moringa oleifera powder', 'bulk moringa powder supplier'],
    seoTitle: 'Moringa Leaf Powder Supplier India',
    seoDescription:
      'Moringa leaf powder for selected food, beverage and plant-based applications. Grade, processing details, specifications and documentation on enquiry.',
  },
  {
    slug: 'amla-powder',
    category: 'dehydrated-products',
    name: 'Amla Powder',
    alsoKnownAs: 'Indian gooseberry powder',
    summary: 'From the Indian gooseberry, with a long history in food and traditional preparations.',
    description: [
      'Amla, also known as Indian gooseberry, has a long history of use in Indian food and traditional personal-care preparations.',
      'Amla powder may be suitable for selected food, herbal or personal-care applications, subject to the buyer’s intended use and applicable regulations. Specifications, packaging and documentation can be discussed at enquiry stage.',
    ],
    formats: ['Powder'],
    applications: ['Food applications', 'Herbal preparations', 'Personal-care preparations'],
    confirmAtEnquiry: ['Intended use', 'Specifications', 'Packaging', 'Documentation'],
    note: 'Suitability depends on your intended use and the regulations that apply in your market.',
    images: ['product-amla-powder'],
    keywords: ['best Indian dehydrated products', 'amla powder', 'Indian gooseberry powder', 'amla powder exporter India', 'dehydrated amla powder', 'bulk amla powder supplier'],
    seoTitle: 'Amla Powder Supplier (Indian Gooseberry)',
    seoDescription:
      'Amla powder from the Indian gooseberry for selected food, herbal and personal-care applications. Specifications, packaging and documentation on enquiry.',
  },
  {
    slug: 'indian-handicrafts',
    category: 'indian-handicrafts',
    name: 'Indian Handicrafts',
    summary: 'Craft products that reflect the skills, materials and traditions of India’s communities.',
    description: [
      'Indian handicrafts reflect the skills, materials and design traditions of communities across the country.',
      'Our planned range may include decorative pieces, textiles, brassware, wooden articles and other craft products, depending on sourcing and availability. Buyers are welcome to enquire about product photographs, dimensions, materials, order quantities and packing requirements.',
    ],
    formats: ['Decorative pieces', 'Brassware', 'Wooden articles', 'Textiles', 'Other craft products'],
    applications: ['Home décor retail', 'Gift and lifestyle stores', 'Hospitality interiors'],
    confirmAtEnquiry: ['Product photographs', 'Dimensions', 'Materials', 'Order quantities', 'Packing requirements'],
    images: ['product-handicraft-market', 'product-carved-wooden-box'],
    keywords: ['Indian handicrafts exporter', 'brassware wholesale India', 'wooden handicrafts supplier', 'Indian home decor exporter'],
    seoTitle: 'Indian Handicrafts: Brassware & Wood',
    seoDescription:
      'Indian handicrafts for importers and retailers, including brassware, wooden articles, decorative pieces and textiles. Photographs and dimensions on request.',
  },
  {
    slug: 'wooden-toys',
    category: 'indian-handicrafts',
    name: 'Wooden Toys',
    summary: 'Traditional handmade wooden toys, from spinning tops to animals and vehicles, made by Indian craftspeople.',
    description: [
      'India has a long tradition of wooden toy making, with regional styles known for smooth turned shapes, hand-painted details and bright natural colours. Our planned range may include figurines, dolls, animals, spinning tops, stacking and pull-along toys, depending on sourcing and availability.',
      'Toys are subject to safety rules in most markets. Materials, finishes and paints, age grading, labelling and any test reports your market requires are confirmed with you before order confirmation.',
    ],
    formats: ['Figurines and dolls', 'Animals and pull-along toys', 'Spinning tops', 'Stacking and educational toys'],
    applications: ['Toy and gift retail', 'Museum and souvenir shops', 'Home décor'],
    confirmAtEnquiry: ['Designs and photographs', 'Dimensions', 'Wood, paints and finishes', 'Toy-safety requirements', 'Order quantities', 'Packing'],
    note: 'Toy-safety standards differ by destination market. We confirm the applicable requirements and documents with you before an order is placed.',
    images: ['product-wooden-blocks', 'product-wooden-toy-car'],
    keywords: ['Indian wooden toys supplier', 'wooden toys wholesale', 'handmade wooden toys India', 'traditional toys exporter'],
    seoTitle: 'Indian Wooden Toys Supplier',
    seoDescription:
      'Traditional hand-painted Indian wooden toys, figurines and dolls for retailers and importers. Designs, finishes and toy-safety requirements confirmed per order.',
  },
  {
    slug: 'handloom-sarees',
    category: 'handloom-sarees',
    name: 'Handloom Sarees',
    summary: 'Handwoven textiles that celebrate India’s weaving heritage.',
    description: [
      'Indian handloom sarees celebrate the artistry of skilled weavers and the diversity of India’s textile traditions.',
      'Depending on sourcing availability, options may include cotton, silk and blended fabrics in traditional or contemporary designs. Fabric composition, weaving details, dimensions, colours, care instructions and order quantities can be shared for selected products.',
    ],
    formats: ['Cotton', 'Silk', 'Blended fabrics'],
    applications: ['Traditional designs', 'Contemporary designs', 'Boutique and wholesale ranges'],
    confirmAtEnquiry: ['Fabric composition', 'Weaving details', 'Dimensions', 'Colours', 'Care instructions', 'Order quantities'],
    images: ['product-saree-fabric'],
    keywords: ['handloom sarees wholesale', 'Indian silk sarees exporter', 'cotton handloom sarees', 'handwoven sarees supplier'],
    seoTitle: 'Indian Handloom Sarees: Cotton & Silk',
    seoDescription:
      'Handwoven Indian sarees in cotton, silk and blended fabrics, traditional and contemporary. Fabric, weaving details and order quantities shared on request.',
  },
];

export const getCategory = (slug: string | undefined) => CATEGORIES.find((c) => c.slug === slug);

export const getProduct = (category: string | undefined, slug: string | undefined) =>
  PRODUCTS.find((p) => p.category === category && p.slug === slug);

export const productsIn = (category: CategorySlug) => PRODUCTS.filter((p) => p.category === category);

export const productPath = (p: Pick<Product, 'category' | 'slug'>) => `/products/${p.category}/${p.slug}`;

export const categoryPath = (slug: CategorySlug) => `/products/${slug}`;

/** Ordered for the homepage and listings: real sample photography first. */
export const FEATURED_PRODUCT_SLUGS = [
  'dehydrated-onion-powder',
  'dehydrated-garlic-powder',
  'turmeric',
  'wheat',
  'moringa-powder',
  'handloom-sarees',
  'indian-spices',
  'amla-powder',
  'wheat-flour-atta',
  'indian-handicrafts',
  'wooden-toys',
];

export const featuredProducts = () =>
  FEATURED_PRODUCT_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)!).filter(Boolean);
