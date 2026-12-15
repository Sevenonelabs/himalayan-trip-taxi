// Every string, price and piece of seed data on the site lives here. Edit this
// file first: pages and the Worker both read from it.
import type { PhotoKey } from './lib/images'

export const BRAND = {
  name: 'Himalayan Trip & Taxi',
  short: 'Himalayan',
  owner: 'Abhishek Kumar',
  tagline: 'Trips, treks and taxi service across Himachal Pradesh',
  village: 'Dharamshala',
  valley: 'the Kangra valley',
  email: 'hello@himalayantripandtaxi.in',
  phone: '+91 98055 33411',
  address: ['Himalayan Trip & Taxi', 'Near Mall Road, Model Town', 'Dharamshala, Kangra, Himachal Pradesh 176215'],
  hours: 'Abhishek answers calls every day, 07:00 to 22:00 IST',
}

export const NAV = [
  { label: 'Trips', to: '/retreats' },
  { label: 'Taxi & stays', to: '/stay' },
  { label: 'Things to do', to: '/activities' },
  { label: 'Travel notes', to: '/journal' },
  { label: 'About us', to: '/about' },
] as const

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', rate: 1, label: 'Indian rupee' },
  { code: 'USD', symbol: '$', rate: 0.012, label: 'US dollar' },
  { code: 'EUR', symbol: '€', rate: 0.011, label: 'Euro' },
  { code: 'GBP', symbol: '£', rate: 0.0095, label: 'Pound sterling' },
] as const
export type CurrencyCode = (typeof CURRENCIES)[number]['code']

export type Season = 'summer' | 'monsoon' | 'winter'
export const SEASONS: { id: Season; label: string; months: string }[] = [
  { id: 'summer', label: 'Summer', months: 'April to June' },
  { id: 'monsoon', label: 'Monsoon', months: 'July to September' },
  { id: 'winter', label: 'Autumn & winter', months: 'October to March' },
]

export const HOME = {
  heroTitle: ['Himalayan trips,', 'treks and taxis', 'from Dharamshala'],
  heroCta: 'See our trips',
  activitiesTitle: 'Things to do in Himachal',
  activitiesIntro:
    'Snow passes, pine valleys, river rafting and old monasteries. Pick a season and see what is open in the hills.',
  seasonTitle: 'April to June and October to November are the best months to travel',
  seasonBody:
    'Summer brings clear roads, high passes and glacier walks. The monsoon turns the valleys green but makes hill roads unsafe. From October the skies clear again and the snow arrives in December, which is the best time for Solang and Atal Tunnel.',
  pto: {
    title: 'Plan your Himachal trip without the guesswork',
    body: 'Hill travel needs a little planning: which pass is open, how long the drive takes, where the permits are checked and when the snow blocks the road. We have driven these roads for more than ten years. This guide covers the months to avoid, the permits you need for Spiti and how to fit Dharamshala, Manali and Kasol into one week.',
    link: 'Read the planning guide',
    slug: 'plan-your-trip',
  },
  property: {
    eyebrow: 'Taxi & stays',
    title: 'A trusted cab, a hill driver and a clean room',
    body: 'Abhishek runs four cabs from Dharamshala and works with a small set of drivers who know the passes, the landslides and the tea stops. He also books the stays: riverside rooms, valley-view hotels and private cottages.',
    note: 'Airport and railway pickup is available from Chandigarh, Delhi, Pathankot and Kullu.',
    amenitiesTitle: 'What every taxi booking includes',
    chip: '24×7 taxi',
    cta: 'See taxis and stays',
  },
  retreatsTitle: 'Trips for every season',
  retreatsIntro: 'Small groups, local guides and a driver who stays with you. Taxi, stays and permits are always included.',
  testimonialsTitle: 'What travellers remember',
  ctaTitle: 'The mountains are waiting',
  ctaBody: 'Tell us your dates, your group size and what you want to see. Abhishek replies within a day with a route and a price.',
}

export type Activity = {
  slug: string
  name: string
  season: Season
  image: PhotoKey
  location: string
  bestMonths: string
  summary: string
  highlight?: { text: string; to: string }
  body: string
  highlights: string[]
  duration: string
  level: 'All levels' | 'Easy' | 'Moderate' | 'Hard'
  included: boolean
}

