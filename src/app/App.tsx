import { useState, useRef } from "react";
import { ArrowLeft, MapPin, Sun, Sunset, Moon, Calendar, Star, ChevronRight, Clock } from "lucide-react";

// ── Photo helpers ──────────────────────────────────────────────────────────────
const photo = (id: string, w = 800, h = 520) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

const PH = {
  backwaters:         "photo-1602216056096-3b40cc0c9944",
  backwatersSunset:   "photo-1624554305378-0f440dd3a8c1",
  houseboat:          "photo-1609828913552-f9138ed9e42d",
  munnarTea:          "photo-1580818135730-ebd11086660b",
  munnarHills:        "photo-1627370778723-4d26700cd972",
  lushHills:          "photo-1711192702535-eac61a78ecb0",
  fortKochi:          "photo-1642667670006-6b3059ccf96d",
  kochiClock:         "photo-1664293569703-0cd7c8f83e29",
  fishingNets:        "photo-1558025638-565ae7710b3f",
  beachPalms:         "photo-1602094395895-fb8070114e38",
  marshSunset:        "photo-1672919122361-4b9151167439",
  beachBoat:          "photo-1713502359486-d3611d924f61",
  elephants:          "photo-1641666017842-f94246ef2961",
  elephantFestival:   "photo-1689610118132-96bde7f87e6e",
  decoratedElephant:  "photo-1645441510555-ad67c4b5be0e",
  waterfall:          "photo-1760835251543-0b35d8ae1402",
  bekalFort:          "photo-1685682378565-1c8715fba532",
  waterTrees:         "photo-1706414215860-e3ebd9a5eb01",
};

// ── Types ──────────────────────────────────────────────────────────────────────
type TimeOfDay = "Morning" | "Afternoon" | "Evening" | "Full Day";
type AttractionType = "Beach" | "Heritage" | "Nature" | "Wildlife" | "Cultural" | "Backwater" | "Hills" | "Temple";

interface Attraction {
  name: string;
  description: string;
  photo: string;
  time: TimeOfDay;
  type: AttractionType;
  highlight?: boolean;
}

interface District {
  id: string;
  name: string;
  nickname?: string;
  tagline: string;
  heroPhoto: string;
  description: string;
  attractions: Attraction[];
}

