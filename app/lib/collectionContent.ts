/**
 * Search copy for the category pages: a keyword-led title and description,
 * a short buying guide and FAQs. Only facts the shop already publishes in
 * `llms.txt` are stated here — solid European oak, made to order, a choice of
 * sizes and six oil colours, custom sizes on request, free UK delivery,
 * dispatch within up to 5 days and delivery in 2 to 3 working days (the same figures as the product page's
 * default lead time). Sizes and options in `specs` come from the product pages' option lists; re-check them when
 * the Shopify options change. Anything the merchant sets in Shopify
 * (`collection.seo`, `collection.description`) still wins over this copy.
 */

import {GUIDE_LINKS} from '~/lib/internalLinks';

export type CollectionFaq = {question: string; answer: string};

export type CollectionSpec = {label: string; value: string};
export type CollectionLink = {label: string; to: string};

export type CollectionContent = {
  /** On-page H1. Shopify collection titles are short labels ("Shelves"), so
   *  this carries the page's main keyword instead. */
  heading: string;
  seoTitle: string;
  seoDescription: string;
  guideHeading: string;
  guide: string[];
  /** "At a glance" facts, taken from the live product option lists. */
  specs: CollectionSpec[];
  /** Internal links to related products and categories. */
  links: CollectionLink[];
  /** Related buying and fitting guides on the blog. */
  guides: CollectionLink[];
  faqs: CollectionFaq[];
};

const SHARED_FAQS: CollectionFaq[] = [
  {
    question: 'How long does delivery take and what does it cost?',
    answer:
      'Delivery is free across the UK. Every piece is made to order in our workshop, and it dispatches within up to 5 days. Delivery then takes 2 to 3 working days.',
  },
  {
    question: 'Can I order a custom size?',
    answer:
      'Yes. Custom sizes are available on request, so message us before you order and we will confirm what we can make.',
  },
  {
    question: 'What finish does the oak come in?',
    answer:
      'Most pieces come in a choice of six oil colours. Oil leaves the grain visible and can be refreshed later with a fresh coat.',
  },
];