export const ACTIVITIES: Activity[] = [
  {
    slug: 'triund-trek',
    name: 'Triund trek',
    season: 'summer',
    image: 'triund',
    location: 'McLeodganj, Kangra',
    bestMonths: 'Mar – Jun, Sep – Nov',
    summary: 'Walk from McLeodganj to the Triund ridge for a night under the Dhauladhar wall.',
    highlight: { text: 'Dhauladhar', to: '/retreats?season=summer' },
    body: 'A nine-kilometre climb through oak and rhododendron, then a night in a tent on the ridge at 2,850 metres. The view of the Dhauladhar range is the clearest in Kangra. We arrange the tents, sleeping bags, dinner and breakfast; you carry a small day pack.',
    highlights: ['9 km guided trail from Gallu Devi', 'Dome tents, sleeping mats and hot meals', 'Sunrise view over the Kangra valley'],
    duration: '2 days, 1 night',
    level: 'Moderate',
    included: true,
  },
  {
    slug: 'river-rafting',
    name: 'Beas river rafting',
    season: 'summer',
    image: 'riverRafting',
    location: 'Kullu – Manali',
    bestMonths: 'Apr – Jun, Sep – Oct',
    summary: 'Fourteen kilometres of white water from Pirdi to Jhiri, with a safety kayak all the way.',
    body: 'Grade two and three rapids, safe for first-timers and families with children over twelve. The run takes about ninety minutes through clear snowmelt water. We book licensed operators with helmets, life jackets and a dry bag, and our cab brings you back to the start.',
    highlights: ['14 km stretch from Pirdi to Jhiri', 'Certified river guide and safety kayak', 'Pickup and drop-off in our cab'],
    duration: 'Half day',
    level: 'Easy',
    included: false,
  },
  {
    slug: 'paragliding',
    name: 'Paragliding at Solang',
    season: 'summer',
    image: 'paragliding',
    location: 'Solang Valley, Manali',
    bestMonths: 'Apr – Jun, Oct – Nov',
    summary: 'A tandem flight over the Solang valley with a certified pilot and a view of the glaciers.',
    body: 'Short and high-altitude tandem flights leave from the Solang ridge whenever the valley winds are steady. Your pilot handles take-off and landing while you glide above the pine slopes with views of Deo Tibba. GoPro footage is included on the longer flight.',
    highlights: ['Licensed tandem pilot and full harness', 'Views of Solang ridge and Deo Tibba', 'Optional GoPro video of the flight'],
    duration: '20 to 40 minutes',
    level: 'Easy',
    included: false,
  },
  {
    slug: 'camping',
    name: 'Riverside camping',
    season: 'summer',
    image: 'riversideCamping',
    location: 'Kasol & Tosh, Parvati',
    bestMonths: 'Apr – Jun, Sep – Nov',
    summary: 'Tents beside the Parvati river, a warm bonfire and dinner cooked fresh at camp.',
    body: 'A quiet riverside camp near Kasol or Tosh with clean weatherproof tents, thick blankets and hot water. We arrange the evening bonfire, local Himachali dinner and morning tea so the camp doubles as a relaxed base for next-day valley walks.',
    highlights: ['Private tents right by the river', 'Evening bonfire and hot home-style dinner', 'Easy morning trail access to Chalal or Tosh'],
    duration: 'Overnight',
    level: 'Easy',
    included: true,
  },
  {
    slug: 'monastery',
    name: 'Monastery walk',
    season: 'winter',
    image: 'monasteryCourtyard',
    location: 'McLeodganj, Dharamshala',
    bestMonths: 'Oct – Mar (open all year)',
    summary: 'The Namgyal monastery, prayer wheels, Bhagsunath and the Tibetan kitchens of McLeodganj.',
    body: 'A unhurried morning walk through McLeodganj with a local guide. We visit the Tsuglagkhang complex, spin the prayer wheels along the kora path, stop at steamed-momo kitchens and finish with butter tea or masala chai on a sunny terrace.',
    highlights: ['Tsuglagkhang & Namgyal monastery circuit', 'Quiet forest kora path with prayer flags', 'Local Tibetan bakery and momo tasting'],
    duration: '3 hours',
    level: 'All levels',
    included: true,
  },
  {
    slug: 'atal-tunnel',
    name: 'Atal Tunnel drive',
    season: 'winter',
    image: 'atalTunnel',
    location: 'Manali – Sissu, Lahaul',
    bestMonths: 'Oct – Mar (year-round via tunnel)',
    summary: 'Through the nine-kilometre tunnel to Sissu lake and the frozen waterfall at Teling.',
    body: 'A full-day cab drive from Manali through the Atal Tunnel into the Lahaul valley. In winter Sissu sits under deep snow and the Teling waterfall freezes solid; in autumn the valley turns copper and gold. Our drivers check snow-chain advisories before every departure.',
    highlights: ['9 km Atal Tunnel crossing into Lahaul', 'Sissu lake viewpoint and frozen waterfall', 'Experienced winter hill driver & snow check'],
    duration: 'Full day',
    level: 'Easy',
    included: false,
  },
  {
    slug: 'snow-trek',
    name: 'Snow trek',
    season: 'winter',
    image: 'snowTrek',
    location: 'Solang & Anjani Mahadev',
    bestMonths: 'Dec – Mar',
    summary: 'A guided walk above Solang with snowshoes, a hot lunch and a view of Hanuman Tibba.',
    body: 'A gentle half-day hike on a packed snow trail above the Solang road toward Anjani Mahadev. We supply snowshoes, gaiters and trekking poles, and a local mountain guide checks snow stability before every departure. No prior winter trekking experience needed.',
    highlights: ['Snowshoes, gaiters and poles included', 'Pine forest trail with Hanuman Tibba views', 'Hot soup and tea break along the route'],
    duration: 'Half day',
    level: 'Easy',
    included: true,
  },
  {
    slug: 'naddi-sunset',
    name: 'Naddi & Dal Lake sunset drive',
    season: 'winter',
    image: 'naddi',
    location: 'Naddi, Dharamshala',
    bestMonths: 'Oct – Mar',
    summary: 'A crisp late-afternoon cab ride to Naddi ridge for winter alpenglow on the Dhauladhar peaks.',
    body: 'Winter skies in Dharamshala are remarkably clear. We pick you up in the afternoon, stop by the deodar-ringed Dal Lake and reach Naddi viewpoint before golden hour as the snow peaks turn pink and amber, ending with hot masala chai at a ridge café.',
    highlights: ['Clear winter views of the Dhauladhar wall', 'Stop at Dal Lake and Sunset Point', 'Door-to-door cab pickup from your stay'],
    duration: '3 hours',
    level: 'All levels',
    included: true,
  },
  {
    slug: 'cafe-walk',
    name: 'Café walk in Parvati valley',
    season: 'monsoon',
    image: 'kasolCafe',
    location: 'Kasol & Chalal, Parvati',
    bestMonths: 'Jul – Sep (open all year)',
    summary: 'Misty afternoons, riverside bakeries and a glass of chai above the Parvati river.',
    body: 'The monsoon slows the valley down. We stroll across the suspension bridge to Chalal, linger at Kasol’s riverside cafés and wood-fired bakeries, and stop at Manikaran’s natural hot springs while clouds drift through the pines.',
    highlights: ['Riverside suspension bridge walk to Chalal', 'Israeli bakeries and Himalayan coffee stops', 'Optional visit to Manikaran hot springs'],
    duration: '3 hours',
    level: 'All levels',
    included: false,
  },
  {
    slug: 'waterfall',
    name: 'Jogini waterfall walk',
    season: 'monsoon',
    image: 'waterfall',
    location: 'Vashisht, Manali',
    bestMonths: 'Jul – Sep, Apr – Jun',
    summary: 'A forest climb from Vashisht village to a multi-tiered waterfall at peak flow.',
    body: 'A two-hour walk from Vashisht temple along stone paths through deodar forest and apple orchards. The falls are at their fullest during the rains, so we start early with a local guide and stick to the main trail. Bring a light raincoat and shoes with good grip.',
    highlights: ['Trail from Vashisht hot-spring temple', 'Views across the Beas valley in mist', 'Guided morning departure for safe footing'],
    duration: '3 hours',
    level: 'Moderate',
    included: true,
  },
  {
    slug: 'tea-garden-walk',
    name: 'Kangra tea garden walk',
    season: 'monsoon',
    image: 'teaGarden',
    location: 'Dharamshala & Palampur',
    bestMonths: 'Jul – Sep, Mar – Jun',
    summary: 'Morning walks through mist-draped Kangra tea slopes with a tasting of local green and black tea.',
    body: 'Rain turns the Kangra valley electric green. We drive along the quiet tea estates between Dharamshala and Palampur, walk the terraced paths while the mist lifts off the Dhauladhar foothills, and stop at a small estate café for freshly brewed Kangra tea.',
    highlights: ['Guided walk through historic Kangra tea terraces', 'Fresh Kangra green & orthodox tea tasting', 'Comfortable cab ride between estates'],
    duration: 'Half day',
    level: 'All levels',
    included: true,
  },
  {
    slug: 'dharamshala-rain-walk',
    name: 'McLeodganj & Bhagsu stroll',
    season: 'monsoon',
    image: 'rainStreet',
    location: 'McLeodganj, Kangra',
    bestMonths: 'Jul – Sep',
    summary: 'Quiet stone lanes, St. John in the Wilderness and warm bakeries after the afternoon rain.',
    body: 'When the afternoon showers clear, the deodar forest around St. John in the Wilderness smells of wet pine and cedar. We combine a short cab loop with an easy walk through the church grounds, local bookshops and cosy hill cafés.',
    highlights: ['Visit St. John in the Wilderness stone church', 'Browse McLeodganj bookshops and craft stalls', 'Short cab transfers to stay dry between stops'],
    duration: '3 hours',
    level: 'All levels',
    included: false,
  },
]

