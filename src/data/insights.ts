import type { ImageName } from './image-meta';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] };

export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  date: string;
  readMinutes: number;
  image: ImageName;
  body: Block[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: 'how-to-write-an-export-enquiry-for-indian-ingredients',
    title: 'How to write an export enquiry that gets an accurate quotation',
    excerpt:
      'The details that help an Indian supplier respond quickly with realistic availability, pricing and lead times, and the points a quotation should confirm.',
    topic: 'Buying guide',
    date: '2026-10-20',
    readMinutes: 5,
    image: 'warehouse-dispatch',
    body: [
      {
        type: 'p',
        text: 'An enquiry that names only a product and a country usually leads to a round of follow-up questions before any useful figures can be shared. A complete first message saves days. It lets the supplier check availability against your actual specification, plan packing for your destination and give you an indicative price that will not move once details emerge.',
      },
      { type: 'h2', text: 'What to include in your first message' },
      {
        type: 'ul',
        items: [
          'Product name, and the preferred form or grade: whole, powdered, flakes, a particular variety or a mesh size.',
          'Required quantity, and whether this is a trial order or a recurring requirement with an expected frequency.',
          'Destination country and port, if known. Import rules, labelling and documents differ by market.',
          'Packaging preference, including bag or carton size, inner liners and any private-label requirement.',
          'Specifications or compliance documents you need, such as test parameters or certificates required by your authorities.',
          'Your company name, a contact person, a business email and a phone or WhatsApp number.',
        ],
      },
      { type: 'h2', text: 'Why destination details matter early' },
      {
        type: 'p',
        text: 'Food products in particular are subject to product-specific and country-specific rules. Maximum residue limits, labelling language, permitted claims and the certificates that must travel with a shipment all depend on where the goods will be cleared. Sharing the destination at the start means the supplier can confirm feasibility before you invest time in samples or negotiation.',
      },
      { type: 'h2', text: 'What a good quotation confirms' },
      {
        type: 'p',
        text: 'Once your requirement is clear, a quotation should set out the commercial terms in writing so that both sides work from the same understanding. As applicable, expect it to cover:',
      },
      {
        type: 'ul',
        items: [
          'Price and the period for which it remains valid',
          'Minimum order quantity',
          'Product specifications and packaging',
          'Lead time from order confirmation',
          'Shipment terms, such as FOB or CIF where agreed',
          'Payment terms',
          'Sample availability',
          'The export documents that will accompany the shipment',
        ],
      },
      {
        type: 'p',
        text: 'If any of these points is missing or vague, ask before you confirm. Clear expectations at the start are the foundation of a trade relationship that lasts beyond a single order.',
      },
    ],
  },
  {
    slug: 'dehydrated-onion-and-garlic-formats-and-specifications',
    title: 'Dehydrated onion and garlic: formats and what to specify',
    excerpt:
      'Flakes or powder, white or pink onion: a short guide to the choices buyers make and the parameters worth agreeing before the first order.',
    topic: 'Ingredients',
    date: '2026-10-08',
    readMinutes: 4,
    image: 'dehydrated-pink-onion-flakes-and-powder',
    body: [
      {
        type: 'p',
        text: 'Dehydrated onion and garlic are pantry staples for food manufacturers. Removing moisture concentrates flavour, extends shelf life and makes the ingredient far easier to store, measure and blend than the fresh vegetable. Madhya Pradesh, where our roots are, is among India’s leading onion and garlic growing states.',
      },
      { type: 'h2', text: 'Choosing a format' },
      {
        type: 'p',
        text: 'The same raw material can be supplied in several cuts. Flakes keep a visible texture and suit soups, sauces and ready meals. Smaller cuts such as chopped or minced pieces disperse more evenly, while powder blends completely into seasonings, snack coatings and dry mixes. The right choice depends on how the ingredient will behave in your process and what the final consumer should see.',
      },
      { type: 'h2', text: 'White or pink onion' },
      {
        type: 'p',
        text: 'White onion generally gives a lighter colour, which many seasoning and sauce applications prefer. Pink or red onion varieties give a warmer tone and a slightly different flavour profile. Our sample photographs show both, as flakes and as powder, so buyers can see the visual difference.',
      },
      { type: 'h2', text: 'Parameters worth agreeing' },
      {
        type: 'ul',
        items: [
          'Grade and colour expectations',
          'Mesh size or particle size for powders and granules',
          'Moisture parameters',
          'Microbiological and other test parameters required in your market',
          'Packaging, including liners and bag size, and the shelf life you need',
          'The documents that must accompany each lot',
        ],
      },
      {
        type: 'p',
        text: 'Specifications should be written down and agreed before order confirmation. Where testing is required, agree which parameters will be tested, by whom and against which limits. That clarity protects both sides and makes repeat orders straightforward.',
      },
    ],
  },
  {
    slug: 'fob-or-cif-shipment-terms-for-orders-from-india',
    title: 'FOB or CIF? Choosing shipment terms for your first order from India',
    excerpt:
      'Two of the most widely quoted Incoterms explained in plain language, including where risk passes and what each side pays for.',
    topic: 'Trade terms',
    date: '2026-09-24',
    readMinutes: 5,
    image: 'container-port-cranes',
    body: [
      {
        type: 'p',
        text: 'Incoterms are standard trade terms published by the International Chamber of Commerce. They define which tasks, costs and risks belong to the seller and which to the buyer as goods move from origin to destination. FOB and CIF are among the most familiar, and the choice between them shapes your landed cost and how much of the logistics you manage yourself.',
      },
      { type: 'h2', text: 'FOB: Free On Board' },
      {
        type: 'p',
        text: 'Under FOB, the seller clears the goods for export and delivers them on board the vessel nominated by the buyer at the named port of shipment in India. Risk passes to the buyer once the goods are on board. From that point the buyer pays for and arranges the main sea freight, insurance and everything that follows.',
      },
      {
        type: 'p',
        text: 'FOB suits buyers who already work with a freight forwarder or shipping line and want control over routing, carrier choice and freight cost.',
      },
      { type: 'h2', text: 'CIF: Cost, Insurance and Freight' },
      {
        type: 'p',
        text: 'Under CIF, the seller also contracts and pays for the sea freight and a minimum level of cargo insurance to the named port of destination. The important detail is that risk still passes to the buyer when the goods are loaded on board at the port of shipment, even though the seller has paid for carriage beyond that point.',
      },
      {
        type: 'p',
        text: 'CIF suits buyers who prefer a single delivered-to-port price and do not yet have a forwarding partner at origin. If you need more than minimum insurance cover, agree that explicitly.',
      },
      { type: 'h2', text: 'A note on containerised cargo' },
      {
        type: 'p',
        text: 'FOB and CIF are intended for sea and inland waterway transport. For goods handed over in containers at a terminal, the ICC notes that FCA and CIP can describe the real point of handover more accurately. Either way, what matters most is that the chosen term, the named place and the version of the rules, for example Incoterms 2020, are written into the quotation and contract.',
      },
      { type: 'h2', text: 'Questions to settle before you agree' },
      {
        type: 'ul',
        items: [
          'Which port of shipment and port of destination will be named?',
          'Who appoints the freight forwarder, and who pays destination charges?',
          'What insurance cover do you need, and who holds the policy?',
          'Which documents will the seller provide to support customs clearance at destination?',
        ],
      },
    ],
  },
  {
    slug: 'handloom-sarees-a-buyers-introduction',
    title: 'Handloom sarees: a buyer’s introduction to India’s weaving traditions',
    excerpt:
      'What sets handloom apart, how fabric choices affect a range, and the details to request when sourcing handwoven sarees for retail or wholesale.',
    topic: 'Textiles',
    date: '2026-09-10',
    readMinutes: 4,
    image: 'handloom-weaving',
    body: [
      {
        type: 'p',
        text: 'A handloom saree is woven on a loom operated by hand rather than by motor. The process is slower and the output smaller, but it allows weavers to create intricate patterns and textures, and small irregularities become part of the character of each piece. India has one of the richest handloom traditions in the world, with distinct regional styles.',
      },
      { type: 'h2', text: 'Regional traditions' },
      {
        type: 'p',
        text: 'Many regions have a weaving identity of their own. Madhya Pradesh alone is home to Chanderi and Maheshwari weaving, both known for fine, lightweight fabrics. Elsewhere, Varanasi is associated with Banarasi silk brocades and Kanchipuram in Tamil Nadu with heavy silk sarees. Each tradition differs in yarn, motif, border construction and weight.',
      },
      { type: 'h2', text: 'Fabric choices' },
      {
        type: 'ul',
        items: [
          'Cotton: breathable and comfortable for daily wear and warm climates.',
          'Silk: lustrous and rich in colour, often chosen for occasions and festive collections.',
          'Blends: combinations such as silk-cotton balance drape, sheen, weight and price.',
        ],
      },
      { type: 'h2', text: 'What to request from a supplier' },
      {
        type: 'ul',
        items: [
          'Clear photographs of the actual pieces, including border and pallu details',
          'Fabric composition and weaving details',
          'Dimensions, including length with or without blouse piece',
          'Colour options and how closely repeat orders can match',
          'Care instructions',
          'Order quantities and lead times, which vary with the complexity of the weave',
        ],
      },
      {
        type: 'p',
        text: 'Because handloom production depends on individual weavers, lead times and exact repeatability differ from machine-made textiles. Building those expectations into your planning leads to better outcomes for buyers and weavers alike.',
      },
    ],
  },
];

export const getInsight = (slug: string | undefined) => INSIGHTS.find((i) => i.slug === slug);
