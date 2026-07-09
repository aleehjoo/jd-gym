// ---------------------------------------------------------------------------
// Single source of truth for everything the gym might want to edit later.
// Change copy, prices, hours, and links here without touching components.
// ---------------------------------------------------------------------------

export const CONTACT = {
  name: "JD's Muscle Flex Gym",
  tagline: 'Temple of Gains',
  phone: '0915 587 1008',
  phoneHref: 'tel:+639155871008',
  facebook: 'https://www.facebook.com/JdMuscleFlexGym',
  addressLine1: 'Brgy. Lalig Diversion Road, in front of Jollibee',
  addressLine2: 'Tiaong, 4325 Quezon',
  mapsQuery: "JD's Muscle Flex Gym, Tiaong, Quezon",
}

export const NAV_LINKS = [
  { id: 'why', label: 'Why Us' },
  { id: 'coaching', label: 'Coaching' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'snackbar', label: 'Smoothies' },
  { id: 'reviews', label: 'Reviews' },
]

export const HOURS = [
  { day: 'Monday', hours: '7 AM – 10 PM' },
  { day: 'Tuesday', hours: '7 AM – 10 PM' },
  { day: 'Wednesday', hours: '7 AM – 10 PM' },
  { day: 'Thursday', hours: '7 AM – 10 PM' },
  { day: 'Friday', hours: '7 AM – 10 PM' },
  { day: 'Saturday', hours: '7 AM – 10 PM' },
  { day: 'Sunday', hours: '8 AM – 12 PM' },
]

// NOTE: membership prices below are sensible starting numbers, not confirmed
// rates. Update `price` values to the gym's real pricing before launch.
export const PLANS = [
  {
    name: 'Day Pass',
    price: '60',
    note: 'Per visit',
    features: ['Full gym access for the day', 'Use of every machine and rack', 'Zero commitment'],
    cta: 'Walk In',
    primary: false,
  },
  {
    name: 'Monthly',
    price: '600',
    note: 'Per month',
    features: ['Unlimited access, all open hours', 'Cancel any month', 'Student promos available'],
    cta: 'Join Now',
    primary: false,
  },
  {
    name: 'Annual',
    price: '6,000',
    note: 'Per year',
    features: ['Everything in Monthly', 'Two months cheaper than paying monthly', 'One payment, a full year'],
    cta: 'Go Annual',
    primary: true,
  },
  {
    name: 'Lifetime',
    price: '25,000',
    note: 'One time',
    features: ['Pay once, train for life', 'Never think about dues again', 'Every future perk included'],
    cta: 'Join For Life',
    primary: false,
  },
]

// Real 5-star Google reviews for the gym. Reviewer profile photos are not
// publicly retrievable, so avatars fall back to Google-style colored initials.
// `featured` gets the large hero-quote treatment in the reviews section.
export const REVIEWS = [
  {
    quote:
      'Gym instructor is very hands on. The promos are affordable even for students, and it is always open so you can still train even when you get out of the office late.',
    author: 'Lemhar Arellano',
    rating: 5,
    featured: true,
  },
  {
    quote: 'Great place to work out. Affordable, and the staff is very kind and helpful.',
    author: 'DeMarcus McCloud',
    rating: 5,
  },
  {
    quote: 'Solid here frfr ngl.',
    author: 'John Cedrick Catacutan',
    rating: 5,
  },
]

// Aggregate rating shown next to the section title.
export const RATING = { score: 5.0, count: 27 }