export const AMENITIES = [
  { icon: 'car', text: 'AC Innova Crysta, Ertiga and Tempo Traveller cabs' },
  { icon: 'pin', text: 'Door pickup from Chandigarh, Delhi, Pathankot and Kullu airport' },
  { icon: 'ruler', text: 'Roof carrier, child seat and oxygen cylinder on request' },
  { icon: 'flame', text: 'Hot water, blankets and a room heater in every stay' },
  { icon: 'waves', text: 'River, waterfall and viewpoint stops on every route' },
  { icon: 'wifi', text: 'Fast wifi in every stay, even in the hills' },
] as const

export type Room = {
  id: 'standard' | 'deluxe' | 'cottage'
  name: string
  image: PhotoKey
  size: string
  sleeps: number
  bed: string
  summary: string
  /** Extra per person, per night, on top of the trip price. */
  supplement: number
}

export const ROOMS: Room[] = [
  {
    id: 'standard',
    name: 'Riverside room',
    image: 'room',
    size: 'Double bed',
    sleeps: 2,
    bed: 'One double bed',
    summary: 'A clean wooden room in Dharamshala with hot water, a heater and the valley below the window.',
    supplement: 0,
  },
  {
    id: 'deluxe',
    name: 'Valley-view deluxe',
    image: 'naddi',
    size: 'Double bed, balcony',
    sleeps: 3,
    bed: 'One double and a day bed',
    summary: 'A larger room with a balcony over the valley and a view of the snow peaks at sunrise.',
    supplement: 1400,
  },
  {
    id: 'cottage',
    name: 'Private cottage',
    image: 'homestay',
    size: 'Two bedrooms',
    sleeps: 6,
    bed: 'Two doubles and a sofa bed',
    summary: 'The whole cottage for your family or friends, with a kitchen, fireplace and a garden.',
    supplement: 1800,
  },
]

export const FLEET = [
  { name: 'Innova Crysta', seats: '6 passengers + driver', bags: '4 large bags', note: 'AC, roof carrier, best for Spiti and long routes', rate: 18 },
  { name: 'Ertiga', seats: '4 passengers + driver', bags: '3 large bags', note: 'AC, easy on narrow hill roads', rate: 14 },
  { name: 'Tempo Traveller', seats: '12 passengers + driver', bags: '12 large bags', note: 'Push-back seats, AC, for families and groups', rate: 26 },
] as const

export type Retreat = {
  slug: string
  name: string
  tagline: string
  seasons: Season[]
  nights: number
  /** Per person, shared room, in rupees. */
  price: number
  image: PhotoKey
  groupMax: number
  intensity: 'Gentle' | 'Moderate' | 'Active'
  summary: string
  highlights: string[]
  includes: string[]
  itinerary: { day: string; title: string; body: string }[]
  /** Departures repeat every `every` days on `weekday` (0 = Sunday). */
  arrivals: { weekday: number; every: number; months: number[] }
}

