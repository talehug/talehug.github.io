// Single source of truth for all TaleHUG facts. Items marked TBC need an owner decision.
export const site = {
  name: 'TaleHUG',
  tagline: 'Bedtime stories in the voice your child loves most.',
  shortDescription:
    'TaleHUG: little stories, big-hearted memories. Calm bedtime stories read in a voice they love. No ads, no tracking.',
  // [TBC: store links and launch date] Set to real URLs to switch the buttons on.
  appStoreUrl: '',
  playStoreUrl: '',
  // [TBC: support email, seller / company name]
  supportEmail: 'talehug.stories@gmail.com',
  sellerName: '',
  privacyUrl: '/privacy/',
  termsUrl: '/terms/',
  // Flip to true once plan names and prices are confirmed by the owner.
  plansConfirmed: true,
};

export const steps = [
  { n: '1', title: 'Pick a story', text: 'Browse a library of illustrated stories. New ones arrive without updating the app.' },
  { n: '2', title: 'Pick who reads it', text: 'Each story can be read by different narrators, shown as friendly round faces.' },
  { n: '3', title: 'Settle in', text: 'Pages turn with the voice while the word being read lights up. Sleep timer on, lights out.' },
];

export const features = [
  { title: 'Read-along words', text: 'The word being read lights up, so little ones can follow along.' },
  { title: 'Sleep timer', text: '10, 20 or 30 minutes, with a gentle fade-out at the end.' },
  { title: 'Lights-out mode', text: 'The screen goes dark after two minutes and only the story plays.' },
  { title: 'Soft background music', text: 'Under the voice, on or off, with three volume levels.' },
  { title: 'Works offline', text: 'With Family Hugs, download stories and listen anywhere, with no internet.' },
  { title: 'Screen locked? Still plays', text: 'Lock-screen controls keep the story going.' },
  { title: 'More than one language', text: 'Stories in English, Hindi, Malayalam, Tamil and Telugu. Arabic planned.' },
  { title: 'Made for little hands', text: 'Covers, faces and big buttons that little fingers can find.' },
];

export const safety = [
  { title: 'No ads, no tracking', text: 'No third-party advertising or analytics. Crash reports carry no personal data.' },
  { title: 'A parent gate', text: 'Settings, downloads, subscription and every outside link sit behind a gate a child cannot pass.' },
  { title: 'No child profiles', text: 'The account belongs to the adult. We never ask for your child’s name. If you name the hero of an AI story, a made-up name works just as well.' },
  { title: 'Consent and deletion', text: 'A family voice is made only after the grown-up confirms consent. You can delete the voice, and the stories made with it, at any time.' },
  { title: 'You are in control', text: 'Choose language, hide stories, set the timer default, and delete your account from inside the app.' },
  { title: 'Built for kids’ stores', text: 'Designed for the Apple Kids Category and Google Play Families, with COPPA, GDPR and UAE PDPL in mind.' },
];

export const plans = [
  {
    name: 'Free Hugs',
    price: 'Free',
    items: [
      'Library stories marked free',
      '1 AI story a month, written and narrated',
      '1 family voice in total',
      '1 story in your family voice in total',
    ],
  },
  {
    name: 'Family Hugs',
    price: 'AED 24.99 / month',
    note: 'or AED 249.99 a year',
    // Store products family_hugs_monthly and family_hugs_yearly. Keep in step with the stores.
    prices: [
      { currency: 'AED', monthly: '24.99', yearly: '249.99' },
      { currency: 'USD', monthly: '6.99', yearly: '69.99' },
      { currency: 'EUR', monthly: '6.99', yearly: '69.99' },
      { currency: 'GBP', monthly: '5.99', yearly: '59.99' },
      { currency: 'INR', monthly: '499', yearly: '4,999' },
    ],
    items: [
      'Every library story',
      '10 AI stories a month, written and narrated',
      '2 family voices',
      '7 stories a month in your family voices',
      'Downloads, favourites and archive',
    ],
    featured: true,
  },
];

