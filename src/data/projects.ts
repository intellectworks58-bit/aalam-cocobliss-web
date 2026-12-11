export type ProjectId = "aalam" | "coco-bliss";

export interface BrochureSpread {
  page: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface ProjectSummary {
  id: ProjectId;
  name: string;
  tagline: string;
  subTagline: string;
  location: string;
  scaleLabel: string;
  plotSummary: string;
  reraOrWebsite: string;
  brochurePdfUrl: string;
  brochureFilename: string;
  heroImage: string;
  secondaryImage: string;
  logoImage: string;
  route: string;
  highlights: string[];
  spreads: BrochureSpread[];
}

export const PROJECTS: Record<ProjectId, ProjectSummary> = {
  aalam: {
    id: "aalam",
    name: "AALAM",
    tagline: "Resorts & Villas • Wellness Retreat",
    subTagline: "Where Families Grow Together",
    location: "Anaikatti · Western Ghats",
    scaleLabel: "33 Acres · Verdant Sanctuary",
    plotSummary: "147 Residential Villa Plots (3,444 – 6,628 Sq.Ft) + 9 Recreational Zones",
    reraOrWebsite: "www.aalamworld.com",
    brochurePdfUrl: "/brochures/aalam-brochure.pdf",
    brochureFilename: "Print_Brochure_Aalam.pdf",
    heroImage: "/images/banners/aalam-gateway-hero.jpg",
    secondaryImage: "/images/banners/aalam-courtyard-villa.jpg",
    logoImage: "/images/aalam/crops/crest.jpg",
    route: "/aalam",
    highlights: [
      "33-acre gated wellness retreat nestled in Anaikatti",
      "Managed Rental Program: You Own · We Manage · We Share",
      "147 plots (~7.9 to 15.2 cents) with 9 dedicated recreational zones",
      "Silent e-buggies, EV charging, Herbal Deck & Infinity Valley Pool",
    ],
    spreads: [
      { page: 1, title: "Cover & Philosophy", subtitle: "Aalam Resorts & Villas · Our Roots: Coco Bliss", image: "/images/aalam/spread-01.jpg" },
      { page: 2, title: "The Western Ghats – Hidden Crown", subtitle: "Riverfront valley & misty mountain panorama", image: "/images/aalam/spread-02.jpg" },
      { page: 3, title: "An Exclusive Premium Community", subtitle: "33 acres of nature, luxury & sustainability", image: "/images/aalam/spread-03.jpg" },
      { page: 4, title: "Why We Named AALAM?", subtitle: "Banyan heritage & intergenerational belonging", image: "/images/aalam/spread-04.jpg" },
      { page: 5, title: "A Lifestyle That Pays You Back", subtitle: "Managed Rental Program · Dual Benefit", image: "/images/aalam/spread-05.jpg" },
      { page: 6, title: "Signature Amenities & Features", subtitle: "10 resort privileges including Infinity Deck & EV", image: "/images/aalam/spread-06.jpg" },
      { page: 7, title: "Recreational & Adventure Facilities", subtitle: "Turf, Pickleball, Mini Theatre & Banyan Swings", image: "/images/aalam/spread-07.jpg" },
      { page: 8, title: "Wellness, Eco-Living & Security", subtitle: "Spa, Yoga, Plastic-Free Living & Biometric Access", image: "/images/aalam/spread-08.jpg" },
      { page: 9, title: "Functional Spaces & Master Aerial", subtitle: "Banquet, Conference Hall & Co-Working Lounge", image: "/images/aalam/spread-09.jpg" },
      { page: 10, title: "Master Layout Map & 147-Plot Plan", subtitle: "Full survey dimensions from Plot 1 to 147", image: "/images/aalam/spread-10.jpg" },
    ],
  },
  "coco-bliss": {
    id: "coco-bliss",
    name: "Coco Bliss",
    tagline: "EcoSerenity Villas & Plots",
    subTagline: "Mindful Living, Redefined",
    location: "Anaikatti, Coimbatore (Kerala Border)",
    scaleLabel: "RERA: K-RERA/PRJ/PKD/132/2025",
    plotSummary: "151 Residential Plots (Block A1–A73 & Block B1–B78 · 1,845 – 5,605 Sq.Ft)",
    reraOrWebsite: "K-RERA/PRJ/PKD/132/2025",
    brochurePdfUrl: "/brochures/coco-bliss-brochure.pdf",
    brochureFilename: "Coco_Bliss_Brochure.pdf",
    heroImage: "/images/banners/coco-clubhouse-twilight.jpg",
    secondaryImage: "/images/banners/coco-luxury-villa.jpg",
    logoImage: "/images/coco-bliss/crops/logo.jpg",
    route: "/coco-bliss",
    highlights: [
      "Kerala RERA registered community (K-RERA/PRJ/PKD/132/2025)",
      "Plastic-Free Zone with Solar Street Lights & Automated Irrigation",
      "Club House, Sparkling Swimming Pool & 11+ lifestyle amenities",
      "151 villa plots across Blocks A & B with 9m internal roads",
    ],
    spreads: [
      { page: 1, title: "Cover & Eco Commitments", subtitle: "EcoSerenity Villas & Plots · RERA Registered", image: "/images/coco-bliss/spread-01.jpg" },
      { page: 2, title: "A Premium Residential Experience", subtitle: "Signature stone archway & 3D community plan", image: "/images/coco-bliss/spread-02.jpg" },
      { page: 3, title: "Why Anaikatti?", subtitle: "Palm groves, cool climate & appreciating value", image: "/images/coco-bliss/spread-03.jpg" },
      { page: 4, title: "The Club House Sanctuary", subtitle: "Terracotta pavilion for spa, calm & gatherings", image: "/images/coco-bliss/spread-04.jpg" },
      { page: 5, title: "Panoramic Swimming Pool", subtitle: "Sunlit deck surrounded by landscaped greens", image: "/images/coco-bliss/spread-05.jpg" },
      { page: 6, title: "Luxury Villas & Rental Income", subtitle: "Crafted courtyard homes earning steady revenue", image: "/images/coco-bliss/spread-06.jpg" },
      { page: 7, title: "Amenities: Relaxation & Socializing", subtitle: "Spa, Meditation Hall, Mini Theatre & Party Lawn", image: "/images/coco-bliss/spread-07.jpg" },
      { page: 8, title: "Active Soul & Advanced Security", subtitle: "Gym, Turf Court, Face Recognition & App OTP Entry", image: "/images/coco-bliss/spread-08.jpg" },
      { page: 9, title: "Outdoor Turf & Children's Park", subtitle: "Manicured gardens, play zones & team courts", image: "/images/coco-bliss/spread-09.jpg" },
      { page: 10, title: "151-Plot Area Details & Layout Map", subtitle: "Blocks A & B dimensions with Recreation Areas I–III", image: "/images/coco-bliss/spread-10.jpg" },
    ],
  },
};

export const AALAM_CONTENT = {
  tamilTagline: "நீங்கள் வளர்கிறீர்கள், நாங்கள் வளர்கிறோம் - ஆலம் போல் ஒன்றாய் வளர்கிறோம்",
  tamilTranslation: "You grow, we grow — together we grow like the Banyan tree.",
  philosophyLines: [
    'AALAM means "World," and in this world, nobody grows Alone.',
    "Aalam Tree never grows alone.",
    "One root becomes a trunk.",
    "One trunk becomes branches.",
    "One branch drops a new root.",
    "Where the Tree shelters more Families, and More Memories.",
  ],
  westernGhatsQuote:
    "Encircled by the Western Ghats, Anaikatti — where every glance meets endless green, whispering hills, and serenity of beauty is just mesmerizing. Wake up where every breath feels pure. Anaikatti is not just a location, it is a feeling.",
  communityIntro:
    "Escape the Ordinary. Embrace the Extraordinary. Nestled within 33 acres of verdant paradise in Anaikatti, Aalam is an exclusive wellness retreat where opulence, comfort, and sustainability coexist. Featuring exquisitely designed villas and expansive recreational spaces, every corner is crafted to elevate your lifestyle.",
  rentalPillars: [
    {
      title: "YOU OWN",
      desc: "Hold registered ownership of your luxury retreat villa and scenic plot inside 33 acres of gated greens.",
    },
    {
      title: "WE MANAGE",
      desc: "Dedicated hospitality, upkeep, security, and curated guest bookings handled end-to-end by Aalam.",
    },
    {
      title: "WE SHARE",
      desc: "An equal partnership model built on trust — generating transparent passive rental income while you are away.",
    },
  ],
  dualBenefit: {
    soul: "Use your villa anytime you want — simply block your dates in advance. Come with family and live in misty mountains, forest views, and a serene wellness retreat.",
    wealth: "When you are away, your asset earns seamlessly through the Aalam Managed Rental Program.",
  },
  signatureAmenities: [
    { title: "Stunning Entrance Arch", desc: "A monumental green archway that opens into 33 acres of serenity." },
    { title: "Swimming Pool", desc: "An endless pool overlooking an endless valley." },
    { title: "Infinity Deck", desc: "Misty mornings and golden sunsets over the Ghats." },
    { title: "Inspiring Reception", desc: "Your journey into wellness begins the moment you arrive." },
    { title: "First Aid Room", desc: "Your health and family wellbeing, always prioritized." },
    { title: "Pantry / Restaurant", desc: "Your curated wellness kitchen, right beyond your villa." },
    { title: "Library", desc: "Escape into knowledge and calm inside our intimate reading lounge." },
    { title: "Herbal Deck", desc: "Botanical terrace infusing healing aromas into everyday living." },
    { title: "Car Water Wash", desc: "Thoughtful care and wash bay — a spa for your car too." },
    { title: "EV Charging Station", desc: "Drive by nature, powered sustainably by Aalam." },
  ],
  recreationalFacilities: [
    { title: "Turf Court", desc: "Where every match becomes a lasting memory." },
    { title: "Badminton Court", desc: "Your private smash zone amidst fresh hill air." },
    { title: "Pickle Ball", desc: "India's fastest growing sport — right at Aalam." },
    { title: "Cricket Net", desc: "Dedicated space to practice, play, and sharpen your game." },
    { title: "Party Lawn", desc: "Celebrate milestones under clear Western Ghats stars." },
    { title: "Cycling", desc: "Pedal across tree-lined avenues through paradise." },
    { title: "Rope Games & Obstacle Courses", desc: "Outdoor challenges building teamwork, confidence, and adventure." },
    { title: "Nature Walk", desc: "Scenic paths where every step is a story." },
    { title: "Mini Theatre", desc: "Big screen magic paired with private community charm." },
    { title: "Indoor Games", desc: "Chess, carrom, ludo, and lounges for kids and adults." },
    { title: "Children's Play Area", desc: "A safe, joyful outdoor space — complete with banyan tree swings." },
  ],
  wellnessFeatures: [
    {
      title: "Wellness Spa",
      desc: "Unwind with rejuvenating massages, facials, and botanical therapies balancing relaxation and vitality.",
    },
    {
      title: "Yoga Pavilion & Meditation Zones",
      desc: "Tranquil open-air pavilions woven into nature's embrace to reconnect with your inner calm.",
    },
    {
      title: "Gym",
      desc: "Elevate your workout with panoramic forest views, blending fitness and serenity in every rep.",
    },
  ],
  ecoLivingPoints: [
    "At Aalam, we don't just live near nature — we live with nature.",
    "The plastic-free breath across every avenue and courtyard.",
    "The tree that waters itself through smart ecological stewardship.",
    "Inside Aalam, you will only hear birds, wind, and your children's laughter.",
    "Move in silent e-buggies and electric vehicles — breathe in pure silence.",
  ],
  securityPromises: [
    { title: "The Aalam Fort Wall", desc: "Not just gated — thoroughly guarded." },
    { title: "The Unseen Shield", desc: "Fully secured perimeter solar electric fencing." },
    { title: "The Eye That Never Sleeps", desc: "24/7 intelligent CCTV surveillance across the estate." },
    { title: "Your Finger & Face Is Your Key", desc: "No keys to lose, no guards to wait for — your home recognizes you." },
  ],
  functionalSpaces: [
    {
      title: "Conference Hall",
      desc: "Professional space equipped with modern acoustics for executive retreats, seminars, and workshops.",
    },
    {
      title: "Banquet Hall",
      desc: "Host grand family weddings, celebrations, and formal gatherings in an expansive, versatile hall.",
    },
    {
      title: "Co-Working Space & Lounge",
      desc: "Work seamlessly amidst nature with collaborative worktables and a relaxing breakout lounge.",
    },
    {
      title: "Modest Driver Lounge Cum Dorm Stay",
      desc: "Thoughtful dormitory-style rest quarters ensuring visiting drivers stay comfortable and cared for.",
    },
  ],
};

export const COCO_BLISS_CONTENT = {
  ecoCommitments: [
    {
      title: "Plastic Free Zone",
      desc: "Committed to preserving the Anaikatti biosphere through a conscious, plastic-free campus.",
      image: "/images/coco-bliss/crops/palm-aerial.jpg",
      alt: "Coco Bliss palm canopy and green estate",
    },
    {
      title: "Solar Street Lights",
      desc: "Internal 9.00m avenues illuminated cleanly by solar-powered fixtures pairing safety with low impact.",
      image: "/images/coco-bliss/crops/gate.jpg",
      alt: "Coco Bliss landscaped entrance and internal avenue",
    },
    {
      title: "Automated Irrigation",
      desc: "The Future of Effortless Farming — smart water-conserving networks nurturing lush coconut & flora.",
      image: "/images/coco-bliss/crops/manicured-lawn.jpg",
      alt: "Coco Bliss landscaped lawn and tropical planting",
    },
  ],
  whyAnaikatti: [
    {
      title: "Nature's Masterpiece",
      desc: "Nestled in the Western Ghats with panoramic mountain silhouettes, lush palm valleys, and year-round cool weather.",
    },
    {
      title: "Ideal Location",
      desc: "Just a scenic short drive from Coimbatore — balancing secluded serenity with effortless urban access.",
    },
    {
      title: "Gateway to Attractions",
      desc: "Surrounded by forested hiking trails, wildlife corridors, and endless outdoor weekend escapes.",
    },
    {
      title: "Sustainable Living",
      desc: "Live green inside an eco-conscious gated sanctuary designed around fresh air and wellness.",
    },
    {
      title: "Appreciating Investment Value",
      desc: "Anaikatti is a rising destination in luxury retreat real estate, offering strong growth and enduring value.",
    },
  ],
  architecturalShowcases: [
    {
      title: "Club House",
      subtitle: "Luxury Woven With Wellness",
      desc: "Step into a terracotta-roofed sanctuary designed to nurture both body and mind — with spa therapies, calming social lounges, and timeless architecture.",
      image: "/images/banners/coco-clubhouse-twilight.jpg",
    },
    {
      title: "Swimming Pool",
      subtitle: "Panoramic Deck Serenity",
      desc: "Dive into a world of leisure as you unwind beside our sparkling timber-decked pool framed by lush tropical palms and mountain breezes.",
      image: "/images/banners/coco-pool-sanctuary.jpg",
    },
    {
      title: "Luxury Villas & Rental Income",
      subtitle: "Weekend Sanctuary & Revenue Asset",
      desc: "Discover craft-built villas with traditional sloped roofs and open pergolas — unwind on weekend retreats while generating steady rental income when away.",
      image: "/images/banners/coco-luxury-villa.jpg",
    },
  ],
  amenityGroups: [
    {
      category: "For the Ultimate Relaxation",
      items: [
        { num: "01", title: "Swimming Pool", desc: "Sparkling deck pool with panoramic green views.", image: "/images/coco-bliss/crops/swimming-pool.jpg", alt: "Coco Bliss timber deck swimming pool" },
        { num: "02", title: "Lavish SPA", desc: "Bespoke spa treatments crafted to refresh and rejuvenate body and mind.", image: "/images/coco-bliss/crops/clubhouse.jpg", alt: "Coco Bliss clubhouse and wellness setting" },
        { num: "03", title: "Meditation Hall", desc: "Quiet sanctuary designed to cultivate mindfulness and inner stillness.", image: "/images/coco-bliss/crops/garden-plaza.jpg", alt: "Quiet landscaped garden plaza at Coco Bliss" },
        { num: "04", title: "Yoga Pavilion", desc: "Peaceful pavilion amidst lush greenery for daily alignment.", image: "/images/coco-bliss/crops/villa-pergola.jpg", alt: "Shaded pergola surrounded by greenery" },
        { num: "05", title: "Library", desc: "Carefully curated reading lounge for inspiration and slow afternoons.", image: "/images/coco-bliss/crops/villa-veranda.jpg", alt: "Coco Bliss villa veranda framed by tropical palms" },
      ],
    },
    {
      category: "For Socializing & Entertainment",
      items: [
        { num: "06", title: "Mini Theatre", desc: "Intimate state-of-the-art screening lounge for family film nights.", image: "/images/banners/coco-clubhouse-twilight.jpg", alt: "Coco Bliss clubhouse at twilight" },
        { num: "07", title: "Grand Party Hall", desc: "Celebrate life's milestones with elegance in an expansive hall.", image: "/images/coco-bliss/crops/clubhouse.jpg", alt: "Coco Bliss clubhouse pavilion" },
        { num: "08", title: "Outdoor Party Lawn", desc: "Vast landscaped lawn ideal for starlit gatherings and festivities.", image: "/images/coco-bliss/crops/manicured-lawn.jpg", alt: "Open manicured lawn at Coco Bliss" },
        { num: "09", title: "Event & Conference Facilities", desc: "Sophisticated conference rooms for offsite workshops and retreats.", image: "/images/coco-bliss/crops/villa-pergola.jpg", alt: "Coco Bliss shaded pergola and gathering space" },
      ],
    },
    {
      category: "For the Active Soul",
      items: [
        { num: "10", title: "State-of-the-Art Gym", desc: "World-class fitness studio to energize daily workouts.", image: "/images/coco-bliss/crops/luxury-villa.jpg", alt: "Coco Bliss villa and landscaped grounds" },
        { num: "11", title: "Turf Court", desc: "Professional-grade outdoor turf court for football, badminton, and tournaments.", image: "/images/coco-bliss/crops/turf-court.jpg", alt: "Coco Bliss outdoor turf court" },
        { num: "12", title: "Indoor Games", desc: "Table tennis, board games, and lively indoor recreation for every age.", image: "/images/coco-bliss/crops/kids-park.jpg", alt: "Coco Bliss family recreation and play grounds" },
      ],
    },
  ],
  securityFeatures: [
    { title: "24/7 CCTV Surveillance", desc: "Round-the-clock monitoring systems safeguarding every avenue and perimeter." },
    { title: "24/7 Security", desc: "Dedicated trained security personnel ensuring peace of mind at all hours." },
    { title: "Face Recognition Entry", desc: "Exclusive biometric access ensuring only plot owners and approved guests enter." },
    { title: "App-Controlled Entry", desc: "Seamless smartphone app permitting verified visitors cleanly via instant OTP verification." },
  ],
};

export interface SiteGalleryPhoto {
  image: string;
  title: string;
  tag: string;
}

export const SITE_GALLERY_PHOTOS: SiteGalleryPhoto[] = [
  {
    image: "/images/site/site-gate-angle.jpg",
    title: "Laterite & Terracotta Grand Gateway Archway",
    tag: "Built Site Entrance",
  },
  {
    image: "/images/site/site-road-aerial.jpg",
    title: "Anaikatti Hill Approach & Gated Estate Compound",
    tag: "Aerial Approach",
  },
  {
    image: "/images/site/site-valley-panorama.jpg",
    title: "Coconut Palm Groves & Paved Layout Terraces",
    tag: "Drone Panorama",
  },
  {
    image: "/images/site/site-mist-grid.jpg",
    title: "Morning Mist Overlaid Plots & Internal Avenues",
    tag: "Highland Mist View",
  },
  {
    image: "/images/site/site-mist-bowl.jpg",
    title: "Forested Mountain Bowl Encompassing Every Plot",
    tag: "High-Altitude Aerial",
  },
  {
    image: "/images/site/site-gate-front.jpg",
    title: "Monumental Security Gate & Model Cottage Road",
    tag: "Gateway Architecture",
  },
  {
    image: "/images/site/site-villa-dusk.jpg",
    title: "Crafted Courtyard Villa Set Against Western Ghats Dusk",
    tag: "On-Site Residence",
  },
];