export const RETREATS: Retreat[] = [
  {
    slug: 'triund-trek',
    name: 'Triund Trek',
    tagline: 'Dharamshala • McLeod Ganj • Triund',
    seasons: ['summer', 'winter'],
    nights: 2,
    price: 3499,
    image: 'triund',
    groupMax: 6,
    intensity: 'Moderate',
    summary: 'A short 2-night / 3-day mountain getaway combining the charm of McLeod Ganj with the scenic Triund trekking experience. Indicative rates: ₹4,999/person (2 pax), ₹3,999 (4 pax), ₹3,499 (6 pax).',
    highlights: [
      'Guided trek through Dhauladhar forest trails',
      'Overnight stay at an authorized Triund campsite',
      'McLeod Ganj: Bhagsunag Temple, Waterfall & Dalai Lama Temple',
    ],
    includes: [
      '1 night in McLeod Ganj hotel + 1 night at an authorized campsite',
      'Breakfast and dinner as specified by confirmed arrangement',
      'Trek guide and camping arrangements (when included in booking)',
      'Dharamshala pickup and drop (when included in transport quote)',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Dharamshala Pickup & McLeod Ganj Sightseeing',
        body: 'Pickup from Dharamshala bus stand / agreed pickup point and transfer to your hotel in McLeod Ganj. Visit Bhagsunag Temple and Waterfall, Dalai Lama Temple and the local market, subject to time. Overnight stay at the hotel in McLeod Ganj.',
      },
      {
        day: 'Day 2',
        title: 'Triund Trek & Overnight Camp',
        body: 'Breakfast at the hotel, then transfer or walk to the approved trek starting point (commonly Gallu). Begin the guided trek through forest trails with views of the Dhauladhar range. Reach Triund, enjoy the sunset if weather permits, followed by dinner and overnight stay at an authorized campsite.',
      },
      {
        day: 'Day 3',
        title: 'Trek Down & Dharamshala Drop',
        body: 'Breakfast at the campsite, then descend to the trek starting point with the guide. Transfer to Dharamshala bus stand / agreed drop point.',
      },
    ],
    arrivals: { weekday: 5, every: 7, months: [3, 4, 5, 8, 9, 10, 11] },
  },
  {
    slug: 'dharamshala-tour',
    name: 'Dharamshala Tour Package',
    tagline: 'Private local sightseeing • Hotel stay • MAP',
    seasons: ['summer', 'monsoon', 'winter'],
    nights: 2,
    price: 3333,
    image: 'mcleodganj',
    groupMax: 6,
    intensity: 'Gentle',
    summary: 'Explore the beauty of the Dhauladhar Himalayas in 2 nights / 3 days with private cab sightseeing, hotel stay and MAP meals. Indicative group totals: ₹9,999 (2 adults), ₹14,999 (4 adults), ₹19,999 (6 adults).',
    highlights: [
      'War Memorial, Tea Gardens & HPCA Cricket Stadium',
      'Dalai Lama Temple, Bhagsunag Temple & Waterfall',
      'Dal Lake and Naddi View Point mountain views',
    ],
    includes: [
      '2 nights hotel accommodation on a sharing basis',
      'Breakfast and dinner at the hotel (MAP plan)',
      'Private cab for all sightseeing mentioned in the itinerary',
      'Dharamshala bus stand pickup and drop, where agreed at booking',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival & Dharamshala Local Sightseeing',
        body: 'Pickup from Dharamshala bus stand / agreed pickup point. Visit War Memorial, Tea Gardens and HPCA Cricket Stadium (subject to opening and availability). Hotel check-in, dinner and overnight stay in Dharamshala.',
      },
      {
        day: 'Day 2',
        title: 'McLeod Ganj & Nearby Sightseeing',
        body: 'Breakfast at the hotel. Visit Dalai Lama Temple, Bhagsunag Temple and Bhagsunag Waterfall. Continue to Dal Lake and Naddi View Point for mountain views. Return to the hotel for dinner and overnight stay.',
      },
      {
        day: 'Day 3',
        title: 'Breakfast & Departure',
        body: 'Breakfast at the hotel and check-out. Free time for local shopping, subject to departure schedule, followed by drop at Dharamshala bus stand / agreed drop point.',
      },
    ],
    arrivals: { weekday: 5, every: 7, months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
  },
  {
    slug: 'kareri-lake-trek',
    name: 'Dharamshala – Kareri Lake Trek',
    tagline: 'Hotel • Cab • Trekking • Camping',
    seasons: ['summer'],
    nights: 3,
    price: 6999,
    image: 'dhauladhar',
    groupMax: 10,
    intensity: 'Active',
    summary: 'A scenic 3-night / 4-day Dharamshala getaway with a guided Kareri Lake (~2,934 m) trekking experience. Indicative rates: ₹9,499/person (2 pax), ₹7,499 (4–6 pax), ₹6,999 (7–10 pax). Subject to winter access orders.',
    highlights: [
      'Guided trek to Kareri Lake (~2,934 m) & Dhauladhar views',
      '1 night hotel in Dharamshala/McLeod Ganj + 2 nights camping',
      'Dharamshala–Kareri village–Dharamshala cab transfers',
    ],
    includes: [
      '1 night hotel accommodation in Dharamshala / McLeod Ganj',
      '2 nights camping accommodation during the trek',
      'Dharamshala–Kareri village–Dharamshala cab transfers',
      'Local trekking guide and basic camping setup',
      'Hotel dinner & breakfast; trek meals as per confirmed meal plan',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Dharamshala',
        body: 'Pickup from Dharamshala bus stand / agreed pickup point and transfer to hotel in Dharamshala or McLeod Ganj. Free time for local sightseeing and leisure. Dinner and overnight hotel stay.',
      },
      {
        day: 'Day 2',
        title: 'Dharamshala to Kareri Village & Trek',
        body: 'Breakfast and check-out from hotel. Drive by cab to Kareri village / approved trek starting point, meet the local guide and trek to the designated campsite. Dinner and overnight camping.',
      },
      {
        day: 'Day 3',
        title: 'Kareri Lake Trek',
        body: 'Breakfast at campsite. Guided trek towards Kareri Lake (only if route access and permissions allow). Enjoy the lake and Dhauladhar mountain views, then return to the approved campsite for dinner and overnight camping.',
      },
      {
        day: 'Day 4',
        title: 'Return to Dharamshala',
        body: 'Breakfast at campsite and trek back to Kareri village. Cab transfer to Dharamshala and drop at Dharamshala bus stand / agreed point.',
      },
    ],
    arrivals: { weekday: 4, every: 7, months: [3, 4, 5, 8, 9, 10] },
  },
  {
    slug: 'kangra-5-devi-darshan',
    name: 'Kangra 5 Devi Darshan Yatra',
    tagline: 'Divine Himachal Pilgrimage • 5 Shakti temples',
    seasons: ['summer', 'monsoon', 'winter'],
    nights: 2,
    price: 7499,
    image: 'monasteryCourtyard',
    groupMax: 10,
    intensity: 'Gentle',
    summary: 'Visit five famous Shakti temples—Bajreshwari Devi, Chamunda Devi, Baglamukhi, Jwala Ji and Chintpurni Mata—with private cab travel and hotel stay. Rates: ₹10,499/person (2 pax), ₹7,999 (4–6 pax), ₹7,499 (7–10 pax).',
    highlights: [
      'Shri Bajreshwari Devi & Shri Chamunda Devi Temples, Kangra',
      'Shri Baglamukhi Temple (Bankhandi) & Shri Jwala Ji Temple',
      'Shri Chintpurni Mata Temple darshan in Una district',
    ],
    includes: [
      '2 nights hotel accommodation on twin / triple sharing basis',
      'Private cab for Dharamshala pickup, temple sightseeing & drop',
      'Breakfast and dinner at the hotel (2 breakfasts + 2 dinners)',
      'Driver allowance, fuel and parking for the itinerary',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Dharamshala Arrival & Kangra Darshan',
        body: 'Pickup from Dharamshala bus stand / agreed pickup point. Visit Shri Bajreshwari Devi Temple and Shri Chamunda Devi Temple in Kangra. Return to hotel in Dharamshala / nearby area for dinner and overnight stay.',
      },
      {
        day: 'Day 2',
        title: 'Baglamukhi & Jwala Ji Darshan',
        body: 'Breakfast at hotel. Drive to Bankhandi and visit Shri Baglamukhi Temple, then proceed to Jawalamukhi and visit Shri Jwala Ji Temple. Return to hotel for overnight stay.',
      },
      {
        day: 'Day 3',
        title: 'Chintpurni Darshan & Dharamshala Drop',
        body: 'Breakfast and check-out. Drive to Shri Chintpurni Mata Temple, Una district, for darshan. Return towards Dharamshala and drop at bus stand / agreed point.',
      },
    ],
    arrivals: { weekday: 5, every: 7, months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
  },
  {
    slug: 'snowline-trek-delhi',
    name: 'Snowline Trek – Dharamshala to Delhi',
    tagline: 'Triund • Snowline Point • Delhi Drop',
    seasons: ['summer'],
    nights: 3,
    price: 11999,
    image: 'triundSunset',
    groupMax: 10,
    intensity: 'Active',
    summary: 'Guided 3-night / 4-day mountain trek via Triund towards Snowline Point with camping and private cab transfer from Dharamshala to Delhi. Rates: ₹16,999/person (2 pax), ₹12,999 (4–6 pax), ₹11,999 (7–10 pax). Subject to winter restrictions.',
    highlights: [
      'Guided trek via Triund towards Snowline Point',
      '2 nights hotel in McLeod Ganj/Dharamshala + 1 night trek camp',
      'Private cab road transfer from Dharamshala to Delhi',
    ],
    includes: [
      '2 nights hotel accommodation in McLeod Ganj / Dharamshala',
      '1 night trek accommodation / camping (if approved & available)',
      'Dharamshala local transfers and local trek leader / guide',
      'Hotel breakfast & dinner; trek meals as per confirmed meal plan',
      'Dharamshala to Delhi road transfer as per group vehicle plan',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Dharamshala',
        body: 'Pickup at Dharamshala bus stand / agreed point, transfer to McLeod Ganj and hotel check-in. Explore McLeod Ganj market and nearby viewpoints, time permitting. Dinner and overnight stay at hotel.',
      },
      {
        day: 'Day 2',
        title: 'Triund to Snowline Point Trek',
        body: 'Breakfast and transfer to the trek starting point at Dharamkot / Gallu. Meet the local trek leader and trek via Triund towards Snowline Point (only if route is open and permissions are granted). Dinner and overnight stay at an approved campsite.',
      },
      {
        day: 'Day 3',
        title: 'Descend to Dharamshala',
        body: 'Breakfast at campsite. Enjoy mountain views and descend to the trailhead, then transfer back to McLeod Ganj / Dharamshala for dinner and overnight hotel stay.',
      },
      {
        day: 'Day 4',
        title: 'Dharamshala to Delhi Drop',
        body: 'Breakfast and hotel check-out. Private cab transfer from Dharamshala to Delhi, with drop at Delhi airport / railway station / agreed location.',
      },
    ],
    arrivals: { weekday: 4, every: 7, months: [3, 4, 5, 8, 9, 10] },
  },
  {
    slug: 'dharamshala-palampur',
    name: 'Dharamshala – Palampur',
    tagline: 'Monasteries, tea gardens & Kangra Valley',
    seasons: ['summer', 'monsoon', 'winter'],
    nights: 2,
    price: 4500,
    image: 'teaGarden',
    groupMax: 6,
    intensity: 'Gentle',
    summary: 'Explore Dharamshala and the green tea gardens of Palampur over 2 nights / 3 days, including Neugal Khad, Saurabh Van Vihar, Andretta and Baijnath Temple. Starting from ₹8,999 per couple.',
    highlights: [
      'Dalai Lama Temple, Bhagsunag Waterfall & St. John in the Wilderness',
      'Palampur tea gardens, Neugal Khad, Saurabh Van Vihar & Andretta',
      'Baijnath Temple visit on the return drive',
    ],
    includes: [
      '2 nights hotel accommodation (standard category, double sharing)',
      'Daily breakfast and dinner (MAP plan)',
      'Private cab for pickup, sightseeing and drop',
      'Driver allowance, fuel and applicable road taxes',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Dharamshala & Local Sightseeing',
        body: 'Pickup from Dharamshala / bus stand. Visit the Dalai Lama Temple (Tsuglagkhang), Bhagsunag Temple and Waterfall (subject to access), St. John in the Wilderness Church and McLeod Ganj market. Hotel check-in and overnight stay in Dharamshala.',
      },
      {
        day: 'Day 2',
        title: 'Dharamshala to Palampur Sightseeing',
        body: 'After breakfast, drive to Palampur. Enjoy the scenic tea gardens, visit Neugal Khad and Saurabh Van Vihar, and explore Andretta village if time permits. Hotel check-in in Palampur or nearby area, dinner and overnight stay.',
      },
      {
        day: 'Day 3',
        title: 'Baijnath Temple & Departure',
        body: 'After breakfast, visit Baijnath Temple (time permitting), then drive back towards Dharamshala and drop at Dharamshala bus stand / agreed point.',
      },
    ],
    arrivals: { weekday: 5, every: 7, months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
  },
  {
    slug: 'dharamshala-dalhousie',
    name: 'Dharamshala & Dalhousie',
    tagline: 'Mountains • Sightseeing • Khajjiar',
    seasons: ['summer', 'winter'],
    nights: 4,
    price: 10999,
    image: 'forestRoad',
    groupMax: 10,
    intensity: 'Gentle',
    summary: 'Four nights / five days discovering McLeod Ganj, Dharamshala, Dalhousie and the scenic landscapes of Khajjiar. Indicative rates: ₹15,499/person (2 pax), ₹11,999 (4–6 pax), ₹10,999 (7–10 pax).',
    highlights: [
      'McLeod Ganj, Dal Lake, Naddi viewpoint & Bhagsunag Waterfall',
      'Dalhousie Gandhi Chowk & Mall Road',
      'Khajjiar (Mini Switzerland of India) & Kalatop viewpoint',
    ],
    includes: [
      '4 nights hotel stay: 2 nights Dharamshala / McLeod Ganj + 2 nights Dalhousie',
      'Private cab for transfers, sightseeing and agreed pickup / drop point',
      'Breakfast and dinner at hotels (4 breakfasts + 4 dinners)',
      'Driver allowance, fuel and standard parking charges',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Dharamshala',
        body: 'Pickup from Dharamshala bus stand / agreed pickup point and transfer to hotel in Dharamshala or McLeod Ganj. Visit McLeod Ganj market and nearby viewpoints, time permitting. Dinner and overnight stay in Dharamshala.',
      },
      {
        day: 'Day 2',
        title: 'Dharamshala Local Sightseeing',
        body: 'Breakfast at hotel. Visit Dal Lake, St. John in the Wilderness Church and Bhagsunag Temple / Waterfall, plus Naddi viewpoint for Dhauladhar mountain views. Return to hotel for dinner and overnight stay.',
      },
      {
        day: 'Day 3',
        title: 'Dharamshala to Dalhousie',
        body: 'Breakfast and check-out. Drive to Dalhousie through scenic mountain roads. Hotel check-in, leisure time, and explore Gandhi Chowk / Mall Road. Dinner and overnight stay in Dalhousie.',
      },
      {
        day: 'Day 4',
        title: 'Khajjiar & Dalhousie Sightseeing',
        body: 'Breakfast at hotel. Visit Khajjiar (Mini Switzerland of India) and Kalatop area / viewpoint if access and time permit. Return to Dalhousie for dinner and overnight stay.',
      },
      {
        day: 'Day 5',
        title: 'Departure',
        body: 'Breakfast and hotel check-out. Short local visit if time permits, then drop at Dharamshala / agreed departure point as per the confirmed cab plan.',
      },
    ],
    arrivals: { weekday: 6, every: 7, months: [2, 3, 4, 5, 8, 9, 10, 11] },
  },
  {
    slug: 'indrahar-pass-trek',
    name: 'Indrahar Pass Trek',
    tagline: 'High-altitude Dhauladhar crossing • 4,350 m',
    seasons: ['summer'],
    nights: 4,
    price: 14999,
    image: 'indrahar',
    groupMax: 8,
    intensity: 'Active',
    summary: 'Challenging 4-night / 5-day high-altitude crossing from McLeod Ganj over Indrahar Pass (~4,350 m) via Triund, Laka Got, Lahesh Cave, Chhata and Kuarsi to Choli. Seasonal departures (May–Jun, Sep–Oct) subject to official clearance.',
    highlights: [
      'Cross Indrahar Pass (~4,350 m / 14,270 ft) in the Dhauladhar range',
      'Camp at Triund, Laka Got and Lahesh Cave',
      'Descend via Chhata and Kuarsi to Choli road head',
    ],
    includes: [
      'Dharamshala / McLeod Ganj pickup and return transfer',
      '1 night hotel/guesthouse stay in McLeod Ganj (sharing basis)',
      'Trek guide, group coordination and trek camping accommodation',
      'Meals during trek: breakfast, packed lunch and dinner',
      'Basic first-aid kit carried by the trek team',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Dharamshala / McLeod Ganj',
        body: 'Pickup from Dharamshala bus stand (or agreed point) and transfer to hotel/guesthouse. Trek briefing, document check and equipment check. Overnight stay in McLeod Ganj.',
      },
      {
        day: 'Day 2',
        title: 'McLeod Ganj to Triund and Laka Got',
        body: 'After breakfast, drive or walk to the trek starting point near Dharamkot/Gallu. Trek through forest trail to Triund, then continue towards Laka Got for acclimatisation. Dinner and overnight camping.',
      },
      {
        day: 'Day 3',
        title: 'Laka Got to Lahesh Cave',
        body: 'Trek gradually towards Lahesh Cave through rocky terrain with guide-led pace and rest breaks. Overnight camp/shelter at an authorised campsite.',
      },
      {
        day: 'Day 4',
        title: 'Lahesh Cave to Indrahar Pass, descend to Chhata / Kuarsi',
        body: 'Very early start if officially permitted and conditions are safe. Steep high-altitude ascent to Indrahar Pass (approx. 4,350 m), followed by descent towards Chhata and onward to the authorised overnight point near Kuarsi.',
      },
      {
        day: 'Day 5',
        title: 'Kuarsi to Choli and Return Transfer',
        body: 'Descend to the road head at Choli. Vehicle transfer towards Dharamshala / nearby agreed drop point.',
      },
    ],
    arrivals: { weekday: 4, every: 7, months: [4, 5, 8, 9] },
  },
  {
    slug: 'chandigarh-to-manali',
    name: 'Chandigarh to Manali',
    tagline: '2 Nights / 3 Days • Manali & Solang Valley',
    seasons: ['summer', 'winter'],
    nights: 2,
    price: 8499,
    image: 'manali',
    groupMax: 8,
    intensity: 'Gentle',
    summary: 'A 2-night / 3-day Manali getaway from Chandigarh with Hadimba Devi Temple, Vashisht, Old Manali, Mall Road and Solang Valley. Starting from ₹8,499/person (based on minimum 4 adults).',
    highlights: [
      'Scenic Chandigarh–Manali drive via Bilaspur, Sundernagar & Kullu',
      'Hadimba Devi Temple, Vashisht, Old Manali & Tibetan Monastery',
      'Solang Valley excursion',
    ],
    includes: [
      '2 nights hotel accommodation in Manali (standard category)',
      'Daily breakfast and dinner at the hotel (MAP plan)',
      'Private vehicle for Chandigarh pickup, Manali sightseeing & drop',
      'Driver allowance, fuel and vehicle parking (where applicable)',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Chandigarh Pickup & Manali Arrival',
        body: 'Pickup from Chandigarh and drive towards Manali via Bilaspur, Sundernagar, Mandi and Kullu. Check in to the hotel, enjoy evening leisure time at Mall Road, followed by dinner and overnight stay in Manali.',
      },
      {
        day: 'Day 2',
        title: 'Manali Local Sightseeing',
        body: 'After breakfast, visit Hadimba Devi Temple, Vashisht Temple, Old Manali, Club House and the Tibetan Monastery. Enjoy free time at Mall Road, dinner and overnight stay in Manali.',
      },
      {
        day: 'Day 3',
        title: 'Solang Valley & Chandigarh Drop',
        body: 'After breakfast, visit Solang Valley (subject to road, weather and local vehicle-access conditions). Later, drive back to Chandigarh and drop at the agreed location.',
      },
    ],
    arrivals: { weekday: 5, every: 7, months: [0, 1, 2, 3, 4, 5, 9, 10, 11] },
  },
  {
    slug: 'chandigarh-shimla-manali',
    name: 'Chandigarh – Shimla – Manali',
    tagline: '2 Nights Shimla • 3 Nights Manali • Private SUV',
    seasons: ['summer', 'winter'],
    nights: 5,
    price: 16250,
    image: 'snow',
    groupMax: 6,
    intensity: 'Gentle',
    summary: 'Complete 5-night / 6-day Himachal circuit covering Shimla, Kufri, Kullu Valley, Solang Valley and Manali in a private SUV. Estimated total ₹64,999 for 4 adults (approx. ₹16,250/person).',
    highlights: [
      'Shimla: Kufri, Green Valley, Mall Road, The Ridge & Christ Church',
      'Solang Valley (and Atal Tunnel/Sissu if permitted)',
      'Manali: Hadimba Devi Temple, Vashisht, Van Vihar & Old Manali',
    ],
    includes: [
      '5 nights hotel accommodation in 2 rooms (2N Shimla + 3N Manali)',
      'Breakfast and dinner at hotels (MAP plan)',
      'Private SUV for Chandigarh pickup, itinerary travel & drop',
      'Driver charges and fuel for the itinerary',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Chandigarh to Shimla',
        body: 'Pickup from Chandigarh and drive to Shimla. Hotel check-in and leisure time, followed by dinner and overnight stay in Shimla.',
      },
      {
        day: 'Day 2',
        title: 'Shimla & Kufri',
        body: 'Visit Kufri, Green Valley, Mall Road, The Ridge and Christ Church area, subject to time and local conditions. Dinner and overnight stay in Shimla.',
      },
      {
        day: 'Day 3',
        title: 'Shimla to Manali',
        body: 'After breakfast, check out and drive to Manali via Kullu Valley. Hotel check-in, dinner and overnight stay in Manali.',
      },
      {
        day: 'Day 4',
        title: 'Solang Valley',
        body: 'Visit Solang Valley and nearby viewpoints. Atal Tunnel / Sissu may be covered only if road, weather and local restrictions permit.',
      },
      {
        day: 'Day 5',
        title: 'Manali Local Sightseeing',
        body: 'Visit Hadimba Devi Temple, Vashisht, Van Vihar, Club House area and Old Manali. Evening free at Mall Road and overnight stay in Manali.',
      },
      {
        day: 'Day 6',
        title: 'Manali to Chandigarh',
        body: 'Breakfast, check out and drive to Chandigarh. Drop at the agreed point.',
      },
    ],
    arrivals: { weekday: 6, every: 7, months: [0, 1, 2, 3, 4, 5, 9, 10, 11] },
  },
]