// ── District & Itinerary Data ──────────────────────────────────────────────────
const DISTRICTS: District[] = [
  {
    id: "thiruvananthapuram",
    name: "Thiruvananthapuram",
    nickname: "Trivandrum",
    tagline: "The Evergreen Capital",
    heroPhoto: PH.beachPalms,
    description: "Kerala's capital harmonises royal heritage, golden beaches, and mist-wreathed hills where the Arabian Sea meets ancient temple gopurams.",
    attractions: [
      { name: "Kovalam Beach", description: "Three crescent coves framed by red laterite cliffs and swaying palms. The lighthouse provides panoramic views at sunset over the Arabian Sea.", photo: PH.beachPalms, time: "Evening", type: "Beach", highlight: true },
      { name: "Padmanabhaswamy Temple", description: "One of the world's wealthiest temples, dedicated to Vishnu. Intricate Dravidian towers soar above the sacred tank — entry only for Hindus in traditional attire.", photo: PH.decoratedElephant, time: "Morning", type: "Temple", highlight: true },
      { name: "Napier Museum", description: "A striking Indo-Saracenic building in a forested park holding Kerala's finest bronzes, ivory carvings, and ancient manuscripts.", photo: PH.kochiClock, time: "Afternoon", type: "Heritage" },
      { name: "Ponmudi Hill Station", description: "Serpentine roads wind through tea estates at 1,100 metres. Cool summit air and sweeping valley views over the Western Ghats.", photo: PH.munnarHills, time: "Full Day", type: "Hills" },
      { name: "Poovar Island", description: "A rare tidal estuary where backwaters, beach, and sea converge. Accessible only by boat — floating cottages amid mangrove labyrinths.", photo: PH.backwatersSunset, time: "Afternoon", type: "Backwater" },
      { name: "Vizhinjam Fishing Village", description: "Ancient fishing village with centuries-old mosque, colourful boats, and a deep-water port that once welcomed Arab traders from across the Indian Ocean.", photo: PH.beachBoat, time: "Morning", type: "Heritage" },
      { name: "Neyyar Wildlife Sanctuary", description: "A biosphere reserve protecting lion-tailed macaques, leopards, and 200+ bird species around the emerald Neyyar Reservoir.", photo: PH.waterTrees, time: "Morning", type: "Wildlife" },
      { name: "Veli Tourist Village", description: "A lagoon where freshwater meets the sea, connected by a suspension bridge. Serene sunrise kayaking and floating houseboats on still waters.", photo: PH.marshSunset, time: "Evening", type: "Backwater" },
      { name: "Kuthiramalika Palace", description: "The 'Horse Palace' — an 18th-century heritage home with 122 wooden horses carved into its facades, housing rare royal artefacts and ivory thrones.", photo: PH.kochiClock, time: "Afternoon", type: "Heritage" },
    ],
  },
  {
    id: "kollam",
    name: "Kollam",
    tagline: "Gateway to the Backwaters",
    heroPhoto: PH.houseboat,
    description: "Where cashew and coir trade built an ancient port. Kollam guards the northern shore of Ashtamudi Lake, Kerala's most dramatic eight-armed waterway.",
    attractions: [
      { name: "Ashtamudi Lake Cruise", description: "Eight arms of backwater radiate from this pristine lake. An all-day houseboat journey reveals fishing communities, Chinese nets, and dense mangrove corridors.", photo: PH.houseboat, time: "Full Day", type: "Backwater", highlight: true },
      { name: "Munroe Island", description: "Six islets woven by canals. Canoe past coir-weaving homes, toddy-palm groves, and fishermen drying the morning catch on bamboo racks.", photo: PH.backwaters, time: "Morning", type: "Backwater", highlight: true },
      { name: "Jatayu Earth's Center", description: "Home to the world's largest bird sculpture — 200 feet of sculpted mythology on a cliff-top, with a cable car and adventure park.", photo: PH.lushHills, time: "Afternoon", type: "Heritage" },
      { name: "Thenmala Ecotourism", description: "India's first planned eco-destination: suspension bridges over forest streams, deer parks, and an outdoor sculpture garden in pristine jungle.", photo: PH.waterfall, time: "Morning", type: "Nature" },
      { name: "Kollam Beach & Lighthouse", description: "A long crescent of dark sand with an old lighthouse. The evening breeze carries the scent of saltfish and jasmine from street vendors.", photo: PH.beachPalms, time: "Evening", type: "Beach" },
      { name: "Krishnapuram Palace Museum", description: "A Kerala-style palace from 1746 with gabled roofs and elaborate murals, housing the rare 'Gajendra Moksham' mural painting.", photo: PH.kochiClock, time: "Afternoon", type: "Heritage" },
    ],
  },
  {
    id: "pathanamthitta",
    name: "Pathanamthitta",
    tagline: "Pilgrim's Paradise",
    heroPhoto: PH.lushHills,
    description: "Dense forests cloak the Western Ghats above this quiet district. Ancient temples, wild elephant corridors, and the world's largest pilgrimage converge here.",
    attractions: [
      { name: "Sabarimala Temple", description: "Nestled at 914 metres in Periyar Tiger Reserve, this Ayyappa shrine draws 50 million pilgrims annually — one of Earth's largest religious gatherings.", photo: PH.decoratedElephant, time: "Full Day", type: "Temple", highlight: true },
      { name: "Gavi Ecotourism", description: "A pristine shola forest with grasslands, Nilgiri tahrs, and elephants. Night-sky camping in one of Kerala's darkest wilderness zones.", photo: PH.lushHills, time: "Full Day", type: "Wildlife", highlight: true },
      { name: "Konni Elephant Training Centre", description: "A centuries-old facility where mahouts train elephants for temple festivals using ancient Kerala methods passed down through generations.", photo: PH.elephants, time: "Morning", type: "Wildlife" },
      { name: "Perunthenaruvi Waterfalls", description: "A wide, multi-tiered cascade on the Pamba tributary, accessible via a forested trail through cardamom and pepper plantations.", photo: PH.waterfall, time: "Afternoon", type: "Nature" },
      { name: "Aranmula Snake Boat Race", description: "Kerala's oldest boat race on the sacred Pamba River — a procession of 100-foot snake boats in golden silk during the Onam festival.", photo: PH.houseboat, time: "Full Day", type: "Cultural" },
      { name: "Thiruvalla Sree Vallabha Temple", description: "An ancient Vishnu temple with a 10-day Krishnanattam festival and one of Kerala's most intricate Dravidian vimanas.", photo: PH.elephantFestival, time: "Morning", type: "Temple" },
    ],
  },
  {
    id: "alappuzha",
    name: "Alappuzha",
    nickname: "Alleppey",
    tagline: "Venice of the East",
    heroPhoto: PH.backwaters,
    description: "1,500 km of canals, backwaters, and lagoons weave through this low-lying district. Kerala's houseboat heartland pulses with snake boat races and paddy fields below sea level.",
    attractions: [
      { name: "Houseboat Backwater Cruise", description: "Drift through Vembanad Lake aboard a thatched kettuvallam, pausing at village jetties where kingfishers arrow into still green water.", photo: PH.backwaters, time: "Full Day", type: "Backwater", highlight: true },
      { name: "Nehru Trophy Boat Race", description: "Site of the world-famous snake boat race every August — 100 oarsmen synchronise strokes on a 130-foot wooden vessel to wild drumbeats.", photo: PH.houseboat, time: "Full Day", type: "Cultural", highlight: true },
      { name: "Kuttanad Paddy Fields", description: "The only place on Earth where farming occurs 1–2 metres below sea level, a mosaic of vivid green polders framed by palm-lined bunds.", photo: PH.marshSunset, time: "Morning", type: "Nature" },
      { name: "Alleppey Beach & Old Pier", description: "A British-built pier stretching 137 metres into the sea. Best at dawn when the fishing fleet returns with the night's haul.", photo: PH.beachPalms, time: "Evening", type: "Beach" },
      { name: "Ambalappuzha Sree Krishna Temple", description: "A 15th-century temple famed for 'palpayasam' — sweet rice porridge served daily as prasad, its legend traced to a chess match with Krishna.", photo: PH.decoratedElephant, time: "Afternoon", type: "Temple" },
      { name: "Marari Beach", description: "A pristine 7 km stretch fronted by a traditional fishing village where catamarans dot the shore and coconut groves provide perfect shade.", photo: PH.beachBoat, time: "Evening", type: "Beach" },
      { name: "Pathiramanal Bird Island", description: "A tiny island in Vembanad Lake hosting 50 migratory species including the rare Golden Oriole. Accessible only by boat at dawn.", photo: PH.waterTrees, time: "Morning", type: "Wildlife" },
    ],
  },
  {
    id: "kottayam",
    name: "Kottayam",
    tagline: "Land of Letters, Latex & Lakes",
    heroPhoto: PH.waterTrees,
    description: "100% literacy, vast rubber estates, and dramatic lakeside terrain define Kerala's most unique district — where Syrian Christian churches stand beside ancient Hindu temples.",
    attractions: [
      { name: "Kumarakom Bird Sanctuary", description: "A decommissioned rubber plantation transformed into a wetland paradise on Vembanad's shore. December draws thousands of migratory Siberian storks.", photo: PH.waterTrees, time: "Morning", type: "Wildlife", highlight: true },
      { name: "Vembanad Lake Houseboat", description: "Glide across Kerala's longest lake — 96 km of open water reflecting dramatic cloud formations. Early morning reveals dolphins near the mouth.", photo: PH.houseboat, time: "Full Day", type: "Backwater", highlight: true },
      { name: "Ettumanur Mahadeva Temple", description: "A 16th-century temple celebrated for its massive bronze lamp tower and spectacular Ezharaponnana — a procession of 7.5 golden elephants.", photo: PH.decoratedElephant, time: "Afternoon", type: "Temple" },
      { name: "Illikkal Kallu Viewpoint", description: "A solitary 3,800 ft boulder rising from the Cardamom Hills, providing a 360° panorama over rubber and pepper plantations.", photo: PH.munnarHills, time: "Morning", type: "Hills" },
      { name: "Aruvikkuzhi Waterfall", description: "A secluded waterfall flanked by ancient rubber trees, a short forest walk from a centuries-old St. George Church.", photo: PH.waterfall, time: "Afternoon", type: "Nature" },
      { name: "Meenachil River & Pala Town", description: "A convergence of Syrian Christian culture: ancient basilicas, riverside markets selling jackfruit pickles, and valley views from forested ridgelines.", photo: PH.marshSunset, time: "Evening", type: "Cultural" },
    ],
  },
  {
    id: "idukki",
    name: "Idukki",
    tagline: "Heart of the Spice Highlands",
    heroPhoto: PH.munnarTea,
    description: "The highest district in Kerala contains South India's tallest peak, Asia's first arch dam, and the world's richest cardamom forests — a landscape of perpetual mist and emerald slopes.",
    attractions: [
      { name: "Munnar Tea Gardens", description: "Colonial-era estates blanket the Nilgiris at 1,600 metres. The Tata Tea Museum chronicles 150 years of plantation history and Raj-era life.", photo: PH.munnarTea, time: "Morning", type: "Hills", highlight: true },
      { name: "Eravikulam National Park", description: "Last stronghold of the endangered Nilgiri tahr. Montane shola grasslands bloom with Neelakurinji flowers once every 12 years — turning the hills violet.", photo: PH.munnarHills, time: "Morning", type: "Wildlife", highlight: true },
      { name: "Thekkady / Periyar Tiger Reserve", description: "Cruise Periyar Lake at dusk to spot wild elephants gathering at the waterline, with tigers tracked by resident tribal guides through the forest.", photo: PH.elephants, time: "Afternoon", type: "Wildlife", highlight: true },
      { name: "Mattupetty Dam & Shola Forest", description: "A scenic reservoir at 1,700 metres surrounded by ancient shola forests. The adjacent dairy farm demonstrates high-altitude cattle breeding from the 1960s.", photo: PH.waterTrees, time: "Afternoon", type: "Nature" },
      { name: "Vagamon Meadows", description: "Pine forests and mist-filled valleys ring this secluded plateau. Paragliding launches at dawn above a sea of cloud stretching to the plains.", photo: PH.lushHills, time: "Full Day", type: "Hills" },
      { name: "Anamudi Summit Trek", description: "South India's highest peak at 2,695 metres. The permitted ascent through Eravikulam traverses grasslands populated by tahr and lion-tailed macaque.", photo: PH.lushHills, time: "Full Day", type: "Hills" },
      { name: "Chinnar Wildlife Sanctuary", description: "Dry deciduous forest hosting the rare Indian giant grizzled squirrel. Rock-cut caves and ancient tribal dolmens line the ridgeline.", photo: PH.munnarHills, time: "Morning", type: "Wildlife" },
      { name: "Ramakkalmedu Wind Farm", description: "A high plateau overlookingTamil Nadu, studded with wind turbines. According to legend, Rama stood here before leaping to Lanka.", photo: PH.munnarHills, time: "Evening", type: "Hills" },
      { name: "Pampadum Shola National Park", description: "A pocket of primeval montane forest sheltering 160 species of orchids and the rare Palani laughingthrush found only in these highlands.", photo: PH.lushHills, time: "Afternoon", type: "Nature" },
    ],
  },
  {
    id: "ernakulam",
    name: "Ernakulam",
    nickname: "Kochi",
    tagline: "Queen of the Arabian Sea",
    heroPhoto: PH.fortKochi,
    description: "Five centuries of trade have layered Fort Kochi with Portuguese churches, Jewish synagogues, Dutch palaces, and British warehouses — the most cosmopolitan square mile in India.",
    attractions: [
      { name: "Fort Kochi Heritage Quarter", description: "Wander cobblestone lanes past Dutch townhouses, spice warehouses, and St. Francis Church — the oldest European church in India, where Vasco da Gama was once buried.", photo: PH.fortKochi, time: "Morning", type: "Heritage", highlight: true },
      { name: "Chinese Fishing Nets at Sunset", description: "Cantilevered 14th-century fishing nets frame the perfect Kerala sunset. Buy the catch directly from the fishermen for an impromptu courtyard barbecue.", photo: PH.fishingNets, time: "Evening", type: "Heritage", highlight: true },
      { name: "Mattancherry Palace Murals", description: "The Dutch Palace's interior walls are covered in the finest Kerala mural painting — 300-year-old mythological narratives in rich natural pigments.", photo: PH.kochiClock, time: "Afternoon", type: "Heritage" },
      { name: "Paradesi Synagogue, Jew Town", description: "A 16th-century synagogue with Belgian chandeliers and hand-painted Chinese floor tiles, surrounded by antique shops selling colonial curiosities.", photo: PH.fortKochi, time: "Afternoon", type: "Heritage" },
      { name: "Marine Drive Promenade", description: "A 2 km lakeside boardwalk lined with eateries and kiosks. By night, Kochi's high-rises reflect on Vembanad Lake in copper and gold.", photo: PH.marshSunset, time: "Evening", type: "Cultural" },
      { name: "Cherai Beach", description: "30 km from the city, 15 km of fine white sand with dolphins in the surf and black-and-white lighthouses marking the backwater inlets.", photo: PH.beachBoat, time: "Morning", type: "Beach" },
      { name: "Kerala Folklore Museum", description: "A 19th-century tharavad reassembled as a museum of 5,000 antiques — temple jewellery, palanquins, folk instruments, and ceremonial oil lamps.", photo: PH.kochiClock, time: "Afternoon", type: "Cultural" },
      { name: "Vypeen Island Ferry", description: "A 10-minute public ferry from Fort Kochi to a quiet island of fishing hamlets where artisanal boat-building traditions remain proudly alive.", photo: PH.houseboat, time: "Morning", type: "Backwater" },
      { name: "Hill Palace, Tripunithura", description: "The largest archaeological museum in Kerala — 49 buildings of a former royal palace holding gold crowns, palanquins, and coronation thrones.", photo: PH.kochiClock, time: "Afternoon", type: "Heritage" },
    ],
  },
  {
    id: "thrissur",
    name: "Thrissur",
    tagline: "Cultural Capital of Kerala",
    heroPhoto: PH.elephantFestival,
    description: "The rhythmic thunder of chenda drums and the sight of 100 caparisoned elephants define this city built around Vadakkumnathan Temple. Kerala's arts beat most powerfully here.",
    attractions: [
      { name: "Athirapally Waterfalls", description: "The 'Niagara of India' — an 80-foot wide curtain of water crashing through a volcanic gorge. The surrounding forest is one of the last habitats of the Great Hornbill.", photo: PH.waterfall, time: "Morning", type: "Nature", highlight: true },
      { name: "Thrissur Pooram Festival", description: "The world's most spectacular temple festival: 100 decorated elephants in two facing processions as percussionists play the loudest chenda ensemble on Earth.", photo: PH.elephantFestival, time: "Full Day", type: "Cultural", highlight: true },
      { name: "Guruvayur Sri Krishna Temple", description: "One of India's richest temples, drawing 80,000 worshippers daily. The temple elephant sanctuary at Punnathur Kotta holds 50 royal elephants.", photo: PH.decoratedElephant, time: "Morning", type: "Temple", highlight: true },
      { name: "Kerala Kalamandalam", description: "The premier academy of classical Kerala arts. Watch morning rehearsals of Kathakali, Mohiniyattam, and the 2,000-year-old Koodiyattam performance art.", photo: PH.elephants, time: "Morning", type: "Cultural" },
      { name: "Vadakkumnathan Kshetram", description: "An ancient Shiva temple at the city's heart, its towering gopuram illuminated with thousands of lamps during the April Pooram festival each year.", photo: PH.kochiClock, time: "Afternoon", type: "Temple" },
      { name: "Peechi-Vazhani Wildlife Sanctuary", description: "A forested reservoir teeming with civets, sambar deer, and the rare Great Hornbill. The river trail at dusk is one of Kerala's finest birding walks.", photo: PH.waterTrees, time: "Afternoon", type: "Wildlife" },
      { name: "Cheraman Juma Masjid", description: "The first mosque built in India in 629 AD, by Malik Ibn Dinar. A small, ancient building where Muslims and Hindus have worshipped together for 1,400 years.", photo: PH.kochiClock, time: "Afternoon", type: "Heritage" },
    ],
  },
  {
    id: "palakkad",
    name: "Palakkad",
    tagline: "Gateway to Kerala",
    heroPhoto: PH.fortKochi,
    description: "The Palakkad Gap — a 30 km break in the Western Ghats — has shaped this district's history, climate, and culture. Forts, forests, and high-altitude farms define the interior.",
    attractions: [
      { name: "Palakkad Fort", description: "A remarkably intact 18th-century Hyder Ali fort in the heart of the city. Its moat, bastions, and underground tunnels are among the best-preserved in South India.", photo: PH.fortKochi, time: "Morning", type: "Heritage", highlight: true },
      { name: "Silent Valley National Park", description: "The last undisturbed tropical rainforest in South Asia — a UNESCO biosphere with 1,000 flowering plant species and the endangered lion-tailed macaque.", photo: PH.lushHills, time: "Full Day", type: "Wildlife", highlight: true },
      { name: "Malampuzha Dam & Fantasy Park", description: "Kerala's largest irrigation dam commands a dramatic reservoir. Mythological cave paintings in the Yakshi Caves and a sprawling fantasy park adjoin the dam.", photo: PH.waterTrees, time: "Afternoon", type: "Nature" },
      { name: "Nelliyampathy Hills", description: "At 1,600 metres, mist rolls over cardamom and coffee estates. Sungam Viewpoint provides a 180° panorama over the Anaimalai ranges into Tamil Nadu.", photo: PH.munnarTea, time: "Full Day", type: "Hills" },
      { name: "Parambikulam Tiger Reserve", description: "Core tiger habitat with teak trees carbon-dated to 3,000 years old. Night drives reveal leopards, dholes, and the massive Conolly's Plot teak.", photo: PH.elephants, time: "Full Day", type: "Wildlife" },
      { name: "Meenvallam Waterfalls", description: "A hidden 40-metre cascade in the Nelliyampathy foothills, reached through an ancient orange grove — perfect for secluded picnics.", photo: PH.waterfall, time: "Morning", type: "Nature" },
    ],
  },
  {
    id: "malappuram",
    name: "Malappuram",
    tagline: "Land of Hills and Valleys",
    heroPhoto: PH.marshSunset,
    description: "A culturally rich district shaped by Mappila Muslim heritage, ancient Hindu temples, and the Bharathapuzha River. Nilambur's teak forests were the first commercially planted in the world.",
    attractions: [
      { name: "Nilambur Teak Museum", description: "The world's first teak plantation, established 1844. A museum documents British foresters who transformed the Nilambur valley into a teak empire that stands today.", photo: PH.waterTrees, time: "Morning", type: "Heritage", highlight: true },
      { name: "Kadalundi Bird Sanctuary", description: "An estuary island complex where the river meets the sea. November to April brings 60 migratory species including herons, terns, and occasional flamingos.", photo: PH.marshSunset, time: "Morning", type: "Wildlife", highlight: true },
      { name: "Thirunavaya Navamukunda Temple", description: "A sacred confluence of three rivers where the ancient 'Mamangam' festival once assembled over a million pilgrims — the world's largest medieval gathering.", photo: PH.decoratedElephant, time: "Afternoon", type: "Temple" },
      { name: "Kottakkunnu Hilltop Park", description: "A natural hillock in Malappuram town with a heritage amphitheatre. An open-air venue at sunset offering panoramic views over the district.", photo: PH.lushHills, time: "Evening", type: "Nature" },
      { name: "Adyanpara Waterfalls", description: "A wide, gushing cascade in a forested valley, reached via a scenic trail through paddy and banana plantations on the Nilambur border.", photo: PH.waterfall, time: "Morning", type: "Nature" },
      { name: "Tirur — Mappila Culture Lane", description: "The heartland of Malabar Mappila music, cuisine, and craft. Sample Malabari biryani and browse shops where Tirur beedi-rolling and knife-making survive as village industries.", photo: PH.kochiClock, time: "Afternoon", type: "Cultural" },
    ],
  },
  {
    id: "kozhikode",
    name: "Kozhikode",
    nickname: "Calicut",
    tagline: "City of Spices",
    heroPhoto: PH.fishingNets,
    description: "Where Vasco da Gama landed in 1498, changing the world. A city of Arab merchants, Zamorin kings, and the finest Malabar cuisine — black pepper and cardamom still trade on the same ghats.",
    attractions: [
      { name: "Kappad Beach — Vasco's Landing", description: "On this beach in 1498, Vasco da Gama first set foot on Indian soil. A stone monument marks the exact spot where the Age of Discovery reached Asia.", photo: PH.beachPalms, time: "Morning", type: "Heritage", highlight: true },
      { name: "Beypore — The Ancient Port", description: "Arab dhow boats (uru) have been hand-built here for 1,500 years without blueprints. Watch Khalasi craftsmen launch a completed vessel into the Kallai River.", photo: PH.fishingNets, time: "Morning", type: "Heritage", highlight: true },
      { name: "Kozhikode Beach & Fisherman's Pier", description: "The longest pier in Kerala extends into the sea. Buy fresh fish at the morning market where Malabar dhow captains auction the night's catch.", photo: PH.beachBoat, time: "Evening", type: "Beach" },
      { name: "Mishkal Mosque", description: "A 600-year-old mosque unique for its multi-tiered sloping roof — a blend of indigenous Kerala timber architecture with Islamic geometry, built without steel.", photo: PH.kochiClock, time: "Afternoon", type: "Heritage" },
      { name: "Mananchira Square", description: "A 16th-century royal tank garden surrounded by colonial buildings — the Zamorin's private bathing tank, now filled with lily pads and afternoon concerts.", photo: PH.waterTrees, time: "Afternoon", type: "Cultural" },
      { name: "Thusharagiri Waterfalls", description: "Three cascades in dense rainforest accessible by a 3 km trek. The highest drop — 75 metres — plunges into a freshwater pool deep enough for swimming.", photo: PH.waterfall, time: "Morning", type: "Nature" },
      { name: "Sweet Street (Mithaisala)", description: "Sample Kozhikode's celebrated halwa, banana fritters, and Malabar biryani in a century-old lane of sweet shops from hand-painted wooden storefronts.", photo: PH.kochiClock, time: "Afternoon", type: "Cultural" },
    ],
  },
  {
    id: "wayanad",
    name: "Wayanad",
    tagline: "Land of Forests",
    heroPhoto: PH.munnarHills,
    description: "Tribal communities have inhabited these primeval highlands for 10,000 years. Prehistoric caves, towering peaks, and vast wildlife sanctuaries are perfumed by coffee and pepper plantations.",
    attractions: [
      { name: "Chembra Peak Trek", description: "A 6-hour ascent to 2,100 metres, passing a perfectly heart-shaped lake at 1,800m. The summit panorama spans Wayanad's entire forested plateau.", photo: PH.lushHills, time: "Full Day", type: "Hills", highlight: true },
      { name: "Edakkal Caves", description: "Prehistoric rock engravings from 6,000 BC line the walls of a natural fissure cave — the earliest human record found in Kerala, depicting trade, war, and ceremony.", photo: PH.munnarHills, time: "Morning", type: "Heritage", highlight: true },
      { name: "Muthanga Wildlife Sanctuary", description: "Over 1,400 wild elephants range across this forest bordering Nagarhole. Dawn jeep safaris in the dry season offer near-guaranteed elephant sightings.", photo: PH.elephants, time: "Morning", type: "Wildlife", highlight: true },
      { name: "Banasura Sagar Dam", description: "India's largest earthen dam creates a vast blue reservoir in the Western Ghats. Island camping between June and September when water levels rise dramatically.", photo: PH.waterTrees, time: "Afternoon", type: "Nature" },
      { name: "Soochipara Falls", description: "A three-tiered 200-metre cascade through ancient rainforest. Swim in the plunge pool while macaques observe curiously from the overhanging canopy.", photo: PH.waterfall, time: "Morning", type: "Nature" },
      { name: "Pookode Lake", description: "A forest-fringed freshwater lake at 770 metres, rowing distance from Kerala's oldest rubber plantation. Rowing boats and a nature interpretation centre surround it.", photo: PH.waterTrees, time: "Afternoon", type: "Nature" },
      { name: "Tribal Heritage Museum, Ambalavayal", description: "A museum documenting the artefacts, governance systems, and agricultural techniques of Wayanad's six indigenous tribal communities.", photo: PH.kochiClock, time: "Afternoon", type: "Cultural" },
    ],
  },
  {
    id: "kannur",
    name: "Kannur",
    nickname: "Cannanore",
    tagline: "Land of Looms and Lores",
    heroPhoto: PH.beachBoat,
    description: "A north Kerala district where Theyyam — the most spectacular ritual performance art on Earth — takes place in village courtyards from November to May. Backed by a fierce handloom industry.",
    attractions: [
      { name: "Theyyam at Parassinikadavu", description: "The most accessible venue for Theyyam — a ritual where performers become living deities, with costumes 8 feet tall and fire-walking at midnight before hundreds of devotees.", photo: PH.elephantFestival, time: "Evening", type: "Cultural", highlight: true },
      { name: "Fort St. Angelo", description: "A Portuguese fort built in 1505 on a dramatic sea cliff, later expanded by Dutch and British. Watch the sunset from cannon-lined battlements over the Arabian Sea.", photo: PH.bekalFort, time: "Evening", type: "Heritage", highlight: true },
      { name: "Muzhappilangad Drive-In Beach", description: "Asia's longest drive-in beach — 4 km of firm sand on which vehicles are driven. Cyclists and motorcyclists race along the surf line at golden hour.", photo: PH.beachBoat, time: "Evening", type: "Beach" },
      { name: "Payyambalam Beach Gardens", description: "A long beachfront park with a bronze sculpture garden, children's play zones, and panoramic terraces above the crashing north Kerala surf.", photo: PH.beachPalms, time: "Evening", type: "Beach" },
      { name: "Handloom Weaving Cooperative", description: "Kannur supplies 60% of India's handloom fabric. Visit a family cooperative where traditional patterns are hand-set on century-old frame looms.", photo: PH.kochiClock, time: "Morning", type: "Cultural" },
      { name: "Ezhimala Hill", description: "A forested hill rising from the sea, sacred to both Hindu and Muslim communities, crowned by a Moorish-domed mosque and 360° sea views.", photo: PH.lushHills, time: "Afternoon", type: "Heritage" },
      { name: "Keezhara Waterfall", description: "A lesser-known triple cascade in a cardamom valley near Iritty. The forest path crosses two bamboo bridges to reach the cool swimming hole below.", photo: PH.waterfall, time: "Morning", type: "Nature" },
    ],
  },
  {
    id: "kasaragod",
    name: "Kasaragod",
    tagline: "Land of Seven Languages",
    heroPhoto: PH.bekalFort,
    description: "Seven languages — Malayalam, Tulu, Kannada, Konkani, Marathi, Urdu, and Beary — are spoken here. The northernmost district holds Kerala's most magnificent fort, overlooking the Arabian Sea.",
    attractions: [
      { name: "Bekal Fort", description: "The largest and best-preserved fort in Kerala — 40 acres of laterite ramparts on a headland surrounded on three sides by the Arabian Sea. Sunset here is legendary.", photo: PH.bekalFort, time: "Evening", type: "Heritage", highlight: true },
      { name: "Kappil Beach Estuary", description: "Where a palm-fringed lagoon meets the sea — stand on the narrow sandbar between backwater and surf for two entirely different blue horizons simultaneously.", photo: PH.beachBoat, time: "Morning", type: "Beach", highlight: true },
      { name: "Chandragiri Fort & Estuary Cruise", description: "A 17th-century fort on the Chandragiri River with a small museum and a daily sunset cruise past mangroves and ancient Arab trading posts.", photo: PH.fortKochi, time: "Afternoon", type: "Heritage" },
      { name: "Ananthapura Lake Temple", description: "The only lake temple in Kerala, built on an islet in a freshwater lake. A giant crocodile lives in the lake — its presence revered as sacred for centuries.", photo: PH.waterTrees, time: "Morning", type: "Temple" },
      { name: "Valiyaparamba Backwaters", description: "An island cluster accessible only by country boat. Paddle through mangrove channels, stopping at quiet villages for toddy and fish curry.", photo: PH.backwaters, time: "Afternoon", type: "Backwater" },
      { name: "Malik Deenar Mosque", description: "One of the oldest mosques in India, supposedly built in the 7th century by one of the Prophet's companions. A simple, ancient structure of profound spiritual gravity.", photo: PH.kochiClock, time: "Morning", type: "Heritage" },
      { name: "Nileswaram Temple & River", description: "An ancient temple town on the Nileswara River with year-round boat processions. The surrounding teak forests hold trees from the Mughal era.", photo: PH.marshSunset, time: "Evening", type: "Cultural" },
    ],
  },
];

