import type { ImageName } from './image-meta';

export const NAV_COMPANY = [
  { label: 'About Us', to: '/about', description: 'Our family-farm story, mission and values' },
  { label: 'Farms & Sourcing', to: '/farms-and-sourcing', description: 'Where our products come from' },
  { label: 'Quality & Compliance', to: '/quality-and-compliance', description: 'Specifications, testing and documents' },
];

export const NAV_PRIMARY = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export const VEDIC_PATH = '/culture-and-vedic-services';
export const VEDIC_TITLE = 'Vedic Pooja, Astrology & Vastu';

export const NAV_SERVICES = {
  export: { label: 'Export Services', to: '/export-services', description: 'Enquiries, samples, packaging, documents and shipping' },
  vedic: [
    { label: 'Vedic Pooja', to: `${VEDIC_PATH}#vedic-pooja`, description: 'Ceremonies for festivals, housewarming and auspicious occasions' },
    { label: 'Vedic Astrology', to: `${VEDIC_PATH}#vedic-astrology`, description: 'Consultations rooted in Vedic astrology traditions' },
    { label: 'Vastu Guidance', to: `${VEDIC_PATH}#vastu-guidance`, description: 'Traditional guidance for homes, offices and spaces' },
  ],
};

export const WHY_LAVAITH = [
  {
    title: 'Rooted in India, built for the long term',
    text: 'An India-based business with a relationship-led approach to every buyer we work with.',
  },
  {
    title: 'Responsible farming and careful sourcing',
    text: 'A focus on responsible farming practices, careful sourcing and product integrity.',
  },
  {
    title: 'Formats that fit your process',
    text: 'Whole, powdered or other agreed formats, subject to availability.',
  },
  {
    title: 'Specifications agreed before you order',
    text: 'Buyer-focused communication, with specifications confirmed in writing before order confirmation.',
  },
  {
    title: 'Packing planned around your market',
    text: 'Packaging and shipment planning aligned with the product, destination and your requirements.',
  },
  {
    title: 'Respect for the people behind each product',
    text: 'Fair regard for the farmers, makers and cultural traditions that our products come from.',
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Share your requirement',
    text: 'Tell us the product, quantity, destination and specifications you need.',
  },
  {
    title: 'Agree the specification',
    text: 'We review availability and confirm grade, format and packing in writing.',
  },
  {
    title: 'Samples, where available',
    text: 'Sample availability depends on the product and destination.',
  },
  {
    title: 'Receive your quotation',
    text: 'Price validity, MOQ, lead time, shipment and payment terms, all set out clearly.',
  },
  {
    title: 'Packing and documents',
    text: 'Goods are packed to the agreed specification with the required export paperwork.',
  },
  {
    title: 'Shipment coordination',
    text: 'We coordinate dispatch on the agreed terms, such as FOB or CIF.',
  },
];

export const QUOTATION_CONFIRMS = [
  'Price validity',
  'Minimum order quantity',
  'Product specifications',
  'Packaging',
  'Lead time',
  'Shipment terms such as FOB or CIF',
  'Payment terms',
  'Sample availability',
  'Required export documents',
];

export const EXPORT_FAQS = [
  {
    q: 'What should I include in a quote request?',
    a: 'Share the product and preferred form or grade, the quantity and expected order frequency, the destination country and port if known, your packaging and private-label preferences, any specifications or compliance documents you need, and your company contact details.',
  },
  {
    q: 'Do you provide samples?',
    a: 'Samples may be available depending on the product and the destination. Sample availability, quantity and any courier charges are confirmed during your enquiry.',
  },
  {
    q: 'Which shipment terms do you work with?',
    a: 'We commonly quote FOB or CIF where agreed. Other Incoterms can be discussed, and the agreed term and named port are always stated in the quotation.',
  },
  {
    q: 'What is your minimum order quantity?',
    a: 'Minimum order quantities vary by product, packaging and destination, and are confirmed in each quotation.',
  },
  {
    q: 'Can you supply private-label or custom packaging?',
    a: 'Private-label and custom packaging requests can be discussed. Feasibility depends on the product, the order quantity and the labelling rules of your destination market.',
  },
  {
    q: 'Which export documents can you provide?',
    a: 'Shipments are accompanied by the commercial documents required for export, such as the commercial invoice, packing list and certificate of origin. Product-specific documents, for example phytosanitary certificates or a certificate of analysis, are arranged where applicable and agreed in advance.',
  },
  {
    q: 'Are your products certified organic?',
    a: 'We only describe a product as certified organic when it is covered by a valid certificate for that product. Please ask about the current status of any product you are interested in.',
  },
  {
    q: 'Which countries do you export to?',
    a: 'We welcome enquiries from importers worldwide. Before confirming an order we check the product against the import requirements of your destination market.',
  },
];

