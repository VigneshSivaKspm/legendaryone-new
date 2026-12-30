# Handover: Legendary One website (30 Dec 2026)

Stack: Vite + React + Tailwind + react-router. Windows. Build check: `npx vite build` (delete `dist/` after).

## The task

Portfolio section: list projects **new to old**, and add every project from Vercel.

**Client's rule:** NO YouPeak, NO VK-related, NO demo projects. **Add everything else.** Don't ask again.

## Where things stand

- Home page: tech chips, "Client growth" card and black terminal card removed. **Not committed**
  (`src/components/effects/HeroDecor.jsx`).
- Portfolio sorted by year, newest first. **Not committed** (`src/pages/Projects.jsx`).
- Screenshots ready in `handover-shots/`. **No new project has been added to the portfolio yet.**
- Earlier work (`/demo`, `/products`, Shalini / VKS / YouPeak Technologies / Youpeaktube removal) is committed.

## Steps to finish

1. For each row in "ADD THESE", copy `handover-shots/<shot>.webp` to `public/projects/gh/` and add an entry to
   `src/data/githubProjects.js`:
   `{ year, date, title, desc, categories: ["Websites" | "Web Apps" | "E-commerce"], link, image, tech, status: "Live" }`
2. Add `date: "YYYY-MM-DD"` to existing entries (match link host against `aliases` in
   `handover-shots/vercel-list.json`) and sort `allProjects` in `Projects.jsx` by `date` descending. Client sites
   with no Vercel project fall back to `year`.
3. **Remove the demo entries already on the portfolio:** `cake-shop-demo-stage`, `resturent-hotel-demo-stage`
   (Maison Bloom, Aurelia Fine Dining).
4. Use the real domains for existing links: `www.dsrcivilconstructions.in`, `www.muthuelectricals.in`,
   `www.janikequipment.com`.
5. Don't guess `tech`. Build, screenshot `/projects`, show the client before committing.
6. Delete `handover-shots/` afterwards. Never commit it.

## ADD THESE (43)