// ── Utilities ─────────────────────────────────────────────────────────────────
const DURATION_OPTIONS = [
  { days: 1, label: "1 Day",   sub: "Quick visit" },
  { days: 2, label: "2 Days",  sub: "Weekend trip" },
  { days: 3, label: "3 Days",  sub: "Short break" },
  { days: 5, label: "5 Days",  sub: "Recommended" },
  { days: 7, label: "7 Days",  sub: "Full week" },
];

function buildItinerary(attractions: Attraction[], targetDays: number): Attraction[][] {
  const places = attractions.slice(0, targetDays * 3);
  const days: Attraction[][] = [];
  for (let i = 0; i < targetDays; i++) {
    const chunk = places.slice(i * 3, i * 3 + 3);
    if (chunk.length > 0) days.push(chunk);
  }
  return days;
}

const TYPE_COLORS: Record<AttractionType, string> = {
  Beach:     "bg-sky-100 text-sky-800",
  Heritage:  "bg-amber-100 text-amber-800",
  Nature:    "bg-emerald-100 text-emerald-800",
  Wildlife:  "bg-orange-100 text-orange-800",
  Cultural:  "bg-purple-100 text-purple-800",
  Backwater: "bg-teal-100 text-teal-800",
  Hills:     "bg-green-100 text-green-800",
  Temple:    "bg-red-100 text-red-800",
};

