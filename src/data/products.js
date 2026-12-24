// Completed software products (ERP / CRM) shown on /products.
// Screenshots: public/demos/products/<slug>.webp and public/demos/products/mobile/<slug>.webp,
// where <slug> is the Vercel subdomain without the "leo-" prefix.
// Same category ids as src/data/demos.js.

const p = (category, slug, industry, name, blurb) => ({
  category,
  slug,
  industry,
  name,
  blurb,
  kind: "software",
  url: `https://leo-${slug}.vercel.app/`,
  image: `/demos/products/${slug}.webp`,
  mobileImage: `/demos/products/mobile/${slug}.webp`,
  embed: true,
  soon: false,
});

export const products = [
  // Health & Fitness
  p("health", "hospitalmanagementerp", "Hospital", "LEO Hospital Management ERP", "Patients, OPD and IPD, billing, pharmacy and lab in one system."),
  p("health", "dentalclinicandpatientmanagemen", "Dental Clinic", "LEO Dental Clinic & Patient Management", "Appointments, treatment plans, patient records and billing."),
  p("health", "beautyparlourappointmentbilling", "Beauty Parlour", "LEO Beauty Parlour Appointment & Billing", "Bookings, services, staff and billing for a beauty studio."),
  p("health", "salonmembershipstaffmanagement", "Spa & Salon", "LEO Salon Membership & Staff Management", "Memberships, staff schedules and sales for salons and spas."),
  p("health", "gymmembershipfitnessmanagement", "Gym & Fitness", "LEO Gym Membership & Fitness ERP", "Members, plans, trainers, attendance and payments."),
  p("health", "yogaclasssubscriptionmanagement", "Yoga Centre", "LEO Yoga Class & Subscription Management", "Class schedules, subscriptions and student attendance."),

  // Education
  p("education", "schoolmanagement", "School", "LEO School360", "Admissions, attendance, fees, exams and parent updates."),
  p("education", "collegemanagement", "College", "LEO Campus360", "Departments, students, faculty, fees and examinations."),
  p("education", "preschoolparentcommunication", "Play School", "LEO LittleSteps360", "Daily updates and communication between preschool and parents."),
  p("education", "coachinginstitutemanagement", "Coaching Centre", "LEO EduCoach360", "Batches, students, fees, tests and performance tracking."),
  p("education", "onlineexaminationlearning", "Online Exams & Learning", "LEO LearnExam360", "Online tests, study material and learner progress."),
  p("education", "computertraininginstitute", "Computer Institute", "LEO TechAcademy360", "Courses, batches, students, certificates and fees."),

  // Travel & Food
  p("travel-food", "hotelpropertyandreservationmanagementsystem", "Hotel & Resort", "LEO Hotel Property & Reservation Management", "Rooms, reservations, front desk and billing."),
  p("travel-food", "travelagencyandtourbookingcrm", "Tours & Travels", "LEO Travel Agency & Tour Booking CRM", "Leads, itineraries, bookings and payments for travel agents."),
  p("travel-food", "restaurantposkitchenmanagement", "Restaurant", "LEO DineFlow360", "POS, tables, kitchen orders and inventory."),
  p("travel-food", "bakerybillingproductioninventory", "Bakery", "LEO Bakery Billing, Production & Inventory", "Billing, daily production and ingredient stock."),
  p("travel-food", "cateringorderandeventmanagement", "Catering Service", "LEO Catering ERP", "Event orders, menus, staff and costing."),

  // Events & Media
  p("events", "weddingplanningvendormanagement", "Wedding Planner", "LEO Wedding Planning & Vendor CRM", "Clients, vendors, budgets and timelines for every wedding."),
  p("events", "marriagehallbookingbillingsystem", "Marriage Hall", "LEO Marriage Hall Booking & Billing", "Date bookings, advances, billing and the hall calendar."),
  p("events", "eventplanningresourcemanagement", "Event Management", "LEO Event Planning & Resource ERP", "Events, vendors, crew and equipment in one place."),
  p("events", "photographybookingclientgallery", "Photography Studio", "LEO Photography Booking & Client Gallery", "Bookings, shoots, deliveries and private client galleries."),
  p("events", "filmproductionartistmanagement", "Film Production", "LEO Film Production & Artist ERP", "Projects, schedules, artists and production budgets."),

  // Property & Construction
  p("property", "realestatepropertyleadmanagement", "Real Estate", "LEO Real Estate Property & Lead CRM", "Listings, enquiries, site visits and deal tracking."),
  p("property", "constructionprojectmanagementerp", "Construction Company", "LEO Construction Project Management ERP", "Projects, budgets, contractors and progress reports."),
  p("property", "civilengineeringsitelabourmater", "Civil Engineering", "LEO Civil Site Manager", "Sites, labour, materials and daily progress."),
  p("property", "interiordesignprojectquotation", "Interior Design", "LEO Interior Design Project & Quotation", "Quotations, design projects, vendors and client approvals."),
  p("property", "architectureprojectclientmanagem", "Architecture Firm", "LEO ArchStudio", "Projects, drawings, clients and billing milestones."),

  // Retail
  p("retail", "jewellerybillingstockmanagement", "Jewellery Shop", "LEO Jewellery Billing & Stock", "Gold-rate billing, stock, schemes and customers."),
  p("retail", "furnitureinventorycustomorder", "Furniture Store", "LEO Furniture Inventory & Custom Orders", "Stock, custom orders, delivery and invoices."),
  p("retail", "ai-poweredelectronicsmobileshop", "Electronics & Mobile Shop", "LEO Smart Retail", "AI-assisted billing, stock and repairs for electronics shops."),

  // Automotive & Transport
  p("automotive", "automobiledealershipmanagementcrm", "Automobile Dealer", "LEO AutoDrive", "Leads, test drives, stock, sales and service."),
  p("automotive", "usedvehicleinventorysalesmanagent", "Used Car Dealer", "LEO AutoVault", "Pre-owned inventory, enquiries, valuations and sales."),
  p("automotive", "drivingschoolstudentscheduling", "Driving School", "LEO DriveAcademy", "Students, instructors, vehicles and lesson scheduling."),
  p("automotive", "taxibookingandfleetmanagement", "Cab Service", "LEO Taxi Booking & Fleet Management", "Bookings, drivers, vehicles and trip billing."),
  p("automotive", "packersmoversbookingquotation", "Packers & Movers", "LEO MoveCraft", "Move quotations, bookings, crews and vehicles."),
  p("automotive", "logisticstransportmanagementerp", "Logistics", "LEO FreightFlow", "Consignments, fleet, routes and freight billing."),

  // Manufacturing
  p("manufacturing", "textileproductioninventoryerp", "Textile Manufacturer", "LEO Textile Production & Inventory ERP", "Production runs, fabric stock and orders."),
  p("manufacturing", "garmentmanufacturingordermanagement", "Garment Manufacturer", "LEO Garment Manufacturing & Order ERP", "Buyer orders, cutting, stitching and dispatch."),
  p("manufacturing", "industrialmanufacturingproduction", "Industrial Manufacturing", "LEO Industrial Manufacturing & Production ERP", "Work orders, machines, quality and inventory."),
  p("manufacturing", "agriculturalmachinerysalesservice", "Agricultural Equipment", "LEO Agricultural Machinery Sales & Service ERP", "Machinery sales, spares and service jobs."),

  // Home Services
  p("home-services", "solarinstallationprojectmanagement", "Solar Energy", "LEO Solar Installation & Project CRM", "Surveys, quotes, installations and maintenance."),
  p("home-services", "cctvinstallationservicemaintenance", "CCTV & Security", "LEO CCTV Installation & Service CRM", "Installations, service calls and maintenance contracts."),
  p("home-services", "acfieldserviceamcmanagement", "AC Service", "LEO ClimateCare", "Field service jobs, technicians and AMC renewals."),
  p("home-services", "waterpurifierserviceamcmanagement", "RO Water Purifier", "LEO Water Purifier Service & AMC", "Service visits, filter changes and AMC tracking."),

  // Business & Community
  p("business", "it-projectemployeeclientmanagement", "IT Company", "LEO IT Project, Employee & Client ERP", "Projects, timesheets, employees and client billing."),
  p("business", "digitalmarketingcampaignclient", "Digital Marketing", "LEO Digital Marketing Campaign & Client Manager", "Campaigns, client reporting and task workflow."),
  p("business", "applicanttrackingrecruitmentmanagement", "Recruitment Agency", "LEO Applicant Tracking & Recruitment", "Job openings, candidates, interviews and placements."),
  p("business", "charteredaccountantclientcompliance", "Chartered Accountant", "LEO CA Practice Manager", "Clients, filing deadlines, compliance and billing."),
  p("business", "ngodonationvolunteerbeneficiary", "Foundation / NGO", "LEO NGO Manager", "Donations, volunteers, beneficiaries and programmes."),
  p("business", "templeadministrationdonationpooja", "Temple & Spiritual", "LEO Temple ERP", "Donations, pooja bookings and temple administration."),
];