| Date | Title | Link | Shot |
|---|---|---|---|
| 2026-12-21 | ScriptaMath | https://scriptmath.vercel.app | scriptmath |
| 2026-12-18 | Mobile Shop WhatsApp Automation | https://mobileshop-whatsapp-automation.vercel.app | mobileshop-whatsapp-automation |
| 2026-12-14 | LearnMate AI Teacher | https://ai-teacher-beta-red.vercel.app | ai-teacher-beta-red |
| 2026-12-14 | Cab & Group Travel | https://cab-booking-flax.vercel.app | cab-booking-flax |
| 2026-12-14 | Grand Elite Hotel Institute ERP | https://hotel-institute.vercel.app | hotel-institute |
| 2026-12-14 | Vidhai Robotics | https://vidhairobotics.vercel.app | vidhairobotics |
| 2026-12-14 | BuildOne Construction App | https://civil-engineer-app.vercel.app | civil-engineer-app |
| 2026-12-14 | Grand Elite Hotel Dashboard | https://hotel-manegement-web-dashboard.vercel.app | hotel-manegement-web-dashboard |
| 2026-12-12 | Vibe Media Networks | https://www.vibemedianetworks.in | www.vibemedianetworks.in |
| 2026-12-12 | Tamil Nadu Business Directory (compare with the listed "Business Tamil Nadu") | https://tamilnadu-bussines.vercel.app | tamilnadu-bussines |
| 2026-12-11 | SI Coin | https://www.sicoinx.com | www.sicoinx.com |
| 2026-12-02 | Temple India | https://temple-india.vercel.app | temple-india |
| 2026-11-21 | VandiGO | https://vandi-go.vercel.app | vandi-go |
| 2026-11-21 | VandiGO Driver App | https://valanvandigo-driver.vercel.app | valanvandigo-driver |
| 2026-11-21 | VandiGO Admin Panel (admin) | https://vandigoadmin.vercel.app | vandigoadmin |
| 2026-11-11 | POEAGE HUB Store | https://poeage-hub-user.vercel.app | poeage-hub-user |
| 2026-11-11 | POEAGE HUB Vendor Portal | https://poeage-hub-vendor.vercel.app | poeage-hub-vendor |
| 2026-11-11 | POEAGE HUB Driver Portal | https://poeage-hub-driver.vercel.app | poeage-hub-driver |
| 2026-11-11 | POEAGE HUB Admin (admin) | https://poeage-hub-admin.vercel.app | poeage-hub-admin |
| 2026-10-19 | People Taxi | https://www.peopletaxi.in | www.peopletaxi.in |
| 2026-10-16 | Nesam Cabs | https://www.nesamcabs.in | www.nesamcabs.in |
| 2026-10-16 | One Way Car Rentals | https://www.onewaycarrentals.in | www.onewaycarrentals.in |
| 2026-10-16 | Nesam Tours Admin Panel (admin) | https://nesamtravelsadmin.vercel.app | nesamtravelsadmin |
| 2026-10-12 | Legendary One Business OS | https://legendaryonehub.vercel.app | legendaryonehub |
| 2026-10-05 | K7 Fitness Gym Management (admin) | https://k7fitnessstudio.vercel.app | k7fitnessstudio |
| 2026-09-21 | Sree Aadhityaa Siddha & Dental | https://sreeaadithya.vercel.app | sreeaadithya |
| 2026-09-21 | Sree Aadhityaa Admin (admin) | https://sreeaadithyaadmin.vercel.app | sreeaadithyaadmin |
| 2026-09-09 | V TAXI | https://vtaxi.vercel.app | vtaxi |
| 2026-07-17 | PestPro Pest Control | https://pest-control-user-worker.vercel.app | pest-control-user-worker |
| 2026-07-17 | PestPro Admin (admin) | https://pest-control-admin.vercel.app | pest-control-admin |
| 2026-07-16 | WhatsApp Automation Dashboard | https://whatsapp-automation-leo.vercel.app | whatsapp-automation-leo |
| 2026-06-04 | AJKKSAPT Campus Management (admin) | https://ajkksaptadmin.vercel.app | ajkksaptadmin |
| 2026-05-15 | Montreal Credit Customer Portal | https://montrealcreditcustomer.vercel.app | montrealcreditcustomer |
| 2026-05-15 | Montreal Credit Super Admin (admin) | https://montrealcreditowner.vercel.app | montrealcreditowner |
| 2026-05-15 | Montreal Credit Branch Operations (admin) | https://montrealcreditadmin.vercel.app | montrealcreditadmin |
| 2026-04-27 | Karthikeyan Analysis | https://course1-six.vercel.app | course1-six |
| 2026-04-20 | Herito ERP (**shot is blank, re-check the site**) | https://herito-erp.vercel.app | herito-erp |
| 2026-04-19 | Parthipan Creation Events | https://parthipan-events-website.vercel.app | parthipan-events-website |
| 2026-03-13 | Secure Online Examination | https://secure-online-examination.vercel.app | secure-online-examination |
| 2026-02-27 | Blue Bell Gift Shop Admin (admin) | https://bluebelladmin.vercel.app | bluebelladmin |
| 2026-01-26 | Deep Email Validator | https://email-validator-node.vercel.app | email-validator-node |
| 2026-01-11 | PMS (read the name from the logo on the shot) | https://pms-orpin-five.vercel.app | pms-orpin-five |
| 2026-01-01 | TVK Kasipalayam (not a VK project, despite the letters) | https://www.tvkkasipalayam.in | www.tvkkasipalayam.in |

**Admin panels** (rows marked "admin", and Business OS): show the card and screenshot **without a clickable
link** unless the client says otherwise. A public portfolio should not point visitors at client login pages.
Check each admin screenshot for real customer data before publishing it.

## DEMO projects: DO NOT ADD (85)