function TimeIcon({ time }: { time: TimeOfDay }) {
  const cls = "w-3 h-3";
  if (time === "Morning")   return <Sun className={cls} />;
  if (time === "Afternoon") return <Sunset className={cls} />;
  if (time === "Evening")   return <Moon className={cls} />;
  return <Calendar className={cls} />;
}

// ── Sub-components ─────────────────────────────────────────────────────────────
function DistrictCard({ district, selected, onClick }: {
  district: District;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl text-left transition-all duration-300 focus:outline-none ${
        selected
          ? "ring-2 ring-offset-2 ring-offset-[#0c2014] ring-[#c8860c] scale-[1.02]"
          : "hover:scale-[1.02] hover:shadow-2xl"
      }`}
    >
      <div className="relative h-48 bg-[#1a4a2e]">
        <img
          src={photo(district.heroPhoto, 400, 280)}
          alt={district.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        {selected && (
          <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#c8860c] flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="font-display text-white font-semibold text-lg leading-tight">{district.name}</p>
        {district.nickname && (
          <p className="text-white/60 text-xs mt-0.5">{district.nickname}</p>
        )}
        <p className="text-[#c8860c] text-xs mt-1 font-medium">{district.tagline}</p>
      </div>
    </button>
  );
}

function AttractionCard({ attraction, index }: { attraction: Attraction; index: number }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <div className="relative h-44 bg-[#1a4a2e] flex-shrink-0">
        <img
          src={photo(attraction.photo, 500, 340)}
          alt={attraction.name}
          className="w-full h-full object-cover"
        />
        {attraction.highlight && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-[#c8860c] text-white text-[10px] font-semibold px-2 py-1 rounded-full">
            <Star className="w-3 h-3 fill-white" />
            Must See
          </div>
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#0c2014] text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h4 className="font-display font-semibold text-[#0c2014] text-base leading-snug flex-1">{attraction.name}</h4>
        </div>
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${TYPE_COLORS[attraction.type]}`}>
            {attraction.type}
          </span>
          <span className="flex items-center gap-1 text-[10px] text-[#7a6a55] font-medium">
            <TimeIcon time={attraction.time} />
            {attraction.time}
          </span>
        </div>
        <p className="text-[#7a6a55] text-sm leading-relaxed flex-1">{attraction.description}</p>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedDays, setSelectedDays] = useState<number | null>(null);
  const [view, setView] = useState<"home" | "itinerary">("home");
  const durationRef = useRef<HTMLDivElement>(null);

  const selectedDistrict = DISTRICTS.find(d => d.id === selectedId) ?? null;

  function handleDistrictClick(id: string) {
    setSelectedId(id);
    setSelectedDays(null);
    setTimeout(() => {
      durationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function handleViewItinerary() {
    if (selectedDistrict && selectedDays) setView("itinerary");
  }

  function handleBack() {
    setView("home");
  }

  if (view === "itinerary" && selectedDistrict && selectedDays) {
    const itinerary = buildItinerary(selectedDistrict.attractions, selectedDays);
    return (
      <div className="min-h-screen bg-background font-body">
        {/* Itinerary header */}
        <div className="relative h-72 md:h-96 bg-[#0c2014] overflow-hidden">
          <img
            src={photo(selectedDistrict.heroPhoto, 1400, 700)}
            alt={selectedDistrict.name}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
          <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium w-fit"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to destinations
            </button>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-[#c8860c]" />
                <span className="text-[#c8860c] text-sm font-semibold tracking-widest uppercase">Kerala</span>
              </div>
              <h1 className="font-display text-white text-4xl md:text-6xl font-bold leading-tight">
                {selectedDistrict.name}
              </h1>
              {selectedDistrict.nickname && (
                <p className="text-white/60 text-lg mt-1">{selectedDistrict.nickname}</p>
              )}
              <div className="flex items-center gap-3 mt-3 flex-wrap">
                <span className="bg-[#c8860c] text-white text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedDays}-Day Itinerary
                </span>
                <span className="text-white/70 text-sm">
                  {selectedDistrict.attractions.slice(0, selectedDays * 3).length} places to visit
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* About strip */}
        <div className="bg-[#0c2014] text-[#f5ede0]/80 px-6 md:px-10 py-5 text-sm md:text-base leading-relaxed border-b border-white/10">
          <span className="text-[#c8860c] font-semibold mr-2">About this destination —</span>
          {selectedDistrict.description}
        </div>

        {/* Day-by-day itinerary */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          {itinerary.map((dayAttractions, dayIndex) => (
            <div key={dayIndex} className="mb-14">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0c2014] text-[#f5ede0] flex items-center justify-center font-display font-bold text-base flex-shrink-0">
                    {dayIndex + 1}
                  </div>
                  <div>
                    <h2 className="font-display text-[#0c2014] text-2xl font-bold">Day {dayIndex + 1}</h2>
                    <p className="text-[#7a6a55] text-xs">
                      {dayAttractions.map(a => a.time).join(" · ")}
                    </p>
                  </div>
                </div>
                <div className="flex-1 h-px bg-border" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {dayAttractions.map((attraction, i) => (
                  <AttractionCard key={i} attraction={attraction} index={i} />
                ))}
              </div>
            </div>
          ))}

          {/* Footer CTA */}
          <div className="mt-8 text-center border-t border-border pt-10">
            <p className="font-display text-[#0c2014] text-xl font-semibold mb-2">Ready to explore more of Kerala?</p>
            <p className="text-[#7a6a55] text-sm mb-5">14 districts, countless stories.</p>
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-2 bg-[#0c2014] text-[#f5ede0] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#1e4a30] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Explore another district
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-body">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <div className="relative h-[70vh] min-h-[500px] bg-[#0c2014] overflow-hidden">
        <img
          src={photo(PH.backwatersSunset, 1400, 900)}
          alt="Kerala backwaters at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-[#0c2014]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-10 bg-[#c8860c]" />
            <span className="text-[#c8860c] text-xs font-semibold tracking-[0.25em] uppercase">God's Own Country</span>
            <div className="h-px w-10 bg-[#c8860c]" />
          </div>
          <h1 className="font-display text-white text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4">
            Discover<br />
            <span className="italic text-[#c8860c]">Kerala</span>
          </h1>
          <p className="text-white/70 text-base md:text-lg max-w-xl leading-relaxed">
            Plan your perfect journey across 14 magnificent districts — backwaters, hill stations, ancient temples, and pristine beaches.
          </p>
          <a
            href="#districts"
            className="mt-8 inline-flex items-center gap-2 bg-[#c8860c] hover:bg-[#b07710] text-white px-7 py-3.5 rounded-full text-sm font-semibold transition-colors"
          >
            Explore Districts
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40">
          <span className="text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/20" />
        </div>
      </div>

      {/* ── District selection ────────────────────────────────────────── */}
      <div id="districts" className="bg-[#0c2014] px-4 md:px-8 lg:px-12 pt-16 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="text-[#c8860c] text-xs font-semibold tracking-[0.2em] uppercase mb-2">Step 1 of 2</p>
            <h2 className="font-display text-[#f5ede0] text-3xl md:text-4xl font-bold">Choose Your Destination</h2>
            <p className="text-[#f5ede0]/50 text-sm mt-2">Select one of Kerala's 14 districts to begin planning</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3">
            {DISTRICTS.map(district => (
              <DistrictCard
                key={district.id}
                district={district}
                selected={selectedId === district.id}
                onClick={() => handleDistrictClick(district.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Duration picker ───────────────────────────────────────────── */}
      <div
        ref={durationRef}
        className={`bg-[#0e2a18] border-t border-white/10 transition-all duration-500 overflow-hidden ${
          selectedDistrict ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {selectedDistrict && (
          <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-12">
            <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-16">
              {/* District preview */}
              <div className="flex-shrink-0 md:w-72">
                <div className="relative rounded-2xl overflow-hidden h-44 bg-[#1a4a2e]">
                  <img
                    src={photo(selectedDistrict.heroPhoto, 400, 280)}
                    alt={selectedDistrict.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <p className="font-display text-white font-bold text-xl">{selectedDistrict.name}</p>
                    <p className="text-[#c8860c] text-xs">{selectedDistrict.tagline}</p>
                  </div>
                </div>
                <p className="text-[#f5ede0]/60 text-sm mt-3 leading-relaxed">{selectedDistrict.description}</p>
              </div>

              {/* Duration selector */}
              <div className="flex-1">
                <p className="text-[#c8860c] text-xs font-semibold tracking-[0.2em] uppercase mb-2">Step 2 of 2</p>
                <h3 className="font-display text-[#f5ede0] text-2xl md:text-3xl font-bold mb-1">
                  How long are you staying?
                </h3>
                <p className="text-[#f5ede0]/50 text-sm mb-6">
                  We'll craft a personalised day-by-day itinerary for you
                </p>
                <div className="grid grid-cols-5 gap-2 mb-8">
                  {DURATION_OPTIONS.map(opt => (
                    <button
                      key={opt.days}
                      onClick={() => setSelectedDays(opt.days)}
                      className={`relative flex flex-col items-center justify-center py-4 rounded-xl border transition-all duration-200 focus:outline-none ${
                        selectedDays === opt.days
                          ? "bg-[#c8860c] border-[#c8860c] text-white scale-105 shadow-lg shadow-amber-900/30"
                          : "border-white/10 text-[#f5ede0]/70 hover:border-[#c8860c]/50 hover:text-[#f5ede0]"
                      }`}
                    >
                      <span className={`font-display font-bold text-lg ${selectedDays === opt.days ? "text-white" : ""}`}>{opt.label}</span>
                      <span className={`text-[10px] mt-0.5 ${selectedDays === opt.days ? "text-white/80" : "text-[#f5ede0]/40"}`}>{opt.sub}</span>
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleViewItinerary}
                  disabled={!selectedDays}
                  className={`flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-200 ${
                    selectedDays
                      ? "bg-[#f5ede0] text-[#0c2014] hover:bg-white shadow-lg"
                      : "bg-white/10 text-white/30 cursor-not-allowed"
                  }`}
                >
                  Build My Itinerary
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Feature strip ────────────────────────────────────────────── */}
      <div className="bg-background px-4 md:px-8 lg:px-12 py-16 border-t border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: MapPin,    title: "14 Districts",      desc: "From Kasaragod's ancient forts to Thiruvananthapuram's golden beaches" },
            { icon: Calendar,  title: "1 to 7 Days",       desc: "Flexible itineraries built around your schedule and pace of travel" },
            { icon: Star,      title: "Curated Picks",     desc: "Must-see attractions hand-selected for each region's defining character" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#0c2014] text-[#c8860c] flex items-center justify-center flex-shrink-0">
                <Icon className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="font-display text-[#0c2014] font-semibold text-base">{title}</h4>
                <p className="text-[#7a6a55] text-sm mt-1 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#0c2014] text-[#f5ede0]/40 text-xs text-center py-6 px-4">
        Kerala Travel Itinerary Planner · 14 Districts · God's Own Country
      </div>
    </div>
  );
}
