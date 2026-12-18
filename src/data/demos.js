// Industry demo websites shown on /demo.
//
// To add a demo: add one `d(...)` line below and put its screenshots at
//   public/demos/<slug>.webp         (desktop, 1008x630)
//   public/demos/mobile/<slug>.webp  (mobile, 585x1266)
// where <slug> is the Vercel subdomain without the "leo-" prefix.
//
// embed: false -> the site sends X-Frame-Options, so it can't be previewed
//                 inside our page and opens in a new tab instead.
// soon: true   -> not deployed yet; shown as "Coming soon".

const d = (category, slug, industry, name, blurb, opts = {}) => ({
  category,
  slug,
  industry,
  name,
  blurb,
  url: `https://leo-${slug}.vercel.app/`,
  image: `/demos/${slug}.webp`,
  mobileImage: `/demos/mobile/${slug}.webp`,
  embed: true,
  soon: false,
  ...opts,
});

const noEmbed = { embed: false };

export const DEMO_CATEGORIES = [
  { id: "health", label: "Health & Fitness" },
  { id: "education", label: "Education" },
  { id: "travel-food", label: "Travel & Food" },
  { id: "events", label: "Events & Media" },
  { id: "property", label: "Property & Construction" },
  { id: "retail", label: "Retail" },
  { id: "automotive", label: "Automotive & Transport" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "home-services", label: "Home Services" },
  { id: "business", label: "Business & Community" },
];