| # | Vercel project | Created |
|---|---|---|
| 1 | garment-manufacturing-order-management-erp | 2026-12-22 |
| 2 | textile-production-inventory-erp | 2026-12-22 |
| 3 | yoga-class-subscription-management-system | 2026-12-22 |
| 4 | gym-membership-fitness-management-erp | 2026-12-22 |
| 5 | salon-membership-staff-management-system | 2026-12-22 |
| 6 | beauty-parlour-appointment-billing-software | 2026-12-22 |
| 7 | marriage-hall-booking-billing-system | 2026-12-22 |
| 8 | event-planning-resource-management-erp | 2026-12-22 |
| 9 | film-production-artist-management-erp | 2026-12-22 |
| 10 | photography-booking-client-gallery-management-system | 2026-12-22 |
| 11 | wedding-planning-vendor-management-crm | 2026-12-22 |
| 12 | bakery-billing-production-inventory-system | 2026-12-22 |
| 13 | restaurant-pos-kitchen-management-system | 2026-12-21 |
| 14 | preschool-parent-communication-system | 2026-12-21 |
| 15 | computer-training-institute-management-erp | 2026-12-21 |
| 16 | online-examination-learning-management-system-o4ee | 2026-12-21 |
| 17 | online-examination-learning-management-system | 2026-12-21 |
| 18 | coaching-institute-management-software | 2026-12-21 |
| 19 | college-management-erp | 2026-12-21 |
| 20 | school-management-erp | 2026-12-21 |
| 21 | architecture-project-client-management-software | 2026-12-21 |
| 22 | interior-design-project-quotation-management-system | 2026-12-21 |
| 23 | civil-engineering-site-labour-materials-management-system | 2026-12-21 |
| 24 | construction-project-management-erp | 2026-12-21 |
| 25 | real-estate-property-lead-management-crm | 2026-12-21 |
| 26 | taxi-booking-and-fleet-management-system | 2026-12-21 |
| 27 | travel-agency-and-tour-booking-crm | 2026-12-21 |
| 28 | hotel-property-and-reservation-managent-system | 2026-12-21 |
| 29 | dental-clinic-and-patient-management-system | 2026-12-21 |
| 30 | hospital-management-erp | 2026-12-21 |
| 31 | logistics-companies | 2026-12-18 |
| 32 | ngos-foundations | 2026-12-18 |
| 33 | temples-spiritual-organizations | 2026-12-18 |
| 34 | chartered-accountants | 2026-12-18 |
| 35 | recruitment-agencies | 2026-12-18 |
| 36 | digital-marketing-agencies | 2026-12-18 |
| 37 | it-companies | 2026-12-18 |
| 38 | industrial-machinery-manufacturers | 2026-12-18 |
| 39 | agricultural-equipment-dealers | 2026-12-18 |
| 40 | ro-water-purifier-dealers | 2026-12-18 |
| 41 | solar-panel-companies | 2026-12-18 |
| 42 | ac-service-companies | 2026-12-18 |
| 43 | cctv-installation-companies | 2026-12-18 |
| 44 | used-car-dealers | 2026-12-18 |
| 45 | packers-and-movers | 2026-12-18 |
| 46 | driving-schools | 2026-12-18 |
| 47 | automobile-dealers | 2026-12-18 |
| 48 | electronics-shops | 2026-12-18 |
| 49 | furniture-shops | 2026-12-18 |
| 50 | jewellery-shops | 2026-12-18 |
| 51 | garment-manufacturers | 2026-12-18 |
| 52 | textile-manufacturers | 2026-12-18 |
| 53 | yoga-centres | 2026-12-18 |
| 54 | gyms-and-fitness-centres | 2026-12-16 |
| 55 | spas-and-salons | 2026-12-16 |
| 56 | beauty-parlours | 2026-12-16 |
| 57 | marriage-halls | 2026-12-16 |
| 58 | event-management-companies | 2026-12-16 |
| 59 | film-production-companies | 2026-12-16 |
| 60 | photographers | 2026-12-16 |
| 61 | colleges | 2026-12-16 |
| 62 | wedding-planners | 2026-12-16 |
| 63 | bakeries | 2026-12-16 |
| 64 | catering-service | 2026-12-16 |
| 65 | coaching-centers | 2026-12-16 |
| 66 | restaurants | 2026-12-16 |
| 67 | play-schools | 2026-12-16 |
| 68 | computer-training-institution | 2026-12-16 |
| 69 | ias-tnpsc-academies | 2026-12-16 |
| 70 | schools | 2026-12-15 |
| 71 | architects | 2026-12-15 |
| 72 | interior-designer | 2026-12-15 |
| 73 | civil-engineers | 2026-12-15 |
| 74 | construction-companies | 2026-12-15 |
| 75 | real-estate-agencies | 2026-12-15 |
| 76 | tours_and_travels | 2026-12-15 |
| 77 | hotels_and_resorts | 2026-12-15 |
| 78 | dental_clinics | 2026-12-15 |
| 79 | hospital | 2026-12-15 |
| 80 | taxi_and_cab_service | 2026-12-15 |
| 81 | ai-teacher-demo | 2026-12-14 |
| 82 | pdf-editor-demo | 2026-11-21 |
| 83 | cake-shop-demo-stage | 2026-11-20 |
| 84 | resturent-hotel-demo-stage | 2026-11-20 |
| 85 | real-estate-demo | 2026-07-21 |