export const EXPORT_SERVICES = [
  {
    title: 'Order enquiry and specification',
    text: 'We review your requirement against current availability and agree grade, format and quality parameters in writing before any commitment.',
    icon: 'clipboard',
  },
  {
    title: 'Samples',
    text: 'Where the product and destination allow, samples help you evaluate quality before placing an order.',
    icon: 'flask',
  },
  {
    title: 'Packaging',
    text: 'Packing is planned around the product, the journey and your market, from bulk bags to cartons and retail-ready packs where agreed.',
    icon: 'package',
  },
  {
    title: 'Private labelling',
    text: 'Requests for your own brand and labels can be discussed, subject to quantity and destination labelling rules.',
    icon: 'tag',
  },
  {
    title: 'Export documentation',
    text: 'Commercial and product-specific documents are prepared and agreed in advance so that customs clearance goes smoothly.',
    icon: 'files',
  },
  {
    title: 'Shipment coordination',
    text: 'We coordinate dispatch on the agreed terms, such as FOB or CIF, and keep you informed through to loading.',
    icon: 'boat',
  },
] as const;

export const VEDIC_SERVICES = [
  {
    id: 'vedic-pooja',
    title: 'Vedic Pooja Services',
    text: 'We facilitate traditional Vedic Pooja services for selected occasions and ceremonies, such as festivals, housewarming and other auspicious events. The ritual, arrangements, language, location or online format, and availability can be discussed in advance.',
    image: 'priest-performing-havan' as ImageName,
    points: ['Festivals and auspicious occasions', 'Housewarming (Griha Pravesh)', 'In person or online, by arrangement'],
  },
  {
    id: 'vedic-astrology',
    title: 'Vedic Astrology Consultations',
    text: 'Our astrology service offers consultations based on Vedic astrology traditions for individuals seeking a traditional perspective on life questions and important decisions. The scope, information required and consultation format will be explained before an appointment is confirmed.',
    image: 'celestial-globe' as ImageName,
    points: ['Traditional Jyotish perspective', 'Scope explained in advance', 'Consultation format agreed with you'],
  },
  {
    id: 'vastu-guidance',
    title: 'Vastu Guidance',
    text: 'We offer Vastu-based guidance for homes, offices and other spaces, drawing on principles associated with Vastu Shastra. Recommendations are shared as traditional guidance and should be considered alongside practical, structural, safety and professional requirements.',
    image: 'compass-on-india-map' as ImageName,
    points: ['Homes and apartments', 'Offices and business spaces', 'Shared as traditional guidance'],
  },
];

export type GalleryGroup = 'Onion & garlic' | 'Fields & farming' | 'Spices & ingredients' | 'Crafts & toys' | 'Vedic services';

export const GALLERY: Array<{ image: ImageName; group: GalleryGroup; caption: string }> = [
  { image: 'dried-garlic-pieces', group: 'Onion & garlic', caption: 'Garlic pieces' },
  { image: 'hero-garlic-bulbs', group: 'Onion & garlic', caption: 'Whole garlic bulbs' },
  { image: 'red-onions-indian-market', group: 'Onion & garlic', caption: 'Fresh red onions' },
  { image: 'garlic-basket-market', group: 'Onion & garlic', caption: 'Garlic at market' },
  { image: 'onions-at-harvest', group: 'Fields & farming', caption: 'Onions at harvest' },
  { image: 'green-farmland-india', group: 'Fields & farming', caption: 'Farmland in rural India' },
  { image: 'wheat-field-aerial', group: 'Fields & farming', caption: 'Ripe wheat from above' },
  { image: 'farmland-at-sunrise', group: 'Fields & farming', caption: 'Fields at sunrise' },
  { image: 'turmeric-powder-and-roots', group: 'Spices & ingredients', caption: 'Turmeric root and powder' },
  { image: 'spices-on-spoons-marble', group: 'Spices & ingredients', caption: 'Ground Indian spices' },
  { image: 'moringa-leaf-powder', group: 'Spices & ingredients', caption: 'Moringa leaf powder' },
  { image: 'amla-in-wicker-basket', group: 'Spices & ingredients', caption: 'Amla, the Indian gooseberry' },
  { image: 'wheat-flour-in-bowl', group: 'Spices & ingredients', caption: 'Wheat flour (atta)' },
  { image: 'painted-wooden-toys', group: 'Crafts & toys', caption: 'Hand-painted wooden figures' },
  { image: 'wooden-spinning-tops', group: 'Crafts & toys', caption: 'Handmade wooden spinning tops' },
  { image: 'wooden-toy-vehicles', group: 'Crafts & toys', caption: 'Wooden toy vehicles' },
  { image: 'brass-bells-handicraft', group: 'Crafts & toys', caption: 'Handcrafted brass bells' },
  { image: 'potter-shaping-clay', group: 'Crafts & toys', caption: 'Shaping clay on the wheel' },
  { image: 'hero-handloom-silk-sarees', group: 'Crafts & toys', caption: 'Handwoven silk sarees' },
  { image: 'havan-ceremony', group: 'Vedic services', caption: 'Havan ceremony' },
  { image: 'ganesh-puja-setup', group: 'Vedic services', caption: 'Ganesh puja' },
  { image: 'brass-oil-lamps', group: 'Vedic services', caption: 'Brass oil lamps' },
];

export const GALLERY_GROUPS: GalleryGroup[] = ['Onion & garlic', 'Fields & farming', 'Spices & ingredients', 'Crafts & toys', 'Vedic services'];