export const ADD_ONS = [
  { id: 'taxi', name: 'Extra taxi day around Dharamshala', price: 3200, per: 'booking' },
  { id: 'airport', name: 'Pickup from Chandigarh airport or station', price: 5500, per: 'booking' },
  { id: 'permits', name: 'Spiti and Lahaul inner line permits', price: 600, per: 'guest' },
  { id: 'guide', name: 'Local trekking guide, full day', price: 2500, per: 'booking' },
] as const
export type AddOnId = (typeof ADD_ONS)[number]['id']

export const TESTIMONIALS = [
  {
    quote: 'Abhishek drove us from Chandigarh to Manali and back. He knew every tea stop and every landslide, and he called before we left to check the pass. We never once worried about the road.',
    name: 'Meera',
    from: 'Pune',
    retreat: 'Manali and Solang',
  },
  {
    quote: 'The Triund trek was the highlight of our year. The guide carried extra blankets, the food was hot, and the sunrise on the ridge was worth every step.',
    name: 'Rahul',
    from: 'Bengaluru',
    retreat: 'McLeodganj and Triund',
  },
  {
    quote: 'Six days in Spiti with my parents, who are not young travellers. The driver was patient, the homestays were warm and the permits were ready before we arrived.',
    name: 'Ananya',
    from: 'Delhi',
    retreat: 'Spiti valley circuit',
  },
  {
    quote: 'We booked only a taxi and ended up with a full plan for four days. The cottage in Kasol was clean, quiet and right by the river.',
    name: 'Daniel',
    from: 'London',
    retreat: 'Kasol and Parvati valley',
  },
]

