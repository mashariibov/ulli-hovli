export interface InfoContent {
  seoTitle: string;
  seoDesc: string;
  eyebrow: string;
  title: string;
  intro?: string;
  body?: string[];
  cards?: { title: string; text: string; meta?: string }[];
  sections?: { h: string; p: string }[];
  note?: string;
}

export interface Dict {
  langName: string;
  ui: {
    titleSuffix: string;
    book: string;
    planBook: string;
    menu: string;
    close: string;
    rights: string;
    tagline: string;
    address: string;
    ctaTitle: string;
    ctaText: string;
    person: string;
    order: string;
    language: string;
    phone: string;
    email: string;
    addressLabel: string;
  };
  nav: Record<"about" | "fortress" | "experiences" | "food" | "accommodation" | "transport" | "gallery" | "location" | "reviews" | "faq" | "contact" | "privacy" | "terms", string>;
  home: {
    seoTitle: string; seoDesc: string; kicker: string; h1: string; lead: string; explore: string;
    notMuseum: string; heritageH: string; heritageP: string;
    cards: { t: string; d: string }[];
    pricesH: string; pricesNote: string;
  };
  pages: Record<"about" | "fortress" | "experiences" | "food" | "accommodation" | "transport" | "gallery" | "location" | "reviews" | "faq" | "contact" | "privacy" | "terms", InfoContent>;
  services: Record<string, { name: string; description: string }>;
  meals: Record<string, string>;
  transportRoutes: string[];
  visitTypes: string[];
  bookPage: {
    seoTitle: string; seoDesc: string; eyebrow: string; title: string; intro: string;
    s1: string; s2: string; s3: string; s4: string; s5: string; s6: string;
    date: string; time: string; adults: string; children: string; visitType: string;
    meal: string; diet: string; dietPh: string; rooms: string; roomGuests: string; nights: string;
    route: string; pickup: string; dropoff: string; name: string; email: string; phone: string; prefLang: string; notes: string;
    submit: string; disclaimer: string; estimate: string; guests: string; empty: string; total: string;
    pendingH: string; ghPending: string; transportPending: string;
  };
}