export const faqs = [
  { q: 'What ages is TaleHUG for?', a: 'Children aged 2 to 9. Parents and grandparents manage the account.' },
  { q: 'Which languages are available?', a: 'English, Hindi, Malayalam, Tamil and Telugu, with Arabic planned. The grown-up chooses the reading language.' },
  { q: 'Can we use it offline?', a: 'Yes, with Family Hugs. Download stories on Wi-Fi and listen anywhere. You can set downloads to Wi-Fi only.' },
  { q: 'How does the family voice work?', a: 'Record a short passage in the app, or upload a voice note such as one from a grandparent far away. Before the voice is made, you confirm that it is your own or that the person has said yes. Then choose “Make stories in your voice” and the story is read in that voice and saved.' },
  { q: 'How many family voices can I add?', a: 'Free Hugs includes 1 family voice and 1 story in that voice, in total. Family Hugs includes 2 family voices and 7 stories a month in them. Voices can be in English, Hindi, Tamil or Malayalam.' },
  { q: 'How do I sign in?', a: 'By email link or Google. There is no password to remember.' },
  { q: 'How do I delete my account?', a: 'From inside the app, in the grown-up area. Your voices, recordings and stories go with it. You can also delete just one voice; stories already made in it stay until you delete them.' },
  { q: 'Which devices?', a: 'Android and iOS phones and tablets. There is no web app.' },
];

// Google Forms connection for the feedback form.
// formId: the long id in the form's public link, docs.google.com/forms/d/e/<formId>/viewform
// entries: the Google field id ("entry.123456") for each question.
export const feedback = {
  formId: '1FAIpQLSfukj17E649d1DsGcEIiX6sx6ESgAjvPIoxBE4jDpzFuhjeiA',
  entries: {
    email: 'entry.1613493496',
    device: 'entry.1034529921',
    appRating: 'entry.682563265',
    storyRating: 'entry.1497230417',
    storySuggestion: 'entry.1417861262',
    feedback: 'entry.1345821187',
  },
  // Must match the dropdown options in the Google Form exactly.
  devices: ['iPhone', 'iPad', 'Android phone', 'Android tablet', 'Other'],
};

// Page wording, shared by alphabinary.org/labs/talehug/ and the standalone TaleHUG site.
export const copy = {
  hero: {
    eyebrow: 'A gentle voice for their sweetest dreams · ages 2 to 9',
    title: 'Bedtime stories in the voice your child',
    titleEnd: 'loves most.',
    lead: 'A calm, ad-free story app. Your child picks a story, picks who reads it, and settles in, while gentle pictures and big words move along with the voice.',
    note: 'No ads. No tracking.',
    alt: 'Three generations of a family reading one storybook together, with the taleHUG logo',
  },
  how: { eyebrow: 'How it works', title: 'Three quiet steps to sleep' },
  family: {
    eyebrow: 'For every generation',
    title: 'One story. Everyone together.',
    text: [
      'Children listen, swipe pages and tap big buttons. Parents and grandparents set things up once: sign in, choose what the child can see, and manage downloads.',
      'Because the best bedtime story is the one the whole family shares in, even when some of them are far away.',
    ],
    alt: 'Grandparents, parents and children cuddled together under a patchwork quilt, listening to a glowing storybook',
  },
  voice: {
    eyebrow: 'The family voice',
    title: 'Grandma is far away. Tonight’s story still sounds like her.',
    lead: 'The warmth of a familiar voice, in every tale.',
    // Simple HTML is allowed in these steps.
    steps: [
      'Record a short passage in the app, or upload a voice note, such as one from a grandparent far away.',
      'Confirm that the voice is your own, or that the person has said yes.',
      'Choose <strong>Make stories in your voice</strong>. The story is read in that voice, saved, and played like any other narrator.',
    ],
    note: 'Free Hugs includes 1 family voice and 1 story in it. Family Hugs includes 2 voices and 7 stories a month. In English, Hindi, Tamil or Malayalam. You can delete a voice at any time; stories already made in it stay until you delete them.',
    quote: '“Once upon a time, in a little house at the edge of the forest…”',
    quoteBy: 'Read tonight by a voice they know.',
    alt: 'A grandmother reading a glowing storybook to two laughing children, with the taleHUG app playing on a phone beside them',
  },
  features: { eyebrow: 'Features', title: 'Tiny listeners. Wonderful worlds.', lead: 'Deep calm colours, soft rounded shapes, slow gentle motion. Nothing flashing, no sudden loud sounds.' },
  safe: { eyebrow: 'Safe for children', title: 'You stay in control', lead: 'Children only see covers, faces and big buttons. Everything else sits behind a parent gate.' },
  plans: { eyebrow: 'Plans', title: 'Make bedtime their favourite storytime.', lead: 'Start free, grow when you’re ready.', priceNote: 'The store shows the final price in your currency before you buy.' },
  feedback: { eyebrow: 'Feedback', title: 'Tell us how bedtime went', lead: 'Your ideas shape the next story. Tell us what you loved, what didn’t work, or a story you’d like to hear.' },
  faq: { eyebrow: 'FAQ', title: 'Questions grown-ups ask' },
  footer: 'Every tale deserves a warm embrace.',
};