export type Post = {
  slug: string
  title: string
  excerpt: string
  image: PhotoKey
  image2?: PhotoKey
  date: string
  minutes: number
  tag: 'Planning' | 'Seasons' | 'Roads' | 'Food'
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'plan-your-trip',
    title: 'Plan your Himachal trip without the guesswork',
    excerpt: 'Which months work, which passes are open, and how long the drives really take.',
    image: 'valleyRoad',
    image2: 'taxiCab',
    date: '2026-10-02',
    minutes: 7,
    tag: 'Planning',
    body: [
      'Most travellers try to see Manali, Dharamshala, Kasol and Spiti in one week. That is a lot of driving on hill roads where a hundred kilometres can take four hours. Pick two areas, or give the trip ten days.',
      'The season decides the route. From April to June the high passes open and Spiti is possible. July to September is monsoon: the valleys are green and beautiful, but landslides close roads without warning, so keep the plan flexible and stay off the high passes.',
      'From October the skies clear. November is cold and quiet. December to February brings snow around Solang and the Atal Tunnel; Spiti is closed but Lahaul is reachable through the tunnel. March is a good month for lower valleys.',
      'Book a cab with a hill driver rather than a self-drive car. A local driver knows which road is blocked, which tea stop is clean and where the permits are checked. It also means you can look out of the window instead of the road.',
      'Finally, keep one buffer day. Roads in the hills do close, and a buffer day turns a delay into an extra morning in the mountains.',
    ],
  },
  {
    slug: 'spiti-permits',
    title: 'Permits for Spiti and Lahaul: what you need',
    excerpt: 'Inner line permits, where to get them, and what to carry on the road.',
    image: 'moonPeak',
    image2: 'monasteryCourtyard',
    date: '2026-09-14',
    minutes: 4,
    tag: 'Planning',
    body: [
      'Indian citizens need an inner line permit for some parts of Spiti and Lahaul, and foreign nationals need one for the whole region. We arrange them for every guest on our Spiti and Lahaul trips, so you do not have to queue at the office.',
      'Carry a photo ID (Aadhaar, passport or driving licence) and two photocopies. Foreign guests should also carry their visa copy and two photographs.',
      'Permits are checked at checkpoints on the way in and out. Keep them in the car, and do not leave them in the hotel.',
      'The rules change with the season and with road repairs. Ask us a week before you travel and we will confirm what is open.',
    ],
  },
  {
    slug: 'monsoon-in-the-hills',
    title: 'The monsoon in the hills: what to expect',
    excerpt: 'Green valleys, full waterfalls and the one rule that keeps the trip safe.',
    image: 'rainStreet',
    image2: 'kasolCafe',
    date: '2026-08-28',
    minutes: 5,
    tag: 'Seasons',
    body: [
      'The monsoon runs from late June to September in Himachal. The hills turn deep green, the waterfalls run full and the cafés are quiet. It is our favourite time for Kasol and McLeodganj.',
      'The rule is simple: do not drive after dark and do not cross a running stream on the road. Landslides are common on the Manali–Leh and Spiti roads, and small rocks fall without warning.',
      'Plan short drives, check the weather each morning, and keep a day in hand. If the road is closed, we wait in a town with a good view of the rain and a hot kitchen.',
      'Carry a raincoat, quick-dry shoes and a dry bag for electronics. Leave the snow treks and high passes for another season.',
    ],
  },
  {
    slug: 'food-on-the-road',
    title: 'What to eat on a Himachal road trip',
    excerpt: 'Siddu, rajma chawal, Tibetan momos and the tea stalls worth stopping at.',
    image: 'chai',
    image2: 'triundSunset',
    date: '2026-07-19',
    minutes: 4,
    tag: 'Food',
    body: [
      'The best food on a hill road is often at a small dhaba with three tables and a hand-written menu. Ask the driver where he eats; ours have a list going back years.',
      'In Kullu and Manali, try siddu, a steamed bun with walnut or poppy paste, served with ghee. Rajma chawal in Mandi is a lunch worth timing the drive around.',
      'In McLeodganj the Tibetan kitchens serve momos, thukpa and tingmo. In Kasol the bakeries bake fresh bread and cakes every morning during the season.',
      'Stop for chai when you see a cluster of trucks. The tea is strong, the view is good and the price is fair.',
    ],
  },
]

