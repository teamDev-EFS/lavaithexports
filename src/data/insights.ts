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
    image: 'garlic-basket-market',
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
    image: 'red-onions-indian-market',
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
        text: 'White onion generally gives a lighter colour, which many seasoning and sauce applications prefer. Pink or red onion varieties give a warmer tone and a slightly different flavour profile.',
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
    slug: 'turmeric-for-importers-fingers-powder-and-curcumin',
    title: 'Turmeric for importers: fingers, powder and curcumin',
    excerpt:
      'Whole fingers or ground powder, and why curcumin, the test method and packaging belong in your specification from the first enquiry.',
    topic: 'Ingredients',
    date: '2026-09-10',
    readMinutes: 4,
    image: 'turmeric-fingers-and-powder',
    body: [
      {
        type: 'p',
        text: 'Turmeric is the dried rhizome of Curcuma longa, and India is by far the world’s largest producer. For importers, the useful questions are less about origin and more about form, colour strength and how quality will be measured for each lot.',
      },
      { type: 'h2', text: 'Fingers or powder' },
      {
        type: 'p',
        text: 'Whole dried fingers suit buyers who grind locally, blend to their own recipes or want a form that keeps well in storage. Powder suits direct use in spice blends, food processing and retail packs. If you need powder, agree the mesh size as well as the grade.',
      },
      { type: 'h2', text: 'Curcumin is the number most buyers ask about' },
      {
        type: 'p',
        text: 'Curcumin is the main colouring compound in turmeric. Its level varies with variety, growing region and processing, so it should be written into the specification and confirmed by testing rather than assumed. Agree the test method too: spectrophotometric and HPLC methods can report different values for the same sample.',
      },
      { type: 'h2', text: 'What to specify' },
      {
        type: 'ul',
        items: [
          'Form: whole fingers or powder, and the mesh size for powder',
          'Curcumin specification and the test method used',
          'Moisture and colour expectations',
          'Microbiological and residue parameters required in your market',
          'Packaging, liners and required shelf life',
          'Documents for each lot, such as a certificate of analysis where agreed',
        ],
      },
      {
        type: 'p',
        text: 'With these points settled before the first order, every following lot can be checked against the same written standard, which makes repeat business simple for both sides.',
      },
    ],
  },
];

export const getInsight = (slug: string | undefined) => INSIGHTS.find((i) => i.slug === slug);
