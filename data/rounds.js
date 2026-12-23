/* =================================================================
   THE KEARNEY INSIDER: edit this file after every mailing.
   It feeds the homepage, the mailer page and the past cards page,
   so you only change things here.
   ================================================================= */

/* ----- 1. THE CARD YOU ARE BOOKING NOW ---------------------------
   label : shown across the site ("Now booking the February 2027 card")
   taken : as categories sell, add them here, spelled like the list at
           the bottom of this page's category checker. Example:
           taken: ["Roofing", "Real estate"]
           The checker then tells people that category is gone.
   ----------------------------------------------------------------- */
window.NEXT_ROUND = {
  label: "February 2027",
  taken: []
};

/* ----- 2. CARDS ALREADY MAILED -----------------------------------
   Newest goes FIRST. Upload both sides to the rounds folder.

   number : "Round 7"
   date   : when it mailed. Leave "" to hide.
   reach  : "3,000 homes"
   front  : path to one side.   back : path to the address side.
   advertisers : { name, category }  Spell a returning business the
                 same way each time so its cards get counted together.

   FOR THE NEXT CARD: copy this block, move it to the top of the list
   below, fill it in, and delete the // marks.

   // {
   //   number: "Round 8",
   //   date:   "February 2027",
   //   reach:  "3,000 homes",
   //   front:  "/rounds/round-8-front.jpg",
   //   back:   "/rounds/round-8-back.jpg",
   //   advertisers: [
   //     { name: "Business name", category: "Category" },
   //     { name: "Business name", category: "Category" }
   //   ]
   // },
   ----------------------------------------------------------------- */