export const FAQ = [
  { q: 'Where do you pick up from?', a: 'We pick up from Chandigarh airport, Chandigarh railway station, Delhi, Pathankot, Kullu airport and any hotel in Manali or Dharamshala. Tell us your arrival time and we meet you at the gate.' },
  { q: 'What cars do you have?', a: 'An Innova Crysta (six passengers with luggage), an Ertiga (four) and a Tempo Traveller (twelve). All are air-conditioned, insured and driven by a local hill driver.' },
  { q: 'Do I need a permit for Spiti or Lahaul?', a: 'Yes, Indian citizens need an inner line permit for parts of Spiti and Lahaul, and foreign guests need one for the whole region. We get them for every guest on our trips.' },
  { q: 'Are the trips safe for children and older parents?', a: 'Yes for the Manali, Kasol, McLeodganj and Atal Tunnel trips. The Spiti circuit and the Indrahar trek need good fitness. Tell us the ages and we will plan the route and the altitude gain slowly.' },
  { q: 'Can you plan only a taxi, without a full trip?', a: 'Yes. Most of our work is taxi only: airport transfers, day trips to Solang and Kullu, and multi-day routes. Send your dates and we will quote the cab.' },
  { q: 'What is the payment and cancellation policy?', a: 'We hold your booking with a 25% advance. Cancel more than 15 days before the start for a full refund of the advance; within 15 days, we refund what we can recover from the hotels.' },
]