Also never add any other app listed in `src/data/demos.js` or `src/data/products.js` (the newer product demos
are not in this Vercel account). Those already have their own Websites and Products pages.

## YouPeak: DO NOT ADD (9)

`youpeaktech-updates`, `youtpeaktube-khp1`, `youtpeaktube`, `youpeaktech`, `youpeak`, `youpeak_sellerpanel`, `youpeak_delivery`, `youpeak_admin`, `youpeak_frontend`

## VK: DO NOT ADD (8)

`vk-lakiyam`, `vk-ias-academy`, `vk-gold`, `vk-watches-rwup`, `vk-watches`, `vk-perfume`, `vk-vacation`, `vksflimproductions`

`krs` (TVK Kasipalayam) is **not** a VK project; it is in the add list.

## Removed earlier at the client's request: DO NOT ADD (2)

`fairclaim`, `shalini-portfolio`

## Wanted, but blocked: no working public page (13)

- `ai-studio`: 404
- `mobile-shop-whatsapp-automation`: 404
- `vijay.in`: Vercel login wall
- `sicoinx-mobile`: 404
- `sicoinx`: Vercel login wall
- `vandigodriver`: 404
- `nesam-travels-vendor`: Vercel login wall
- `nesam-travels-driver`: 404
- `cse_gobi`: 404
- `frontend`: 404
- `real-estate`: no domain
- `gym-management`: Vercel login wall
- `flyerzz-dance`: 404

The client specifically asked for the Nesam / OneWay **driver and vendor** apps with images. Get working links
or screenshots, or run those apps from their source and capture them.

## Already on the portfolio (30)

`sri-sai-sakthi-blood-sample`, `dsr-civil-construction`, `job_seeker_data_marketplace`, `k7fitness`, `businesstamilnadu`, `salemtourism`, `gsd-events`, `paviisunn_new`, `shivaengineeringworks`, `cycbersecurity`, `vyapar_invoice_whatsapp_automation`, `book-publishing-automation`, `runvipro`, `royal-lubes`, `property-whatsapp-automation`, `omnifincon-crm`, `nesamtoursandtravels`, `omnifincon`, `sai-paints`, `muthu-electricals`, `ajkksapt`, `battery-inverter-landing-page`, `simple-e-commerce`, `rewirewellness`, `ecosolar`, `sparktusion`, `beautysalon`, `fitness`, `janikequipment`, `petrol-pump-management-software`

## Same project as one already listed or in the add list (10)

- `si-coin-temp`: SI Coin
- `legendaryone-new-main`: the portfolio site itself
- `sicoinx-web`: SI Coin
- `vijay_s`: Vibe Media Networks
- `edu-hub-f-ile-sharing`: Karthikeyan Analysis
- `email-validator`: Quick Mail Filter
- `gift-shop`: Blue Bell Gifts
- `spark-tusion-centre`: Spark Learning Hub (older version)
- `legendaryone`: the portfolio site itself
- `primetalsolutions`: Primetel Solutions

All 200 Vercel projects are accounted for above.

## Notes

- Vercel CLI is logged in; team id `legendary-ones-projects`
  (`npx vercel@69.11.1 api "/v9/projects?limit=100&teamId=legendary-ones-projects" --paginate`; the raw dump holds
  project settings, so delete it after use).
- Screenshots: `node handover-shots/capture.mjs <urls.txt> <outDir>` (`SETTLE=ms`). The Herito ERP shot is blank.
- Nothing has been deployed by the assistant. GitHub also has a `master` branch with unrelated history:
  confirm which branch hosting uses.
- Phone layout of the compact `/products` cards was never checked on a real device.
