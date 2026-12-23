/* =================================================================
   THE ONLINE BOARD: ads and deals both live in this file.
   =================================================================

   1. ADS
   tier  : "spotlight" (1200 x 500), "promo" (800 x 400), "logo" (400 x 400)
   name  : the business
   img   : the image you uploaded to the ads folder, "/ads/name.png"
   link  : where a click goes. Leave "" if they have nothing to link to.
   start : "YYYY-MM-DD"   the ad shows from this date
   end   : "YYYY-MM-DD"   the last day it shows. "" keeps it up until
           you remove it.
   ----------------------------------------------------------------- */
window.ADS = [
  {
    tier:  "spotlight",
    name:  "Whistlin' Wolf Bar & Lounge",
    img:   "/ads/whistlin-wolf.webp",
    link:  "https://www.facebook.com/p/Whistlin-Wolf-Bar-Lounge-61551043024109/",
    start: "2026-11-14",
    end:   ""
  },
  {
    tier:  "spotlight",
    name:  "Château Bark & Bean",
    img:   "/ads/chateau-bark-and-bean.png",   // upload this file to the ads folder. Until then the name shows by itself.
    link:  "https://www.facebook.com/ChateauBarkandBean",
    start: "2026-11-17",
    end:   ""
  },
  {
    tier:  "promo",
    name:  "Yuletide Lighting Co",
    img:   "/ads/yuletide-lighting.webp",
    link:  "https://www.facebook.com/p/Yuletide-Lighting-Co-61567820511411/",
    start: "2026-11-14",
    end:   ""
  },
  {
    tier:  "logo",
    name:  "Kearney Dog Bar Training",
    img:   "/ads/kearney-dog-bar.webp",
    link:  "https://kearneydogbar.com/",
    start: "2026-11-14",
    end:   ""
  },
];

/* How many spots of each size exist. Unsold ones show as open. */
window.OPEN_SLOTS = { spotlight: 3, promo: 2, logo: 4 };

/* Prices on the open spots. Also change them in claim.html and in the
   three size cards on board.html. */
window.PRICE = { spotlight: "$100", promo: "$50", logo: "$25" };
window.SIZE  = { spotlight: "1200 x 500", promo: "800 x 400", logo: "400 x 400" };

/* -----------------------------------------------------------------
   2. DEALS (free with any spot on the board)
   offer    : the headline, short
   business : who is running it
   category : small label
   details  : what it covers
   code     : promo code, or ""
   ends     : "YYYY-MM-DD" last day it shows, or "" to leave it up.
              Match it to the ad's end date above.
   showEnds : true shows the end date on the card
   link     : where it goes
   image    : "/ads/name.png" at 800 x 400, or ""
   ----------------------------------------------------------------- */
window.DEALS = [
  {
    offer:    "30% off a private training session",
    business: "Kearney Dog Bar Training",
    category: "Dog Training",
    details:  "Expert-led private training and behavior coaching. Positive reinforcement, real-world results.",
    code:     "FLYERFALL",
    ends:     "",
    showEnds: false,
    link:     "https://kearneydogbar.com/",
    image:    ""
  },
  {
    offer:    "10% off, plus a free consultation",
    business: "Yuletide Lighting Co",
    category: "Lighting",
    details:  "Permanent lighting and Christmas lighting. Free consultation and estimating, no obligation.",
    code:     "KEARNEY INSIDER",
    ends:     "",
    showEnds: false,
    link:     "https://www.facebook.com/p/Yuletide-Lighting-Co-61567820511411/",
    image:    ""
  },
  {
    offer:    "$1 off all drinks, 4 to 6 every weekday",
    business: "Whistlin' Wolf Bar & Lounge",
    category: "Bar & Lounge",
    details:  "Happy hour Monday through Friday. Moonlight specials too: $3 domestic beers and well drinks, 10pm to 1am Monday through Saturday and all day Sunday. 12 East 21st Street, downtown on the bricks.",
    code:     "",
    ends:     "",
    showEnds: false,
    link:     "https://www.facebook.com/p/Whistlin-Wolf-Bar-Lounge-61551043024109/",
    image:    ""
  }
];