export const ABOUT = {
  eyebrow: 'About us',
  title: 'A Dharamshala family that drives, guides and hosts',
  intro:
    'Abhishek Kumar started with one white Innova and a phone in 2013. Today he runs four mountain cabs, a small office near Mall Road and a trusted circle of homestays and trek guides across Himachal.',
  storyEyebrow: 'Since 2013',
  storyTitle: 'How it started',
  story: [
    'Abhishek grew up in the Kangra valley, learned to read mountain weather on the Mandi road and spent his twenties driving travellers between Chandigarh and Dharamshala. He knew which dhabas kept fresh dal at midnight, which bends iced over in January and which drivers never rushed a hill.',
    'Before long, guests stopped asking only for a pickup. They wanted a quiet room by the Beas, a local guide for the Triund ridge and help with Spiti inner-line permits. So he brought together a small team of drivers, trek leaders and hosts—all from Himachal, all paid fairly year-round, not just in peak summer.',
    'The rule has never changed: a clean car that arrives fifteen minutes early, a driver whose name you remember, and an itinerary with enough breathing room to stop for masala chai when the clouds lift.',
  ],
  storyQuote: {
    text: '“In the hills, a good trip isn’t about ticking off viewpoints. It’s having someone at the wheel who knows when to push on and when to pull over for the sunset.”',
    attribution: 'Abhishek Kumar, Founder',
  },
  polaroids: [
    { name: 'teaGarden' as const, caption: 'Kangra tea gardens, early morning', tilt: -3 },
    { name: 'monastery' as const, caption: 'Quiet lanes above McLeodganj', tilt: 5 },
  ],
  valuesEyebrow: 'How we work',
  valuesTitle: 'What we care about',
  valuesIntro: 'Three promises we keep on every cab transfer, trek and multi-day route.',
  values: [
    {
      number: '01',
      title: 'Hill-born drivers',
      body: 'Every driver lives in Himachal and rests at home between trips. They know the hairpins, the landslide diversions and the snow chains—no tired overnight highway shifts.',
    },
    {
      number: '02',
      title: 'One honest price',
      body: 'Your quote covers the cab, fuel, state taxes, tolls, parking and the driver’s food and stay. No surprise meter add-ons at the end of the week.',
    },
    {
      number: '03',
      title: 'Unrushed pacing',
      body: 'Private cabs and small groups of six to ten at most. You can linger at a monastery, add a waterfall detour or skip a crowded market without a tour-bus schedule.',
    },
  ],
  stats: [
    { value: 4, suffix: '', label: 'Cabs in our own fleet', detail: 'Innova Crysta & Dzire' },
    { value: 2013, suffix: '', label: 'First trip on the road', detail: 'Kangra to Chandigarh', plain: true },
    { value: 4.9, suffix: '★', label: 'Average traveller rating', detail: 'Across verified trips', decimals: 1 },
    { value: 3200, suffix: '+', label: 'Travellers driven safely', detail: 'Families, solo & trekkers' },
  ],
  galleryEyebrow: 'Across the valleys',
  galleryTitle: 'Where our routes go',
  gallery: [
    { name: 'monasteryCourtyard' as const, caption: 'McLeodganj — prayer flags & morning chants' },
    { name: 'naddi' as const, caption: 'Naddi ridge — chai above the Kangra valley' },
    { name: 'dhauladhar' as const, caption: 'Dhauladhar — basecamp under the snow wall' },
  ],
  teamEyebrow: 'The people',
  teamTitle: 'Meet the local team',
  teamIntro: 'Everyone here lives in Himachal all year. When you call or step out of the station, one of us is on the other end.',
  team: [
    {
      name: 'Abhishek Kumar',
      role: 'Founder & trip planner',
      base: 'Dharamshala',
      since: 'Since 2013',
      bio: 'Plans every custom route, vets every homestay personally and answers the phone from 7 am to 10 pm.',
    },
    {
      name: 'Tenzin Norbu',
      role: 'Senior trek guide',
      base: 'McLeodganj',
      since: 'Since 2016',
      bio: 'Leads Triund, Indrahar Pass and Spiti walks. Knows every ridge trail, shepherd hut and monastery story.',
    },
    {
      name: 'Sunil Thakur',
      role: 'Head hill driver',
      base: 'Kullu – Manali',
      since: 'Since 2015',
      bio: 'Twelve winters driving Atal Tunnel, Rohtang and Kinnaur roads. Calm on hairpins, first to spot black ice.',
    },
    {
      name: 'Karan Dogra',
      role: 'Fleet & bookings',
      base: 'Model Town',
      since: 'Since 2019',
      bio: 'Keeps the cabs spotless, coordinates Chandigarh and Delhi pickups and handles permits before you land.',
    },
  ],
  cta: {
    eyebrow: 'Plan with us',
    title: 'Tell us where you want to wake up',
    body: 'Share your dates, group size and pace. Abhishek replies within a day with a clear route, stay options and a single all-inclusive price.',
  },
}

export const CONTACT_TOPICS = ['Plan a trip', 'Book a taxi', 'Trek or tour booking', 'Group or corporate travel', 'Something else'] as const

export const FOOTER = {
  blurb: 'Himalayan trips, treks and taxi service from Dharamshala, run by Abhishek Kumar and a small local team.',
  columns: [
    {
      title: 'Travel',
      links: [
        { label: 'Trips', to: '/retreats' },
        { label: 'Taxi & stays', to: '/stay' },
        { label: 'Things to do', to: '/activities' },
        { label: 'My trips', to: '/trips' },
      ],
    },
    {
      title: 'About',
      links: [
        { label: 'Our story', to: '/about' },
        { label: 'Travel notes', to: '/journal' },
        { label: 'Contact', to: '/contact' },
        { label: 'Style guide', to: '/styleguide' },
      ],
    },
  ],
  contactTitle: 'Talk to us',
  newsletterTitle: 'Notes from the hills',
  newsletterBody: 'One email a season with open routes, road conditions and quiet dates.',
  legal: 'Himalayan Trip & Taxi is a demo site for Abhishek Kumar.',
}