export const COLLECTION_CONTENT: Record<string, CollectionContent> = {
  'solid-oak-mantel-beams': {
    heading: 'Solid Oak Mantel Beams',
    seoTitle: 'Oak Mantel Beams & Mantelpieces | Handmade UK',
    seoDescription:
      'Handmade solid oak mantel beams, made to order in our UK workshop. Choice of sizes and six oil colours, with free UK delivery.',
    guideHeading: 'Choosing an oak mantel beam',
    guide: [
      'A solid oak mantel beam is a single length of European oak fixed above a fireplace or stove. Ours come in beam sizes from 3" x 4" to 10" x 6" and lengths from 3ft to 6.5ft, made to order and delivered free across the UK.',
      'An oak mantel beam, also called an oak mantel or mantelpiece, gives a fireplace a solid, natural focal point. Each oak beam for the fireplace is cut, joined and finished in our own workshop from solid European oak, so the grain you see is the grain all the way through. Choose a Sanded surface for a clean look, or Lightly or Heavily Worked for a more rustic oak mantel piece.',
      'Looking for an oak mantel shelf or a floating mantel shelf? A solid oak mantel beam does the same job: it sits above the fireplace as a shelf for photos, candles and a clock, fixed with pre-drilled mounting holes and concealed fixings for solid walls.',
      'Pick the length to suit the chimney breast and the depth to suit what you want to display. If your fireplace has a stove or open fire, check the stove maker’s guidance on the clearance needed above the appliance before you fix a beam in place.',
      'Oak is a natural material, so grain, knots and small cracks vary from beam to beam. That variation is part of the look of a handmade piece.',
    ],
    specs: [
      {label: 'Beam size (front x top)', value: '3" x 4" up to 10" x 6" (sizes vary by length)'},
      {label: 'Length', value: '3ft to 6.5ft'},
      {label: 'Oil colours', value: 'White, Light Grey, Grey, Dark, Old Oak and Clear'},
      {label: 'Surface styles', value: 'Sanded, Lightly Worked or Heavily Worked'},
      {label: 'Fixings', value: 'Pre-drilled mounting holes and concealed fixings for solid walls'},
      {label: 'Size tolerance', value: 'Finished dimensions can vary by about ⅓ inch'},
      {label: 'Dispatch', value: 'Up to 5 days, then 2 to 3 working days delivery. Free UK delivery'},
    ],
    links: [
      {label: 'Solid oak mantel beam', to: '/products/solid-oak-mantel-beam'},
      {label: 'Flamed solid oak mantel beam', to: '/products/flamed-solid-oak-mantel-beam'},
      {label: 'Mantel beam with corbels', to: '/products/solid-oak-mantel-beam-with-corbels'},
      {label: 'Oak fireplace surrounds', to: '/collections/solid-oak-fireplace-surrounds'},
      {label: 'Oak floating shelves', to: '/collections/solid-oak-shelves'},
    ],
    guides: [
      GUIDE_LINKS.mantelSizes,
      GUIDE_LINKS.fitMantel,
      GUIDE_LINKS.stoveClearance,
      GUIDE_LINKS.solidVsVeneer,
      GUIDE_LINKS.oilColours,
    ],
    faqs: [
      {
        question: 'Are your mantel beams solid oak or hollow?',
        answer:
          'They are made from solid European oak, not veneer or oak-effect board.',
      },
      {
        question: 'Can I put an oak mantel beam above a wood burner?',
        answer:
          'It depends on the stove and the distance. Check the stove manufacturer’s required clearance for combustible materials, and contact us if you need a different size to meet it.',
      },
      ...SHARED_FAQS,
    ],
  },
  'solid-oak-fireplace-surrounds': {
    heading: 'Oak Fireplace Surrounds',
    seoTitle: 'Oak Fire Surrounds & Fireplace Surrounds | UK Made',
    seoDescription:
      'Handmade solid oak fireplace surrounds, made to order in our UK workshop. Choice of sizes and six oil colours, with free UK delivery.',
    guideHeading: 'Choosing an oak fireplace surround',
    guide: [
      'A solid oak fireplace surround is a mantel beam with two matching uprights that frame the opening. Ours are made to order from European oak, with the beam and upright sizes chosen to suit your fireplace.',
      'An oak fire surround frames the fire opening and sets the tone for the room. Each one is made to order from solid European oak in our own workshop, and a Lightly or Heavily Worked surface gives it a rustic oak finish that suits a cottage or period fireplace. If you are searching for a rustic oak fire surround, choose one of the worked surfaces.',
      'Measure the width and height of your fireplace opening and the space around it before you choose a size. If you are fitting a stove or open fire, follow the manufacturer’s clearance guidance for timber near the heat.',
      'Choose from six oil colours, from light and natural to deeper tones. Oak varies naturally in grain and knots, so no two surrounds look exactly alike.',
    ],
    specs: [
      {label: 'Mantel beam (front x top x length)', value: '5" x 4" x 4ft up to 8" x 6" x 5ft'},
      {label: 'Upstands (front x depth x height)', value: '5" x 4" x 3ft up to 8" x 6" x 4ft'},
      {label: 'Oil colours', value: 'White, Light Grey, Grey, Dark, Old Oak and Clear'},
      {label: 'Surface styles', value: 'Sanded, Lightly Worked or Heavily Worked'},
      {label: 'Custom sizes', value: 'Contact us before ordering'},
      {label: 'Dispatch', value: 'Up to 5 days, then 2 to 3 working days delivery. Free UK delivery'},
    ],
    links: [
      {label: 'Solid oak fireplace surround', to: '/products/solid-oak-fireplace-surround'},
      {label: 'Solid oak mantel beam', to: '/products/solid-oak-mantel-beam'},
      {label: 'Oak mantel beams', to: '/collections/solid-oak-mantel-beams'},
    ],
    guides: [
      GUIDE_LINKS.fitMantel,
      GUIDE_LINKS.mantelSizes,
      GUIDE_LINKS.stoveClearance,
      GUIDE_LINKS.oilColours,
    ],
    faqs: [
      {
        question: 'Is the surround made from solid oak?',
        answer:
          'Yes. Our surrounds are made from solid European oak and finished with oil in our own workshop.',
      },
      {
        question: 'How do I measure for a fireplace surround?',
        answer:
          'Measure the width and height of the opening and the wall space available around it. If you are unsure, email us your measurements and we will help you choose.',
      },
      {
        question: 'Can I get a rustic oak fire surround?',
        answer:
          'Yes. Choose a Lightly Worked or Heavily Worked surface for a rustic look, or Sanded for a smoother, cleaner finish. All three come in the same six oil colours.',
      },
      ...SHARED_FAQS,
    ],
  },
  'solid-oak-shelves': {
    heading: 'Solid Oak Floating Shelves',
    seoTitle: 'Solid Oak Floating Shelves | Solid Wood, UK Made',
    seoDescription:
      'Handmade solid oak floating shelves, made to order in our UK workshop. Choice of sizes and six oil colours, with free UK delivery.',
    guideHeading: 'Choosing solid oak shelves',
    guide: [
      'Our solid oak floating shelves are 4cm thick, 15 to 30cm deep and 30 to 150cm long, with hidden fixings or black brackets. Each is made to order and delivered free across the UK.',
      'Solid wood floating shelves are a simple way to add storage and display space without visible brackets. Ours are made to order from solid European oak, not veneer or oak-effect board, so each solid oak floating shelf is strong, repairable and ages well.',
      'Choose the length to suit your wall and the depth to suit what you will put on it. Fix into a suitable wall for the load, using fixings that match the wall type, whether that is masonry, stud or plasterboard.',
      'Our shelves come in the same six oil colours as our solid oak mantel beams, so shelves beside a fireplace can match the beam above it. If you need a length or depth outside the listed sizes, message us before you order and we will confirm what we can make.',
      'Oil leaves the oak grain visible and is easy to refresh. Expect natural differences in grain, knots and small cracks between shelves.',
    ],
    specs: [
      {label: 'Thickness', value: '4cm'},
      {label: 'Depth', value: '15cm to 30cm'},
      {label: 'Length', value: '30cm to 150cm'},
      {label: 'Fixings', value: 'Hidden fixings (arrives pre-drilled) or black brackets'},
      {label: 'Oil colours', value: 'White, Light Grey, Grey, Dark, Old Oak and Clear'},
      {label: 'Dispatch', value: 'Up to 5 days, then 2 to 3 working days delivery. Free UK delivery'},
    ],
    links: [
      {label: 'Solid oak floating shelf', to: '/products/solid-oak-floating-shelf'},
      {label: 'Solid oak shelf with black metal brackets', to: '/products/solid-oak-shelf-black-metal-brackets-4cm'},
      {label: 'Solid oak mantel beam', to: '/products/solid-oak-mantel-beam'},
      {label: 'Oak mantel beams', to: '/collections/solid-oak-mantel-beams'},
      {label: 'Oak coat racks', to: '/collections/solid-oak-coat-racks'},
    ],
    guides: [
      GUIDE_LINKS.shelfSizes,
      GUIDE_LINKS.installShelves,
      GUIDE_LINKS.plasterboardShelves,
      GUIDE_LINKS.alcoveShelves,
      GUIDE_LINKS.oilColours,
    ],
    faqs: [
      {
        question: 'Are these floating shelves solid oak?',
        answer:
          'Yes, they are made from solid European oak rather than oak veneer or oak-effect board.',
      },
      {
        question: 'Do the floating shelves arrive pre-drilled?',
        answer:
          'Shelves with hidden fixings arrive pre-drilled. Fix them into a suitable wall for the load, using fixings that match the wall type.',
      },
      {
        question: 'Can I match a shelf to an oak mantel beam?',
        answer:
          'Yes. Our shelves and mantel beams come in the same six oil colours: White, Light Grey, Grey, Dark, Old Oak and Clear. Choose the same oil colour for both.',
      },
      {
        question: 'How do I care for an oiled oak shelf?',
        answer:
          'Wipe with a damp cloth and re-oil occasionally to keep the finish even. Oil can be reapplied at home without sanding the whole piece back.',
      },
      ...SHARED_FAQS,
    ],
  },
  'solid-oak-coat-racks': {
    heading: 'Solid Oak Coat Racks',
    seoTitle: 'Oak Coat Racks | Wall Mounted Wooden Coat Hooks',
    seoDescription:
      'Handmade solid oak coat racks, made to order in our UK workshop. Choice of sizes and six oil colours, with free UK delivery.',
    guideHeading: 'Choosing an oak coat rack',
    guide: [
      'Our solid oak coat racks come with 2 to 12 hooks, from 40cm to 150cm long, in five hook colours. Each is made to order, supplied assembled with fixings for a solid wall.',
      'A wall-mounted wooden coat rack makes a hallway tidier and warmer. Ours are made to order from solid European oak in our own workshop, with metal coat hooks fixed to a solid oak board. If you are looking for oak coat hooks or an oak coat rail, this is the same piece: a row of hooks on one length of oak, with or without a shelf above.',
      'Pick the width by how many coats and bags you need to hang, and fix the rack into a solid fixing point because coats pull outwards and downwards more than you expect.',
      'Choose from six oil colours to match your hallway. Natural grain and knots mean each rack is slightly different.',
    ],
    specs: [
      {label: 'Hooks', value: '2 to 12 per rack'},
      {label: 'Length', value: '40cm (2 hooks) to 150cm (12 hooks)'},
      {label: 'Height and depth', value: '17cm high, 10cm deep (rack with shelf)'},
      {label: 'Hook colours', value: 'Black, Chrome, Gold, Old Brass or Old Copper'},
      {label: 'Oil colours', value: 'White, Light Grey, Grey, Dark, Old Oak and Clear'},
      {label: 'Fixings', value: 'Supplied assembled, with fixings for a solid wall'},
      {label: 'Dispatch', value: 'Up to 5 days, then 2 to 3 working days delivery. Free UK delivery'},
    ],
    links: [
      {label: 'Coat rack with shelf', to: '/products/coat-rack-with-shelf'},
      {label: 'Coat rack rail', to: '/products/coat-rack-rail'},
      {label: 'Coat rack set of 2', to: '/products/coat-rack-set-of-2'},
      {label: 'Oak console tables', to: '/collections/console-tables'},
    ],
    guides: [GUIDE_LINKS.oilColours],
    faqs: [
      {
        question: 'Is the coat rack made from solid oak?',
        answer:
          'Yes. It is made from solid European oak and finished with oil in our own workshop.',
      },
      {
        question: 'How should I fix a coat rack to the wall?',
        answer:
          'Use fixings suited to your wall type and make sure at least some go into a solid fixing point. A rack that holds several heavy coats needs secure fixings.',
      },
      {
        question: 'Do you make oak coat hooks with a shelf?',
        answer:
          'Yes. The coat rack with shelf has a row of metal hooks under an oak shelf and is 17cm high and 10cm deep. The coat rack rail is the version without a shelf.',
      },
      ...SHARED_FAQS,
    ],
  },
  'console-tables': {
    heading: 'Solid Oak Console Tables',
    seoTitle: 'Oak Console Tables | Solid Wood Hallway Tables UK',
    seoDescription:
      'Handmade solid oak console tables, made to order in our UK workshop. Choice of sizes and six oil colours, with free UK delivery.',
    guideHeading: 'Choosing an oak console table',
    guide: [
      'Our solid oak console tables have a 4cm thick oak top on black steel hairpin legs, in depths from 15 to 30cm and lengths from 60 to 150cm. Each is made to order and delivered free across the UK.',
      'A solid oak console table, or narrow hallway table, suits a hallway, landing or the wall behind a sofa. Ours are made to order from solid European oak in our own workshop, so it is a solid wood console table rather than veneered board.',
      'Measure the wall space and how far the table can project before it blocks a doorway or walkway. A narrower depth often suits a hallway best. If you are looking for an oak hallway table, the 15cm and 20cm depths leave the most room to walk past.',
      'Pick from six oil colours. Oak varies naturally in grain and knots, so each table has its own character.',
    ],
    specs: [
      {label: 'Tabletop thickness', value: '4cm'},
      {label: 'Tabletop depth', value: '15cm to 30cm'},
      {label: 'Tabletop length', value: '60cm to 150cm'},
      {label: 'Legs', value: 'Black steel three-rod hairpin legs, 71cm to 102cm high'},
      {label: 'Overall height', value: 'Leg height plus about 4cm for the top'},
      {label: 'Oil colours', value: 'White, Light Grey, Grey, Dark, Old Oak and Clear'},
      {label: 'Dispatch', value: 'Up to 5 days, then 2 to 3 working days delivery. Free UK delivery'},
    ],
    links: [
      {label: 'Solid oak console table with black hairpin legs', to: '/products/solid-oak-console-table-with-black-hairpin-legs'},
      {label: 'Oak floating shelves', to: '/collections/solid-oak-shelves'},
      {label: 'Oak coat racks', to: '/collections/solid-oak-coat-racks'},
      {label: 'Solid oak mantel beam', to: '/products/solid-oak-mantel-beam'},
    ],
    guides: [GUIDE_LINKS.oilColours],
    faqs: [
      {
        question: 'Are your console tables solid oak?',
        answer:
          'Yes. They are made from solid European oak rather than veneered board.',
      },
      {
        question: 'What size console table should I choose for a hallway?',
        answer:
          'Measure the wall length and leave space to walk past comfortably. For an oak hallway table, the 15cm and 20cm depths suit a narrow hall best, and the legs are available from 71cm to 102cm high. If your hallway is narrower still, ask us about a custom depth.',
      },
      ...SHARED_FAQS,
    ],
  },
  'solid-oak-cube-blocks': {
    heading: 'Solid Oak Cube Blocks & Side Tables',
    seoTitle: 'Solid Oak Cube Blocks & Side Tables | Handmade UK',
    seoDescription:
      'Handmade solid oak cube blocks and block side tables, cut from a single piece of European oak in our UK workshop. Six oil colours, free UK delivery.',
    guideHeading: 'Choosing a solid oak cube block',
    guide: [
      'A solid oak cube block is cut from a single solid section of European oak, hand-planed and sanded to order for use as a side table, lamp table or bedside block. Ours are available with a square top up to 33 x 33cm, in six oil colours, with free UK delivery.',
      'Because every block is cut from solid timber rather than hollow veneered panels, it carries real weight and shows the end grain, knots and natural splits of the tree. Its clean square form works beside a sofa, in a bedroom, or next to a fireplace with a matching oak mantel beam.',
      'Large solid oak sections naturally develop splits and fine cracks as the timber settles indoors. That movement is part of the character of solid oak blocks rather than a fault. Because each piece is hand-planed and sanded, finished dimensions can vary by up to approximately half an inch.',
      'Choose from the same six oil colours used across our mantel beams, floating shelves and console tables so pieces in the same room tie together naturally.',
    ],
    specs: [
      {label: 'Construction', value: 'Single solid European oak block, hand-planed and sanded'},
      {label: 'Top size', value: 'Square top available up to 33 x 33cm (custom sizes on request)'},
      {label: 'Size tolerance', value: 'Finished dimensions can vary by up to approximately ½ inch'},
      {label: 'Oil colours', value: 'White, Light Grey, Grey, Dark, Old Oak and Clear'},
      {label: 'Care', value: 'Wipe with a soft cloth; re-oil every 18 months'},
      {label: 'Dispatch', value: 'Up to 5 days, then 2 to 3 working days delivery. Free UK delivery'},
    ],
    links: [
      {label: 'Solid oak block side table', to: '/products/solid-oak-block-side-table'},
      {label: 'Solid oak mantel beams', to: '/collections/solid-oak-mantel-beams'},
      {label: 'Solid oak console tables', to: '/collections/console-tables'},
      {label: 'Solid oak door stops', to: '/collections/solid-oak-door-stops'},
    ],
    guides: [GUIDE_LINKS.oilColours],
    faqs: [
      {
        question: 'Are your oak cube blocks solid all the way through?',
        answer:
          'Yes. Each block side table is cut from a single solid section of European oak, not hollow boards or veneer.',
      },
      {
        question: 'Will a solid oak cube block crack indoors?',
        answer:
          'Natural cracks and splits are a normal characteristic of solid oak sections of this size, and some further movement can happen as the timber settles in a warm room.',
      },
      ...SHARED_FAQS,
    ],
  },
  'solid-oak-door-stops': {
    heading: 'Solid Oak Door Stops',
    seoTitle: 'Solid Oak Door Stops | Heavy Wooden Doorstop UK',
    seoDescription:
      'Handmade heavy solid oak door stops with a twisted jute rope handle, crafted to order in our UK workshop. Six oil colours and free UK delivery.',
    guideHeading: 'Choosing a solid oak door stop',
    guide: [
      'A solid oak door stop is a heavy block of solid European oak fitted with a twisted jute rope handle so it is easy to lift and move from room to room. Each door stop is hand-planed, sanded and oiled to order in our UK workshop, with free UK delivery.',
      'Unlike light wedges or filled fabric door stops, a solid oak block stays put against draughty internal doors and adds natural warmth to wooden, tiled or carpeted floors. Because we finish them in the same six oil colours as our coat racks, console tables and shelves, a hallway door stop can match the rest of your oak pieces.',
      'Every block is cut from solid timber, so grain, knots and small cracks vary from one door stop to the next. Hand-finishing means dimensions can vary by up to approximately a third of an inch.',
    ],
    specs: [
      {label: 'Material', value: 'Solid European oak block, hand-planed and sanded'},
      {label: 'Handle', value: 'Attached twisted jute rope handle'},
      {label: 'Size tolerance', value: 'Finished dimensions can vary by up to approximately ⅓ inch'},
      {label: 'Oil colours', value: 'White, Light Grey, Grey, Dark, Old Oak and Clear'},
      {label: 'Care', value: 'Wipe with a soft cloth; re-oil every 18 months'},
      {label: 'Dispatch', value: 'Up to 5 days, then 2 to 3 working days delivery. Free UK delivery'},
    ],
    links: [
      {label: 'Solid oak door stop with jute rope handle', to: '/products/solid-oak-door-stop'},
      {label: 'Solid oak coat racks', to: '/collections/solid-oak-coat-racks'},
      {label: 'Solid oak console tables', to: '/collections/console-tables'},
      {label: 'Solid oak cube blocks', to: '/collections/solid-oak-cube-blocks'},
    ],
    guides: [GUIDE_LINKS.oilColours],
    faqs: [
      {
        question: 'Is the oak door stop heavy enough for solid wooden doors?',
        answer:
          'Yes. Each door stop is cut from a solid block of European oak rather than hollow or composite wood, giving it natural weight to hold doors open.',
      },
      {
        question: 'Does the door stop come with a rope handle fitted?',
        answer:
          'Yes. Every solid oak door stop arrives with an attached twisted jute rope handle for easy lifting and repositioning.',
      },
      ...SHARED_FAQS,
    ],
  },
};