export const demos = [
  // Health & Fitness
  d("health", "hospital", "Hospital", "LEO Hospital", "Departments, doctors and patient guidance for a multispeciality hospital."),
  d("health", "dentalclinics", "Dental Clinic", "LEO Dental", "Treatments, dentists and smile gallery for a modern dental practice."),
  d("health", "beautyparlours", "Beauty Parlour", "LEO Beauty Studio", "Bridal makeup, hair styling and nail art with a lookbook feel."),
  d("health", "spasandsalons", "Spa & Salon", "LEO Spa & Salon", "Spa experiences, unisex salon services and packages."),
  d("health", "gymsandfitnesscentres", "Gym & Fitness", "LEO Fitness", "Training programmes, facilities, coaches and memberships.", noEmbed),
  d("health", "yogacentres", "Yoga Centre", "LEO Yoga", "Yoga styles, meditation, class schedules and instructors.", noEmbed),

  // Education
  d("education", "schools", "School", "LEO International School", "Academics, campus life and admissions for a school."),
  d("education", "colleges", "College", "LEO College", "Academic programmes, research, careers and admissions.", noEmbed),
  d("education", "playschools", "Play School", "LEO Play School", "A bright, playful site for preschool and early learning."),
  d("education", "coachingcenters", "Coaching Centre", "LEO Coaching Academy", "Competitive exam courses, batches and study resources.", noEmbed),
  d("education", "ias-tnpsc-academies", "IAS / TNPSC Academy", "LEO IAS & TNPSC Academy", "UPSC and TNPSC preparation with courses and current affairs."),
  d("education", "computer-training-institution", "Computer Institute", "LEO Computer Academy", "Computer, software and digital skills training courses."),

  // Travel & Food
  d("travel-food", "hotelsandresorts", "Hotel & Resort", "LEO Resorts", "Rooms, dining, experiences and a booking enquiry bar."),
  d("travel-food", "toursandtravels", "Tours & Travels", "LEO Travels", "Destinations, tour packages and travel experiences."),
  d("travel-food", "restaurants", "Restaurant", "LEO Restaurant", "Menu, signature dishes and table reservations.", noEmbed),
  d("travel-food", "cateringservice", "Catering Service", "LEO Catering Services", "Wedding, corporate and traditional event catering menus.", noEmbed),
  d("travel-food", "bakeries", "Bakery", "LEO Bakery", "Cakes, breads and pastries with a custom cake studio.", noEmbed),

  // Events & Media
  d("events", "weddingplanners", "Wedding Planner", "LEO Weddings", "Bespoke and destination wedding planning with a portfolio."),
  d("events", "marriagehalls", "Marriage Hall", "LEO Marriage Halls", "Venues, facilities, gallery and venue visit requests.", noEmbed),
  d("events", "eventmanagementcompanies", "Event Management", "LEO Events", "Corporate events, exhibitions and brand activations."),
  d("events", "photographers", "Photography Studio", "LEO Studios", "Wedding, portrait and commercial photography showcase.", noEmbed),
  d("events", "filmproductioncompanies", "Film Production", "LEO Film Productions", "A cinematic site for films, studio and talent.", noEmbed),

  // Property & Construction
  d("property", "real-estate-agencies", "Real Estate", "LEO Properties", "Premium property listings, locations and site visits."),
  d("property", "construction-companies", "Construction Company", "LEO Constructions", "Projects, services and packages for a builder."),
  d("property", "civil-engineers", "Civil Engineering", "LEO Civil Engineers", "Structural and infrastructure consultancy with case studies."),
  d("property", "interior-designer", "Interior Design", "LEO Interiors", "Elegant spaces, projects and design services."),
  d("property", "architects", "Architecture Firm", "LEO Architects", "An editorial portfolio for an architecture studio."),

  // Retail
  d("retail", "jewelleryshops", "Jewellery Shop", "LEO Jewellers", "Gold, diamond and bridal jewellery collections.", noEmbed),
  d("retail", "furnitureshops", "Furniture Store", "LEO Furniture", "Furniture by room, collections and custom pieces.", noEmbed),
  d("retail", "electronicsshops", "Electronics Store", "LEO Electronics", "Electronics, appliances and smart living catalogue."),
  d("retail", "mobileshop", "Mobile Shop", "LEO Mobile Shop", "Smartphones, accessories and express repair portal."),

  // Automotive & Transport
  d("automotive", "automobiledealers", "Automobile Dealer", "LEO Motors", "New vehicle line-up with test drive booking.", noEmbed),
  d("automotive", "usedcardealers", "Used Car Dealer", "LEO Pre-Owned Cars", "Browse, compare and sell pre-owned cars.", noEmbed),
  d("automotive", "drivingschools", "Driving School", "LEO Driving School", "Driving courses, road safety and learning process.", noEmbed),
  d("automotive", "cabs", "Cab Service", "LEO Cabs", "Fleet, popular routes and ride booking."),
  d("automotive", "packersandmovers", "Packers & Movers", "LEO Packers & Movers", "Home shifting and relocation with moving quotes."),
  d("automotive", "logisticscompanies", "Logistics", "LEO Logistics", "Road freight, warehousing and supply chain services."),

  // Manufacturing
  d("manufacturing", "textilemanufacturers", "Textile Manufacturer", "LEO Textile Industries", "Fabrics, manufacturing capability and bulk enquiries."),
  d("manufacturing", "garmentmanufacturers", "Garment Manufacturer", "LEO Garments", "Apparel and private-label production showcase."),
  d("manufacturing", "industrialmachinerymanufacturers", "Industrial Machinery", "LEO Industrial", "Machinery, precision engineering and automation."),
  d("manufacturing", "agriculturalequipmentdealers", "Agricultural Equipment", "LEO Agro", "Tractors, implements and farm equipment dealership."),

  // Home Services
  d("home-services", "solarpanelcompanies", "Solar Energy", "LEO Solar Energy", "Rooftop solar solutions, projects and consultation."),
  d("home-services", "cctvinstallationcompanies", "CCTV & Security", "LEO CCTV & Security", "CCTV installation and electronic security solutions."),
  d("home-services", "acservicecompanies", "AC Service", "LEO AC Services", "AC installation, servicing and repair. Demo on the way.", { soon: true, embed: false }),
  d("home-services", "rowaterpurifierdealers", "RO Water Purifier", "LEO Aqua", "Purifiers, commercial systems and service requests."),

  // Business & Community
  d("business", "itcompanies", "IT Company", "LEO Technologies", "Software, AI and digital transformation services.", noEmbed),
  d("business", "digitalmarketingagencies", "Digital Marketing", "LEO Digital", "A bold agency site for marketing and brand strategy."),
  d("business", "recruitmentagencies", "Recruitment Agency", "LEO Talent", "Hiring solutions and career opportunities.", noEmbed),
  d("business", "charteredaccountants", "Chartered Accountant", "LEO Advisory", "Accounting, taxation and business advisory.", noEmbed),
  d("business", "templesspiritualorganizations", "Temple & Spiritual", "LEO Spiritual Centre", "Darshan, pooja, festivals and spiritual learning.", noEmbed),
  d("business", "foundations", "Foundation / NGO", "LEO Foundation", "Programmes, impact and ways to get involved."),
];

export const liveDemos = demos.filter((demo) => !demo.soon);