export const en: Dict = {
  langName: "English",
  ui: {
    titleSuffix: "Ulli Hovli — Turkmen Fortress near Khiva",
    book: "Book your visit", planBook: "Plan & book", menu: "Menu", close: "Close",
    rights: "All rights reserved.", tagline: "Not just a museum. Experience Turkmen heritage.",
    address: "Urgench District, Khorezm Region, Uzbekistan",
    ctaTitle: "Plan your day at the fortress",
    ctaText: "Choose every experience in one request. We confirm availability and the final price.",
    person: "person", order: "booking", language: "Language",
    phone: "Phone / WhatsApp", email: "Email", addressLabel: "Address",
  },
  nav: {
    about: "About", fortress: "Fortress & Museum", experiences: "Experiences", food: "Food", accommodation: "Stay",
    transport: "Transport", gallery: "Gallery", location: "Location", reviews: "Reviews", faq: "FAQ",
    contact: "Contact", privacy: "Privacy Policy", terms: "Booking Terms",
  },
  home: {
    seoTitle: "Things to do near Khiva",
    seoDesc: "Step into the world of Turkmen warriors near Khiva: fortress & museum, archery, horse and camel rides, crafts, Turkmen and Uzbek cuisine.",
    kicker: "Khorezm · near Khiva · Uzbekistan",
    h1: "Step into the world of Turkmen warriors",
    lead: "Discover centuries of history, experience living traditions, meet the animals, learn ancient crafts and taste authentic Turkmen and Uzbek cuisine.",
    explore: "Explore experiences",
    notMuseum: "Not just a museum", heritageH: "Experience Turkmen heritage",
    heritageP: "Ulli Hovli is a historic Turkmen fortress and living cultural complex. Here you don't just look — you shoot the bow, bake bread in a tandir, sit on the Khan's throne and step inside Turkmen yurts.",
    cards: [
      { t: "Warrior experiences", d: "Archery, horse and camel riding." },
      { t: "Ancient crafts", d: "Carpet weaving and blacksmith master classes." },
      { t: "Turkmen & Uzbek cuisine", d: "Plov, tandir bread and festive feasts." },
    ],
    pricesH: "Prices",
    pricesNote: "Meals 100 000–150 000 UZS per person. Guesthouse from 300 000 UZS per room/night.",
  },
  pages: {
    about: {
      seoTitle: "About Ulli Hovli",
      seoDesc: "Ulli Hovli is a historic Turkmen fortress and cultural complex in Urgench District, Khorezm, near Khiva.",
      eyebrow: "About", title: "About Ulli Hovli",
      intro: "A historic Turkmen fortress near Khiva — and a place where heritage is lived, not only displayed.",
      body: [
        "Ulli Hovli stands in Urgench District of the Khorezm Region, a short drive from Khiva. Its clay walls once sheltered Turkmen families and warriors; today they host a museum and a living cultural complex.",
        "Our focus is history, Turkmen culture, traditional crafts and national cuisine — shared hands-on with every guest.",
      ],
      note: "Historical descriptions on this site are being reviewed with historians before final publication.",
    },
    fortress: {
      seoTitle: "Fortress & Museum",
      seoDesc: "Tour the Turkmen fortress and museum near Khiva: archery, bread baking, Khan throne photo zone and Turkmen yurts. 100 000 UZS per person.",
      eyebrow: "Fortress & Museum", title: "Inside the fortress walls",
      intro: "Entry 100 000 UZS per person — everything below is included.",
      cards: [
        { title: "Guided fortress tour", text: "Walk the walls and courtyards and hear the stories of the Turkmen warriors." },
        { title: "Archery", text: "Try the traditional bow under the guidance of our instructors." },
        { title: "Bread-baking master class", text: "Shape and bake non in a clay tandir oven." },
        { title: "Khan throne photo zone", text: "Take your portrait on the Khan's throne in traditional costume." },
        { title: "Turkmen yurts", text: "Step inside felt yurts and learn how nomadic families lived." },
      ],
    },
    experiences: {
      seoTitle: "Experiences & Activities",
      seoDesc: "Cultural experiences near Khiva: archery, horse and camel riding, blacksmith and carpet-weaving master classes, fishing.",
      eyebrow: "Experiences", title: "Experiences & activities", intro: "Choose any combination when you book.",
      cards: [
        { title: "Horse riding", meta: "30 000 UZS / person", text: "Ride across the fortress grounds." },
        { title: "Camel riding", meta: "30 000 UZS / person", text: "Meet our camels and take a short ride." },
        { title: "Blacksmith master class", meta: "300 000 UZS / booking", text: "Forge with a master — for one person or a whole group." },
        { title: "Carpet weaving master class", meta: "200 000 UZS / booking", text: "Learn the knots behind famous Turkmen carpets." },
        { title: "Fishing", meta: "100 000 UZS / person", text: "A quiet hour at the pond." },
        { title: "Archery & bread baking", meta: "Included in entry", text: "Part of every fortress visit." },
      ],
    },
    food: {
      seoTitle: "Traditional Food & Restaurant",
      seoDesc: "Taste authentic Turkmen and Uzbek cuisine near Khiva: plov, tandir bread and festive feasts from 100 000 UZS per person.",
      eyebrow: "Cuisine", title: "Turkmen & Uzbek cuisine", intro: "100 000–150 000 UZS per person, depending on the menu.",
      cards: [
        { title: "Traditional meal", meta: "100 000 UZS", text: "Plov or seasonal dish, salads, tandir bread and tea." },
        { title: "Festive feast", meta: "150 000 UZS", text: "Several Turkmen and Uzbek dishes served in the courtyard." },
      ],
      note: "Vegetarian or dietary needs? Tell us in your booking request.",
    },
    accommodation: {
      seoTitle: "Accommodation — Guesthouse",
      seoDesc: "Stay overnight at the Ulli Hovli guesthouse near Khiva. From 300 000 UZS per room per night.",
      eyebrow: "Stay", title: "Guesthouse", intro: "Spend a night inside the fortress.",
      cards: [
        { title: "1 guest", meta: "300 000 UZS", text: "Per room, per night." },
        { title: "2 guests", meta: "500 000 UZS", text: "Per room, per night." },
        { title: "3 guests", meta: "700 000 UZS", text: "Per room, per night." },
      ],
      note: "The final price is confirmed according to guest numbers, room availability and room allocation.",
    },
    transport: {
      seoTitle: "Transport & Transfers",
      seoDesc: "Transfers to Ulli Hovli from Khiva, Urgench Airport and Urgench Railway Station. Prices confirmed on request.",
      eyebrow: "Transport", title: "Getting here with us",
      cards: [
        { title: "Khiva / Ichan Qala", text: "Round trip: Khiva — Ulli Hovli — Khiva." },
        { title: "Urgench Airport", text: "Airport — Ulli Hovli — Airport." },
        { title: "Urgench Railway Station", text: "Station — Ulli Hovli — Station." },
        { title: "One-way or custom route", text: "Tell us your pickup and drop-off." },
      ],
      note: "Transport prices are confirmed by our administration after you send your request.",
    },
    gallery: {
      seoTitle: "Gallery",
      seoDesc: "Photos of Ulli Hovli Turkmen fortress near Khiva: walls, yurts, crafts, animals and food.",
      eyebrow: "Gallery", title: "Gallery", intro: "Real photos and videos of Ulli Hovli are coming soon.",
    },
    location: {
      seoTitle: "Location & How to Get Here",
      seoDesc: "Where is Ulli Hovli? Urgench District, Khorezm, near Khiva. Directions from Khiva, Urgench Airport and railway station.",
      eyebrow: "Location", title: "How to get here", intro: "Urgench District, Khorezm Region, Uzbekistan",
      sections: [
        { h: "From Khiva", p: "A short drive from Ichan Qala by taxi or our transfer." },
        { h: "From Urgench Airport & Railway Station", p: "Book a transfer with your visit request and we will meet you." },
      ],
    },
    reviews: {
      seoTitle: "Reviews",
      seoDesc: "What travellers say about Ulli Hovli Turkmen fortress near Khiva.",
      eyebrow: "Reviews", title: "Guest reviews", intro: "Reviews from Google and Tripadvisor will appear here.",
      body: ["Visited us? We would love to hear from you on Google Maps or Tripadvisor."],
    },
    faq: {
      seoTitle: "FAQ",
      seoDesc: "Frequently asked questions about visiting Ulli Hovli near Khiva: prices, booking, transport, food and stay.",
      eyebrow: "FAQ", title: "Frequently asked questions",
      sections: [
        { h: "Is my booking confirmed when I send the form?", p: "No. We first check availability and send you the final price. Your booking is confirmed only after you approve it." },
        { h: "What is included in the entry ticket?", p: "Fortress tour, archery, bread-baking class, Khan throne photo zone and the Turkmen yurts." },
        { h: "Can you pick us up in Khiva?", p: "Yes — from Khiva, Urgench Airport or the railway station. Transport prices are confirmed on request." },
        { h: "Can I pay online?", p: "Not yet. Online payment will be added soon." },
        { h: "Which languages do you speak?", p: "Choose your preferred language in the booking form." },
      ],
    },
    contact: {
      seoTitle: "Contact Us",
      seoDesc: "Contact Ulli Hovli Turkmen fortress near Khiva by phone, WhatsApp or email.",
      eyebrow: "Contact", title: "Contact us",
    },
    privacy: {
      seoTitle: "Privacy Policy",
      seoDesc: "How Ulli Hovli handles personal data submitted in booking requests.",
      eyebrow: "Legal", title: "Privacy Policy",
      body: [
        "We collect only the details you send in a booking request (name, email, phone, visit details) and use them solely to arrange your visit.",
        "We do not sell or share your data with third parties, except transport partners when you request a transfer.",
        "To request deletion of your data, contact us by email.",
      ],
    },
    terms: {
      seoTitle: "Booking Terms",
      seoDesc: "Booking terms for Ulli Hovli: requests, availability checks, guest approval and confirmation.",
      eyebrow: "Legal", title: "Booking Terms",
      body: [
        "Sending a booking request is not a confirmed booking and does not involve payment.",
        "Our administration checks availability of dates, animals, masters, meals, transport and rooms, then sends you a final price.",
        "Your booking is confirmed only after you approve the final price. Guesthouse and transport prices are confirmed individually.",
      ],
    },
  },
  services: {
    entry: { name: "Fortress & museum entry", description: "Guided fortress tour, archery, bread-baking class, Khan's throne photo zone, Turkmen yurts." },
    horse: { name: "Horse riding", description: "Ride in the fortress grounds." },
    camel: { name: "Camel riding", description: "A short ride on a Bactrian camel." },
    blacksmith: { name: "Blacksmith master class", description: "Per booking — one person or a group." },
    carpet: { name: "Carpet weaving master class", description: "Per booking — one person or a group." },
    fishing: { name: "Fishing", description: "Fishing at the fortress pond." },
  },
  meals: { none: "No meal", standard: "Traditional meal", feast: "Festive Turkmen & Uzbek feast" },
  transportRoutes: [
    "No transport needed", "Khiva / Ichan Qala — Ulli Hovli — Khiva", "Urgench Airport — Ulli Hovli — Airport",
    "Urgench Railway Station — Ulli Hovli — Station", "One-way transfer", "Custom route",
  ],
  visitTypes: ["Short visit (1–2 h)", "Half day (3–4 h)", "Full day", "Overnight stay", "Group / tour operator"],
  bookPage: {
    seoTitle: "Plan & Book Your Visit",
    seoDesc: "Plan your visit to Ulli Hovli near Khiva: choose fortress entry, activities, meals, guesthouse and transfer in one booking request.",
    eyebrow: "Plan & Book", title: "Book your visit",
    intro: "Choose everything in one request. We check availability and send you the final price — your booking is confirmed only after you approve it.",
    s1: "1. Your visit", s2: "2. Museum & activities", s3: "3. Food", s4: "4. Guesthouse", s5: "5. Transport", s6: "6. Your details",
    date: "Visit date", time: "Arrival time", adults: "Adults", children: "Children", visitType: "Visit type & duration",
    meal: "Meal", diet: "Dietary requests", dietPh: "Vegetarian, allergies…", rooms: "Rooms", roomGuests: "Guests per room", nights: "Nights",
    route: "Route", pickup: "Pickup address", dropoff: "Return address", name: "Full name", email: "Email", phone: "Phone / WhatsApp",
    prefLang: "Preferred language", notes: "Special notes", submit: "Send booking request",
    disclaimer: "A request is not a confirmed booking or payment. We confirm availability and the final price first.",
    estimate: "Your estimate", guests: "guest(s)", empty: "Select services to see the price.", total: "Total",
    pendingH: "Not included — confirmed separately",
    ghPending: "Guesthouse estimate: {amount} — subject to availability",
    transportPending: "Transport ({route}) — price confirmed by administration",
  },
};
