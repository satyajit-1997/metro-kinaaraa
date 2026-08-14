import { ProjectData } from '../types';

export const projectData: ProjectData = {
  name: "Metro Kinara",
  styledName: "METRO KINAARAA",
  developer: "Metro Group",
  developerSub: "House of Peeyush Mohanty",
  landArea: "2.16 Acres",
  totalUnits: "291",
  structure: "B + 2S + 18",
  possession: "25 February 2029",
  reraNo: "MP/07/2026/01429",
  reraNumber: "MP/07/2026/01429",
  channelPartner: "RealEstateWallah",
  agentReraNo: "ORA/0297/2025",
  address: {
    site: "Plot No. 107/1049, Patapur (Near Trisulia Square), Cuttack - 754008, Odisha, India",
    registered: "RealEstateWallah, Bhubaneswar, Khordha, Odisha",
    corporate: "RealEstateWallah, Bhubaneswar, Khordha, Odisha"
  },
  contact: {
    phone: "+91 93480 22525",
    email: "info@realestatewallah.com",
    whatsappPhone: "919348022525"
  },
  salesContact: {
    phone: "+91 93480 22525",
    email: "info@realestatewallah.com",
    whatsappPhone: "919348022525"
  },
  stats: [
    { label: "LAND AREA", value: "2.16", subtext: "Acres of Land Parcel" },
    { label: "RESIDENCES", value: "291", subtext: "Thoughtful Units" },
    { label: "STRUCTURE", value: "B+2S+18", subtext: "Basement + 2 Stilt + 18 Floors" },
    { label: "POSSESSION", value: "25.02.2029", subtext: "Target Completion Date" }
  ],
  residences: [
    {
      id: "2bhk-type-c-d",
      type: "2 BHK",
      price: "Starting from ₹96 Lakh*",
      priceNumber: 9600000,
      sbuArea: "1,479 - 1,487 Sq. Ft.",
      carpetArea: "711 - 715 Sq. Ft.",
      builtUpArea: "913 - 918 Sq. Ft.",
      balconyArea: "93 - 98 Sq. Ft.",
      tagline: "Efficient, light-filled spaces designed for refined modern living.",
      description: "Optimized 2 BHK layout featuring dual balconies, separate utility area, and seamless flow between living and dining spaces. Designed for light, ventilation, and effortless daily living.",
      image: "/images/bedroom-suite.jpg",
      isoImage: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1200&auto=format&fit=crop",
      flatNos: "Flat C (203-1503, 216-1516) & Flat D (205-1505, 218-1518)",
      bedrooms: 2,
      bathrooms: 2,
      balconies: 2,
      keyFeatures: [
        "Spacious Living Hall (20'6\" x 11'0\")",
        "Master Bedroom with Attached Toilet (13'6\" x 11'4\")",
        "Dedicated Utility Area (2250mm x 1520mm)",
        "Double Balconies with Scenic Views",
        "Recessed Wardrobe Nooks"
      ],
      floorPlanDetails: [
        { room: "Living & Dining Hall", dimensions: "20'6\" x 11'0\"" },
        { room: "Master Bedroom", dimensions: "13'6\" x 11'4\"" },
        { room: "Bedroom 2", dimensions: "12'3\" x 11'0\"" },
        { room: "Kitchen", dimensions: "7'0\" x 9'0\"" },
        { room: "Master Attached Toilet", dimensions: "8'0\" x 5'0\"" },
        { room: "Common Toilet", dimensions: "4'6\" x 9'0\"" },
        { room: "Main Balcony", dimensions: "4'0\" x 9'0\"" },
        { room: "Utility Balcony", dimensions: "4'0\" x 5'3\"" }
      ]
    },
    {
      id: "3bhk-type-b",
      type: "3 BHK",
      price: "Starting from ₹1.18 Cr*",
      priceNumber: 11800000,
      sbuArea: "1,810 Sq. Ft.",
      carpetArea: "933 Sq. Ft.",
      builtUpArea: "1,117 Sq. Ft.",
      balconyArea: "53 Sq. Ft.",
      tagline: "Generous proportions and privacy for growing families.",
      description: "A sprawling 3 BHK residence with expansive living-dining hall, service ledges, utility area, and strategic orientation for natural cross-ventilation and sunlight throughout the day.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      isoImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
      flatNos: "Flat B (104-1504, 106-1506, 209-1509, 210-1510, 211-1511, 212-1512, 115-1515, 117-1517)",
      bedrooms: 3,
      bathrooms: 2,
      balconies: 1,
      keyFeatures: [
        "Expansive Living & Dining Hall (20'6\" x 16'0\")",
        "Master Suite with Private Toilet (13'6\" x 11'0\")",
        "Service Ledges for AC & Utility Hardware",
        "Dedicated Kitchen & Separate Utility (6'0\" x 5'0\")",
        "Lush Riverside & Courtyard Orientations"
      ],
      floorPlanDetails: [
        { room: "Grand Living & Dining", dimensions: "20'6\" x 16'0\"" },
        { room: "Master Bedroom", dimensions: "13'6\" x 11'0\"" },
        { room: "Bedroom 2", dimensions: "10'6\" x 15'3\"" },
        { room: "Bedroom 3", dimensions: "11'9\" x 11'0\"" },
        { room: "Kitchen", dimensions: "7'6\" x 9'0\"" },
        { room: "Master Attached Toilet", dimensions: "6'6\" x 6'6\"" },
        { room: "Attached Toilet 2", dimensions: "6'6\" x 6'6\"" },
        { room: "Common Toilet", dimensions: "4'6\" x 9'0\"" },
        { room: "Balcony", dimensions: "4'0\" x 6'0\"" }
      ]
    },
    {
      id: "3-5bhk-type-a",
      type: "3.5 BHK",
      price: "Starting from ₹1.54 Cr*",
      priceNumber: 15400000,
      sbuArea: "2,374 Sq. Ft.",
      carpetArea: "1,213 Sq. Ft.",
      builtUpArea: "1,465 Sq. Ft.",
      balconyArea: "112 Sq. Ft.",
      tagline: "The pinnacle of space, luxury, and dedicated servant quarters.",
      description: "Our flagship 3.5 BHK residence crafted for multi-generational elegance. Features 3 grand bedrooms, an independent servant's room with private toilet, dual balconies, and an opulent dining foyer.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
      isoImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop",
      flatNos: "Flat A (101-1501, 202-1502, 107-1507, 108-1508, 113-1513, 114-1514, 219-1519, 120-1520)",
      bedrooms: 4, // 3.5 = 3 bed + servant room
      bathrooms: 4,
      balconies: 2,
      keyFeatures: [
        "Grand Dining Hall (15'3\" x 14'3\") & Living Lounge (16'9\" x 10'9\")",
        "Independent Servant's Room (6'6\" x 7'0\") with Private Toilet",
        "Master Suite with Shoe Rack & TV Recess (11'0\" x 14'6\")",
        "Dual Balconies including Main Terrace (8'6\" x 4'0\")",
        "Utility Room (8'3\" x 5'3\") & Kitchen (8'6\" x 9'0\")"
      ],
      floorPlanDetails: [
        { room: "Grand Living Lounge", dimensions: "16'9\" x 10'9\"" },
        { room: "Dining Foyer", dimensions: "15'3\" x 14'3\"" },
        { room: "Master Suite", dimensions: "11'0\" x 14'6\"" },
        { room: "Bedroom 2", dimensions: "11'0\" x 13'6\"" },
        { room: "Bedroom 3", dimensions: "11'0\" x 13'3\"" },
        { room: "Servant's Room", dimensions: "6'6\" x 7'0\"" },
        { room: "Kitchen", dimensions: "8'6\" x 9'0\"" },
        { room: "Utility Room", dimensions: "8'3\" x 5'3\"" },
        { room: "Main Terrace Balcony", dimensions: "8'6\" x 4'0\"" },
        { room: "Side Balcony", dimensions: "4'0\" x 9'3\"" }
      ]
    }
  ],
  seasons: [
    {
      id: "spring",
      name: "SPRING",
      headline: "Spring arrives like a painter, brushing life with soft strokes of color.",
      subquote: "SPRING AERIAL VIEW",
      description: "Spring here feels like a gentle awakening — when blooming greens and soft blossoms breathe new life into every corner of your home. The air feels lighter, mornings arrive with a touch of freshness, and every view outside the window carries a quiet vibrance. It's a season that doesn't just change the landscape, but elevates your everyday living into something brighter, calmer, and effortlessly stylish.",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
      accentColor: "#536653",
      badge: "BLOOM & VIBRANCE"
    },
    {
      id: "summer",
      name: "SUMMER",
      headline: "Golden sunlight floods the windows, draping rooms in a warm embrace.",
      subquote: "SUMMER ROAD VIEW",
      description: "The golden glow of summer finds balance in cool, airy spaces designed for comfort and calm. Gentle breezes drift through open interiors, softening even the warmest days. It is a season that invites you to slow down, recharge and embrace the effortless ease of refined living.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop",
      accentColor: "#B89B63",
      badge: "SUNLIGHT & CALM"
    },
    {
      id: "monsoon",
      name: "MONSOON",
      headline: "The rain sings its lullaby, tapping softly against the glass.",
      subquote: "MONSOON BALCONY VIEW",
      description: "As the first drops of rain kiss the earth, the monsoon unfolds a serene rhythm that renews both nature and the soul. Lush surroundings come alive and the gentle sound of rain creates a soothing backdrop to your days. It's a season that refreshes the spirit and brings an unmatched calm to everyday living.",
      image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1200&auto=format&fit=crop",
      accentColor: "#263A2D",
      badge: "RIVERSIDE RAIN"
    },
    {
      id: "winter",
      name: "WINTER",
      headline: "A palette of whites, warmth, and wonder — your winter story begins here.",
      subquote: "WINTER BALCONY VIEW",
      description: "When winter whispers with crisp air and quiet skies, life here feels like a gentle embrace of warmth and stillness. Each morning carries a calm clarity, while evenings invite cozy reflection. It's a season of serenity where everyday moments take on a sense of comfort and grace.",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop",
      accentColor: "#B7B3A8",
      badge: "CRISP STILLNESS"
    }
  ],
  amenities: [
    // OUTDOOR AMENITIES (Page 40 Brochure)
    { id: "o1", name: "Entrance Pavillions", category: "outdoor", description: "Architectural arrival gates blending security, warm lighting, and lush greenery.", image: "/images/entrance-arch.jpg", isFeatured: true },
    { id: "o2", name: "Meditation Zone", category: "outdoor", description: "Quiet stone-carved water fountain and Buddha pavilion where time slows down.", image: "/images/entrance-arch.jpg", isFeatured: true },
    { id: "o3", name: "Yoga Lawn", category: "outdoor", description: "Calm green retreat designed for balance, mindfulness, and morning stretches." },
    { id: "o4", name: "Outdoor Reading Space", category: "outdoor", description: "Shaded garden nooks crafted for quiet literature and peaceful contemplation." },
    { id: "o5", name: "Senior Citizen Park", category: "outdoor", description: "Seated green plazas with smooth reflexology walking paths." },
    { id: "o6", name: "Hammock Garden", category: "outdoor", description: "Woven hammocks suspended beneath shade trees for peaceful afternoon naps." },
    { id: "o7", name: "Lifestyle Cabana", category: "outdoor", description: "Curated outdoor lounge cabanas overlooking the podium gardens." },
    { id: "o8", name: "Swing Plaza", category: "outdoor", description: "Custom architectural swings for gentle evening relaxation." },
    { id: "o9", name: "Jungle Gym", category: "outdoor", description: "Adventure play structure encouraging healthy outdoor activity for youth." },
    { id: "o10", name: "Maze Garden", category: "outdoor", description: "Manicured botanical hedge maze offering playful exploration." },
    { id: "o11", name: "Tropical Walk", category: "outdoor", description: "Palm-fringed timber walking boardwalks winding through the living woods." },
    { id: "o12", name: "Living Woods", category: "outdoor", description: "Dense native tree grove filtering air and creating an ecological microclimate." },
    { id: "o13", name: "Color Garden", category: "outdoor", description: "Seasonal flowering beds blooming in rich magenta, gold, and white." },
    { id: "o14", name: "Pawsome Park", category: "outdoor", description: "Dedicated secure pet play zone with agility hurdles and washing point." },
    { id: "o15", name: "Butterfly Alley", category: "outdoor", description: "Nectar-rich plant corridor attracting native butterflies and songbirds." },
    { id: "o16", name: "Infinity Pool & Deck", category: "outdoor", description: "Elevated podium swimming pool with sparkling blue waters facing the riverside.", image: "/images/infinity-pool-sunset.jpg", isFeatured: true },
    { id: "o17", name: "Water Features", category: "outdoor", description: "Rhythmic cascading fountains creating ambient acoustic serenity." },

    // INDOOR AMENITIES (Page 40 Brochure)
    { id: "i1", name: "Reception Lobby", category: "indoor", description: "Chic, stylish, and warm grand entrance lobby with 24/7 concierge.", image: "/images/entrance-arch.jpg", isFeatured: true },
    { id: "i2", name: "Multipurpose Hall", category: "indoor", description: "Opulent banqueting space with red carpet aisle and chandelier lighting.", image: "/images/retail-boulevard.jpg", isFeatured: true },
    { id: "i3", name: "Multipurpose Sports Court", category: "indoor", description: "Air-conditioned indoor court adaptable for badminton, basketball, and tennis.", image: "/images/retail-boulevard.jpg", isFeatured: true },
    { id: "i4", name: "Indoor Games Room", category: "indoor", description: "Table tennis, billiards, foosball, and board game lounge.", image: "/images/retail-boulevard.jpg", isFeatured: true },
    { id: "i5", name: "Fitness Center / Gym", category: "indoor", description: "State-of-the-art cardiovascular and strength conditioning equipment.", image: "/images/retail-boulevard.jpg", isFeatured: true },
    { id: "i6", name: "Spa & Wellness", category: "indoor", description: "Serene treatment rooms for holistic massage and skin rejuvenation.", image: "/images/spa-sauna.jpg", isFeatured: true },
    { id: "i7", name: "Sauna Bath", category: "indoor", description: "Cedarwood dry sauna chamber for post-workout detox and deep relaxation.", image: "/images/spa-sauna.jpg", isFeatured: true },
    { id: "i8", name: "Children's Creche", category: "indoor", description: "Nurturing, soft-padded play world with ball pit and climbing wall.", image: "/images/bedroom-suite.jpg", isFeatured: true },
    { id: "i9", name: "Senior Citizen Lounge", category: "indoor", description: "Quiet indoor seating enclave with newspapers, chess, and tea counter." },
    { id: "i10", name: "Resident Library", category: "indoor", description: "Curated book collections and individual study pods." }
  ],
  gallery: [
    {
      id: "g1",
      title: "Full Architectural Tower Elevation",
      category: "exterior",
      caption: "B + 2S + 18 floor iconic residential tower elevation surrounded by lush greenery and jacaranda trees.",
      image: "/images/tower-elevation-hero.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g2",
      title: "Sunset Riverfront Infinity Pool",
      category: "podium",
      caption: "Sparkling waters of the podium infinity pool set against golden sunset skies over the river corridor.",
      image: "/images/infinity-pool-sunset.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g3",
      title: "Grand Arch Arrival Experience",
      category: "exterior",
      caption: "Iconic entrance architecture creating a grand welcoming statement for residents and visitors.",
      image: "/images/entrance-arch.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g4",
      title: "High-Street Retail Promenade",
      category: "exterior",
      caption: "Illuminated luxury boutique stores and café promenade leading to basement parking access.",
      image: "/images/retail-boulevard.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g5",
      title: "Elevated Infinity Pool & Sun Deck",
      category: "amenities",
      caption: "Resort-style aquatic escape with infinity edge overlooking nature and quiet waters.",
      image: "/images/infinity-pool-sunset.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g6",
      title: "Luxury Retail Arcade",
      category: "exterior",
      caption: "Streetfront luxury shopping arcade featuring global brands and manicured pedestrian walkways.",
      image: "/images/retail-boulevard.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g7",
      title: "Presidential Bedroom Suite",
      category: "interiors",
      caption: "Opulent master bedroom featuring marble accent wall, wooden ceiling fan, and private balcony.",
      image: "/images/bedroom-suite.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g8",
      title: "Scandinavian Cedarwood Sauna",
      category: "amenities",
      caption: "Traditional dry heat cedarwood sauna room for holistic rejuvenation and post-workout wellness.",
      image: "/images/spa-sauna.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g9",
      title: "Master Bedroom Living Lounge",
      category: "interiors",
      caption: "Thoughtfully designed bedroom sanctuary with plush headboard and ambient cove lighting.",
      image: "/images/bedroom-suite.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g10",
      title: "Wellness Spa & Steam Haven",
      category: "amenities",
      caption: "Serene wooden spa environment crafted for deep relaxation and acoustic tranquility.",
      image: "/images/spa-sauna.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g11",
      title: "Finnish Wood Sauna Chamber",
      category: "amenities",
      caption: "Multi-tiered wooden sauna benches with aromatherapy diffuser points and soft warm glow.",
      image: "/images/spa-sauna.jpg",
      aspectRatio: "16/9"
    },
    {
      id: "g12",
      title: "Commercial Retail Arcade",
      category: "exterior",
      caption: "Ground floor retail boulevard providing boutique convenience stores and cafes at your doorstep.",
      image: "/images/retail-boulevard.jpg",
      aspectRatio: "16/9"
    }
  ],
  locationPoints: [
    { name: "Sri Sri University", time: "09 Mins Drive", type: "education", distance: "4.2 km" },
    { name: "Odisha High Court", time: "10 Mins Drive", type: "landmark", distance: "5.1 km" },
    { name: "Ashwini Hospital", time: "12 Mins Drive", type: "hospital", distance: "6.0 km" },
    { name: "KIIT Square", time: "15 Mins Drive", type: "education", distance: "8.5 km" },
    { name: "SCB Medical College", time: "15 Mins Drive", type: "hospital", distance: "7.8 km" },
    { name: "Bhubaneswar Railway Station", time: "30 Mins Drive", type: "transport", distance: "18.5 km" },
    { name: "Biju Patnaik Int'l Airport", time: "37 Mins Drive", type: "transport", distance: "22.0 km" },
    { name: "Baramunda Bus Stand", time: "42 Mins Drive", type: "transport", distance: "24.5 km" }
  ],
  developerTimeline: [
    { year: "1995", title: "Metro House", subtitle: "Iconic commercial headquarters establishing Metro Group's real estate leadership." },
    { year: "2003", title: "The Presidency", subtitle: "Benchmark hospitality & residential development in Bhubaneswar." },
    { year: "2020", title: "Metro Palms International", subtitle: "Lush gated residential community known for convenient connectivity." },
    { year: "2029", title: "Metro Kinara", subtitle: "Our landmark 2.16-acre 4-seasons riverside sanctuary in Cuttack." }
  ]
};
