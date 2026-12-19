/**
 * Central site settings. Edit this file to update brand details,
 * social links and form integrations in one place.
 */
export const site = {
  name: 'The Saffron Routes',
  tagline: 'See places. Meet cultures. Find stories.',
  description:
    'An independent travel and culture journal exploring destinations, people, places, design, food and experiences around the world.',
  authorTitle: 'Travel & Culture Writer',

  // EDITABLE: your name as you want it shown. Leave empty to show only the title.
  authorName: '',

  // EDITABLE: path to your portrait in /public, e.g. '/images/author/portrait.jpg'.
  authorPhoto: '',

  /**
   * Home-page hero photograph, shown inside the arch. Replace /public/images/hero.jpg (ideally a
   * portrait or square photo about travel in general, around 1200 px wide) or point
   * `image` at another file. `focus` is the part of the photo that stays in view when it is
   * cropped, as "x% y%". `quote` is the small card beside the photo; leave it empty to hide it.
   */
  hero: {
    image: '/images/hero.jpg',
    alt: 'A traveller sitting on a rocky viewpoint at sunrise, looking out over a calm lake and misty mountains',
    focus: '50% 50%',
    quote: 'Not just new places, but a new perspective.',
  },

  instagram: {
    handle: '@thesaffronroutes',
    url: 'https://www.instagram.com/thesaffronroutes/',
  },

  // EDITABLE: a public email for collaborations. Leave empty until you have one.
  contactEmail: '',

  /**
   * Newsletter integration.
   * Paste the form "action" URL from your email provider (Buttondown, ConvertKit/Kit,
   * Mailchimp, Substack embed, etc.). While empty, the signup form explains honestly
   * that subscriptions are not open yet and stores nothing.
   */
  newsletter: {
    formAction: '',
    emailFieldName: 'email',
  },

  /**
   * Collaboration form integration.
   * Paste a form endpoint (e.g. Formspree, Basin, Netlify Forms) to receive messages.
   * If empty but contactEmail is set, the form opens a pre-filled email instead.
   * If both are empty, the form explains it is not connected yet.
   */
  contactForm: {
    formAction: '',
  },

  /**
   * Destination maps. When true, each place page embeds an interactive Google Map.
   * Building with PUBLIC_PREVIEW=1 turns it off (some preview hosts block embedded maps).
   */
  maps: {
    embed: !import.meta.env.PUBLIC_PREVIEW,
  },
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Places', href: '/places/' },
  { label: 'Stories', href: '/stories/' },
  { label: 'Collaborate', href: '/collaborate/' },
];

export const placeCategories = [
  'Cities & Towns',
  'Heritage & Culture',
  'Food & Markets',
  'Nature & Escapes',
  'Sacred Places',
] as const;

/**
 * The three content themes. Each one is also a story category, so every story belongs to exactly one.
 * `icon` is one of the names in src/components/Icon.astro; `image` lives in /public/images/themes/.
 */
export const pillars = [
  {
    title: 'Destinations & Culture',
    icon: 'pin',
    text: 'Cities, villages and underrated destinations, plus the food, traditions, people and markets that make them feel alive.',
    topics: ['Cities & villages', 'Food & traditions', 'People & markets'],
    image: '/images/themes/destinations-culture.jpg',
    alt: 'A quiet riverside street at sunset, with yellow houses, glowing lanterns, bougainvillea and wooden boats on the water',
  },
  {
    title: 'Design & Experiences',
    icon: 'camera',
    text: 'Architecture, museums, crafts and old towns, plus the cafes, stays and local experiences worth planning a day around.',
    topics: ['Architecture & heritage', 'Cafes & stays', 'Things to do'],
    image: '/images/themes/design-experiences.jpg',
    alt: 'A carved sandstone archway framing a pink palace courtyard under a bright blue sky',
  },
  {
    title: 'Guides & Diaries',
    icon: 'pen',
    text: 'Itineraries, budgets and useful tips, alongside personal stories and observations from the road.',
    topics: ['Itineraries & budgets', 'Travel tips', 'Personal diaries'],
    image: '/images/themes/guides-diaries.jpg',
    alt: 'A wooden desk with a world map, a vintage camera, sunglasses, a coffee, a passport and a handwritten travel plan checklist',
  },
] as const;

export const storyCategories = pillars.map((p) => p.title) as unknown as readonly [string, ...string[]];

/** Where the work lives. `url` is empty until the channel exists. */
export const platforms = [
  { name: 'Instagram', purpose: 'Discovery, visual stories and short videos', url: site.instagram.url },
  { name: 'Website', purpose: 'Detailed destination guides, articles and photo essays', url: '/' },
  { name: 'YouTube', purpose: 'Destination documentaries and travel diaries', url: '' },
  { name: 'Pinterest', purpose: 'Travel inspiration and evergreen guides', url: '' },
];