window.ROUNDS = [
  {
    number: "Round 7",
    date:   "December 2026",
    reach:  "3,000 homes",
    front:  "/rounds/round-7-front.jpg",
    back:   "/rounds/round-7-back.jpg",
    advertisers: [
      { name: "Sunny Salon",                           category: "Nail Salon" },
      { name: "Buffalo Wild Wings",                    category: "Restaurant" },
      { name: "Panhandle Firearms & Cerakote",         category: "Firearms" },
      { name: "Nutrishop Kearney",                     category: "Supplements" },
      { name: "Shelter Insurance",                     category: "Insurance" },
      { name: "Hidden Treasures Antiques and More",    category: "Antiques" },
      { name: "BNB Cleaning Pros",                     category: "Cleaning" },
      { name: "Quilters Cottage",                      category: "Quilting & Fabric" },
      { name: "Clean Books Business Services",         category: "Bookkeeping" },
      { name: "Helping Hands Safe Movers",             category: "Moving" },
      { name: "GCS Exteriors",                         category: "Roofing & Siding" },
      { name: "Quantum Electric",                      category: "Electrician" },
      { name: "Yuletide Lighting Co",                  category: "Lighting" },
      { name: "Preferred Enterprise",                  category: "Landscaping" },
      { name: "Crae Mill",                             category: "Cabinetry" }
    ]
  },
  {
    number: "Round 6",
    date:   "November 2026",
    reach:  "3,000 homes",
    front:  "/rounds/round-6-front.jpg",
    back:   "/rounds/round-6-back.jpg",
    advertisers: [
      { name: "Wolf Creek Remodeling",          category: "Remodeling" },
      { name: "Clean & Clear Junk Removal",     category: "Junk Removal" },
      { name: "GCS Exteriors",                  category: "Roofing & Siding" },
      { name: "Nutrishop Kearney",              category: "Supplements" },
      { name: "Graham Stamps",                  category: "Screen Printing" },
      { name: "Midway Auto PBR Challenge",      category: "Events" },
      { name: "Shelly's Cleaning Services",     category: "Cleaning" },
      { name: "Melissa McCartney, Travel Advisor", category: "Travel" },
      { name: "Clean Books Business Services",  category: "Bookkeeping" },
      { name: "Kearney Marketplace",            category: "Retail" },
      { name: "Justin Huber, eXp Realty",       category: "Real Estate" },
      { name: "New Wave Concrete",              category: "Concrete" },
      { name: "Yuletide Lighting Co",           category: "Lighting" },
      { name: "Crae Mill",                      category: "Cabinetry" },
      { name: "Donovan Industries",             category: "Insurance" }
    ]
  },
  {
    number: "Round 5",
    date:   "October 2026",
    reach:  "3,000 homes",
    front:  "/rounds/round-5-front.jpg",
    back:   "/rounds/round-5-back.jpg",
    advertisers: [
      { name: "New Wave Concrete",              category: "Concrete" },
      { name: "Heartland Refrigeration & Service", category: "HVAC & Refrigeration" },
      { name: "Melissa McCartney, Travel Advisor", category: "Travel" },
      { name: "Crae Mill",                      category: "Cabinetry" },
      { name: "Cornhusker Pest Defense",        category: "Pest Control" },
      { name: "SMS Sort My Stuff",              category: "Estate Sales" },
      { name: "Eswin's Roofing",                category: "Roofing" },
      { name: "The Wellness Wardrobe",          category: "Activewear & Wellness" },
      { name: "Kearney Marketplace",            category: "Retail" },
      { name: "Mach 1 Realty",                  category: "Real Estate" },
      { name: "The Childbirth Circle",          category: "Doula Services" },
      { name: "Yuletide Lighting Co",           category: "Lighting" },
      { name: "Keller Island",                  category: "Lodging" },
      { name: "Graham Stamps",                  category: "Screen Printing" }
    ]
  },
  {
    number: "Round 4",
    date:   "September 2026",
    reach:  "3,000 homes",
    front:  "/rounds/round-4-front.jpg",
    back:   "/rounds/round-4-back.jpg",
    advertisers: [
      { name: "Cornhusker Pest Defense",      category: "Pest Control" },
      { name: "Russell's Handyman Service",   category: "Handyman" },
      { name: "Get Baked Bakery",             category: "Bakery" },
      { name: "Mach 1 Realty",                category: "Real Estate" },
      { name: "Heidi Farrell Coaching",       category: "Life Coaching" },
      { name: "Yuletide Lighting Co",         category: "Lighting" },
      { name: "Ready Roofer",                 category: "Roofing" },
      { name: "Moxie Gala",                   category: "Events" },
      { name: "4 States Towing",              category: "Towing" },
      { name: "Johnson Landscape",            category: "Landscaping" },
      { name: "Kearney Surface Solutions",    category: "Concrete & Epoxy" },
      { name: "Simants Services",             category: "Junk Removal" },
      { name: "Letsgowander Travels",         category: "Travel" },
      { name: "SMS Sort My Stuff",            category: "Estate Sales" },
      { name: "Keller Island",                category: "Lodging" }
    ]
  },
  {
    number: "Round 3",
    date:   "August 2026",
    reach:  "3,000 homes",
    front:  "/rounds/round-3-front.jpg",
    back:   "/rounds/round-3-back.jpg",
    advertisers: [
      { name: "Heidi Farrell Coaching",        category: "Life Coaching" },
      { name: "Welcome Back Chiropractic",     category: "Chiropractic" },
      { name: "Wessels Living History Farm",   category: "Events" },
      { name: "Ready Roofer",                  category: "Roofing" },
      { name: "JH Lawn & Services",            category: "Lawn Care" },
      { name: "All American Sewer & Drain",    category: "Septic & Drain" },
      { name: "EJ Drywall Contracting",        category: "Drywall" },
      { name: "Mach 1 Realty",                 category: "Real Estate" },
      { name: "Nebraska Power Shine",          category: "Exterior Cleaning" },
      { name: "Kearney Myofunctional Therapy", category: "Therapy" },
      { name: "4-Square Contracting",          category: "Concrete" },
      { name: "KO Mobile Hydraulic Repair",    category: "Hydraulic Repair" },
      { name: "Aaron's Rent to Own",           category: "Rent to Own" },
      { name: "SMS Sort My Stuff",             category: "Estate Sales" },
      { name: "Fanatics Sports Bar & Grill",   category: "Sports Bar" }
    ]
  },
  {
    number: "Round 2",
    date:   "",
    reach:  "3,000 homes",
    front:  "/rounds/round-2-front.jpg",
    back:   "/rounds/round-2-back.jpg",
    advertisers: [
      { name: "7S Junk Removal",               category: "Junk Removal" },
      { name: "Shelter Insurance",             category: "Insurance" },
      { name: "Kearney Myofunctional Therapy", category: "Therapy" },
      { name: "Affordable Renovations",        category: "Home Renovation" },
      { name: "4-Square Contracting",          category: "Concrete" },
      { name: "RL Earth Moving",               category: "Excavating" },
      { name: "308 Pest Control",              category: "Pest Control" },
      { name: "Kearney Dog Bar",               category: "Dog Training" },
      { name: "The Knot Shop",                 category: "Food & Drink" },
      { name: "ATD Detailing Co",              category: "Auto Detailing" },
      { name: "Best Shot Firearms",            category: "Firearms" },
      { name: "Sayler Screenprinting",         category: "Screen Printing" },
      { name: "DJ's Tree Trimming & Removal",  category: "Tree Service" },
      { name: "SMS Sort My Stuff",             category: "Estate Sales" },
      { name: "Nebraska Power Shine",          category: "Exterior Cleaning" }
    ]
  },
  {
    number: "Round 1",
    date:   "",
    reach:  "3,000 homes",
    front:  "/rounds/round-1-front.jpg",
    back:   "/rounds/round-1-back.jpg",
    advertisers: [
      { name: "Kearney Marketplace",           category: "Retail" },
      { name: "Whistlin' Wolf Bar & Lounge",   category: "Bar & Lounge" },
      { name: "ASI Area Services",             category: "Sewer & Drain" },
      { name: "Indulge",                       category: "Salon" },
      { name: "Gleason Welding and Repair",    category: "Welding" },
      { name: "The Solid Rock",                category: "Bookstore" },
      { name: "Tuck N Store",                  category: "Storage" },
      { name: "Clear Sweep Xpress",            category: "Junk Removal" },
      { name: "Prairie Shine Window Cleaning", category: "Window Cleaning" },
      { name: "Baker Renovation",              category: "Construction" },
      { name: "Kearney Dog Bar Training",      category: "Dog Training" },
      { name: "OTT Concrete Construction",     category: "Concrete" },
      { name: "Precision Bookkeeping",         category: "Bookkeeping" },
      { name: "Mapel Tree Service",            category: "Tree Service" }
    ]
  }
];

