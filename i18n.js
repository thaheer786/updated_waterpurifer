/* ========== Bilingual Language Engine: Telugu (default) & English ========== */
(function () {
  const STORAGE_KEY = "balaji_lang";
  const DEFAULT_LANG = "te"; // Default website language: Telugu

  // Exact trimmed text -> Telugu dictionary covering all 6 pages
  const TE = {
    // Document Titles
    "Balaji Water Purifiers": "బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Water Purifiers — Balaji Water Purifiers": "వాటర్ ప్యూరిఫయర్లు — బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "RO Filtration Systems — Balaji Water Purifiers": "RO ఫిల్ట్రేషన్ సిస్టమ్స్ — బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Filter Cartridges & Spares — Balaji Water Purifiers": "ఫిల్టర్ కార్ట్రిడ్జ్‌లు & స్పేర్స్ — బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Industrial Filtration Units — Balaji Water Purifiers": "ఇండస్ట్రియల్ ఫిల్ట్రేషన్ యూనిట్లు — బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Services — Balaji Water Purifiers": "సేవలు — బాలాజీ వాటర్ ప్యూరిఫయర్స్",

    // Header & Meta
    "Guntur": "గుంటూరు",
    "GUNTUR": "గుంటూరు",
    "GST No.-": "GST నం.-",
    "Payment Protected": "పేమెంట్ సురక్షితం",
    "Call +91 81212 67508": "కాల్ +91 81212 67508",
    "80% Response rate": "80% స్పందన రేటు",
    "Admin Portal": "అడ్మిన్ పోర్టల్",

    // Navigation Bar
    "Our Product Range": "మా ఉత్పత్తుల శ్రేణి",
    "Home": "హోమ్",
    "Profile": "ప్రొఫైల్",
    "Services": "సేవలు",
    "Contact Us": "సంప్రదించండి",
    "Search": "వెతకండి",
    "Search Products/Services": "ఉత్పత్తులు/సేవలను వెతకండి",
    "Search services...": "సేవలను వెతకండి...",
    "Water Purifiers": "వాటర్ ప్యూరిఫయర్లు",
    "RO Filtration Systems": "RO ఫిల్ట్రేషన్ సిస్టమ్స్",
    "Filter Cartridges & Spares": "ఫిల్టర్ కార్ట్రిడ్జ్‌లు & స్పేర్స్",
    "Industrial Filtration Units": "ఇండస్ట్రియల్ ఫిల్ట్రేషన్ యూనిట్లు",
    "Spare Parts": "స్పేర్ పార్ట్స్",
    "Softeners": "సాఫ్ట్‌నర్లు",
    "Domestic — Balaji Water Purifiers": "డొమెస్టిక్ — బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Commercial — Balaji Water Purifiers": "కమర్షియల్ — బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Spare Parts — Balaji Water Purifiers": "స్పేర్ పార్ట్స్ — బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Softeners — Balaji Water Purifiers": "సాఫ్ట్‌నర్లు — బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Domestic (3)": "డొమెస్టిక్ (3)",
    "Commercial (5)": "కమర్షియల్ (5)",
    "Spare Parts (6)": "స్పేర్ పార్ట్స్ (6)",
    "Softeners (3)": "సాఫ్ట్‌నర్లు (3)",
    "View All Domestic": "అన్ని డొమెస్టిక్ ఉత్పత్తులు చూడండి",
    "View All Commercial": "అన్ని కమర్షియల్ ఉత్పత్తులు చూడండి",
    "View All Spare Parts": "అన్ని స్పేర్ పార్ట్స్ చూడండి",
    "View All Softeners": "అన్ని సాఫ్ట్‌నర్లు చూడండి",
    "80 GPD Domestic RO Water Purifier": "80 GPD డొమెస్టిక్ RO వాటర్ ప్యూరిఫయర్",
    "100 GPD Under-Sink Domestic RO System": "100 GPD అండర్-సింక్ డొమెస్టిక్ RO సిస్టమ్",
    "Home Mineral & Copper RO Purifier": "హోమ్ మినరల్ & కాపర్ RO ప్యూరిఫయర్",
    "Domestic Whole-House Water Softener (25 L)": "డొమెస్టిక్ హోల్-హౌస్ వాటర్ సాఫ్ట్‌నర్ (25 L)",
    "Commercial Automatic Water Softener (50 L)": "కమర్షియల్ ఆటోమేటిక్ వాటర్ సాఫ్ట్‌నర్ (50 L)",
    "Hard Water Scale & Resin Softener Vessel": "హార్డ్ వాటర్ స్కేల్ & రెసిన్ సాఫ్ట్‌నర్ వెసెల్",
    "25 L Resin": "25 L రెసిన్",
    "50 L Resin": "50 L రెసిన్",
    "Homes, Villas, Overhead Tanks": "ఇళ్లు, విల్లాలు, ఓవర్‌హెడ్ ట్యాంకులు",
    "Ion-Exchange Softener Vessel": "అయాన్-ఎక్స్‌ఛేంజ్ సాఫ్ట్‌నర్ వెసెల్",
    "/ Unit": "/ యూనిట్",
    "Trusted home RO water purifiers, under-sink filtration systems, and mineral copper purifiers crafted for healthy, great-tasting drinking water with doorstep installation and service in Guntur.": "గుంటూరులో డోర్‌స్టెప్ ఇన్‌స్టాలేషన్ మరియు సర్వీస్‌తో ఆరోగ్యకరమైన, రుచికరమైన తాగునీటి కోసం నమ్మకమైన గృహ RO వాటర్ ప్యూరిఫయర్లు, అండర్-సింక్ ఫిల్ట్రేషన్ సిస్టమ్స్ మరియు మినరల్ కాపర్ ప్యూరిఫయర్లు.",
    "Effective hard-water softening systems for homes, apartments, hotels, and industries in Guntur — preventing scale deposits in pipes, geysers, taps, and appliances.": "గుంటూరులోని ఇళ్లు, అపార్ట్‌మెంట్లు, హోటళ్లు మరియు పరిశ్రమల కోసం పైపులు, గీజర్లు మరియు ట్యాప్‌లలో స్కేల్ ఏర్పడకుండా నిరోధించే హార్డ్-వాటర్ సాఫ్ట్‌నింగ్ సిస్టమ్స్.",
    "Compact home purifier designed for borewell and municipal water, backed by Bajaj Finserv EMI and prompt service across Guntur.": "బోర్‌వెల్ మరియు మునిసిపల్ నీటి కోసం రూపొందించిన కాంపాక్ట్ హోమ్ ప్యూరిఫయర్ — బజాజ్ ఫిన్‌సర్వ్ EMI మరియు గుంటూరు అంతటా వేగవంతమైన సేవతో.",
    "Space-saving under-counter RO purification system ideal for modern modular kitchens with dedicated stainless steel faucet.": "ఆధునిక మాడ్యులర్ వంటగదులకు అనుకూలమైన అండర్-కౌంటర్ RO ప్యూరిఫికేషన్ సిస్టమ్.",
    "Restores essential natural minerals and balanced taste for safe everyday family drinking water.": "కుటుంబం ప్రతిరోజూ తాగడానికి అవసరమైన సహజ ఖనిజాలు మరియు సమతుల్య రుచిని అందిస్తుంది.",
    "Reduces hard water scaling on bathroom fittings, washing machines, and geysers for softer hair and skin.": "బాత్‌రూమ్ ఫిట్టింగ్‌లు, వాషింగ్ మెషీన్లు మరియు గీజర్లపై హార్డ్ వాటర్ స్కేలింగ్‌ను తగ్గిస్తుంది.",
    "Auto-regeneration water softener built for hotels, apartments, and commercial laundries handling hard borewell water.": "హోటళ్లు, అపార్ట్‌మెంట్లు మరియు కమర్షియల్ లాండ్రీల కోసం ఆటో-రీజనరేషన్ వాటర్ సాఫ్ట్‌నర్.",
    "Heavy-duty softener vessel assembly ideal as pre-treatment ahead of boilers, cooling towers, and RO plants.": "బాయిలర్లు, కూలింగ్ టవర్లు మరియు RO ప్లాంట్లకు ముందు ప్రీ-ట్రీట్‌మెంట్‌గా అనుకూలమైన హెవీ-డ్యూటీ సాఫ్ట్‌నర్ వెసెల్.",

    // Category Strip
    "Commercial Reverse Osmosis Systems": "కమర్షియల్ రివర్స్ ఆస్మోసిస్ సిస్టమ్స్",
    "Commercial Reverse Osmosis System": "కమర్షియల్ రివర్స్ ఆస్మోసిస్ సిస్టమ్",
    "RO Water Purifiers": "RO వాటర్ ప్యూరిఫయర్లు",
    "Reverse Osmosis Plants": "రివర్స్ ఆస్మోసిస్ ప్లాంట్లు",
    "Water Purifier Spare Parts": "వాటర్ ప్యూరిఫయర్ స్పేర్ పార్ట్స్",
    "Reverse Osmosis Plant Parts": "రివర్స్ ఆస్మోసిస్ ప్లాంట్ పార్ట్స్",
    "Domestic RO Components": "డొమెస్టిక్ RO భాగాలు",
    "Filters": "ఫిల్టర్లు",
    "Filters & Spares": "ఫిల్టర్లు & స్పేర్స్",
    "Water Purification Plants": "వాటర్ ప్యూరిఫికేషన్ ప్లాంట్లు",

    // Common Product Actions & Units
    "Get Quote": "కొటేషన్ పొందండి",
    "Get Best Quote": "ఉత్తమ కొటేషన్ పొందండి",
    "Get Best Price": "ఉత్తమ ధర పొందండి",
    "In Stock": "అందుబాటులో ఉంది",
    "Available": "అందుబాటులో ఉంది",
    "Free Delivery": "ఉచిత డెలివరీ",
    "Get Latest Price": "తాజా ధర పొందండి",
    "Request Callback": "కాల్‌బ్యాక్ కోరండి",
    "Product Brochure": "ఉత్పత్తి బ్రోచర్",
    "Yes! I am interested": "అవును! నాకు ఆసక్తి ఉంది",
    "View All": "అన్నీ చూడండి",
    "View All categories": "అన్ని వర్గాలను చూడండి",
    "View All Water Purifiers": "అన్ని వాటర్ ప్యూరిఫయర్లను చూడండి",
    "View All RO Systems": "అన్ని RO సిస్టమ్స్ చూడండి",
    "View All RO Filtration Systems": "అన్ని RO ఫిల్ట్రేషన్ సిస్టమ్స్ చూడండి",
    "View All Filters & Spares": "అన్ని ఫిల్టర్లు & స్పేర్స్ చూడండి",
    "View All Industrial Units": "అన్ని ఇండస్ట్రియల్ యూనిట్లను చూడండి",
    "/Piece": "/పీస్",
    "/ Piece": "/ పీస్",
    "1 Piece": "1 పీస్",
    "10 Piece": "10 పీసులు",
    "1 Unit": "1 యూనిట్",
    "1 Plant": "1 ప్లాంట్",
    "Minimum order quantity:": "కనీస ఆర్డర్ పరిమాణం:",

    // Product Titles
    "Commercial 100lph Ro Plant": "కమర్షియల్ 100 LPH RO ప్లాంట్",
    "100 LPH Commercial Reverse Osmosis System": "100 LPH కమర్షియల్ రివర్స్ ఆస్మోసిస్ సిస్టమ్",
    "100 Lph Commercial Reverse Osmosis System": "100 LPH కమర్షియల్ రివర్స్ ఆస్మోసిస్ సిస్టమ్",
    "100 LPH Commercial Reverse Osmosis Plant": "100 LPH కమర్షియల్ రివర్స్ ఆస్మోసిస్ ప్లాంట్",
    "100 Lph Commercial Ro Water Purifier": "100 LPH కమర్షియల్ RO వాటర్ ప్యూరిఫయర్",
    "100 Lph Ro Water Purifiers": "100 LPH RO వాటర్ ప్యూరిఫయర్లు",
    "100 LPH Commercial RO System": "100 LPH కమర్షియల్ RO సిస్టమ్",
    "100 LPH Commercial RO Water Purifiers": "100 LPH కమర్షియల్ RO వాటర్ ప్యూరిఫయర్లు",
    "100 LPH Industrial MS Skid RO Plant": "100 LPH ఇండస్ట్రియల్ MS స్కిడ్ RO ప్లాంట్",
    "100 LPH MS Skid RO Plant": "100 LPH MS స్కిడ్ RO ప్లాంట్",
    "50 Lph Ro Water Purifier": "50 LPH RO వాటర్ ప్యూరిఫయర్",
    "50 LPH RO Water Purifier": "50 LPH RO వాటర్ ప్యూరిఫయర్",
    "50 LPH Commercial RO Water Purifier": "50 LPH కమర్షియల్ RO వాటర్ ప్యూరిఫయర్",
    "50 LPH Automatic RO Filtration System": "50 LPH ఆటోమేటిక్ RO ఫిల్ట్రేషన్ సిస్టమ్",
    "50 LPH Automatic RO Unit": "50 LPH ఆటోమేటిక్ RO యూనిట్",
    "75 LPH RO System": "75 LPH RO సిస్టమ్",
    "75 LPH Stainless Steel Skid": "75 LPH స్టెయిన్‌లెస్ స్టీల్ స్కిడ్",
    "75 LPH Stainless Steel Skid RO System": "75 LPH స్టెయిన్‌లెస్ స్టీల్ స్కిడ్ RO సిస్టమ్",
    "75 LPH SS Skid RO System": "75 LPH SS స్కిడ్ RO సిస్టమ్",
    "35 LPH Sunexa Commercial Reverse Osmosis Plant": "35 LPH సునెక్సా కమర్షియల్ రివర్స్ ఆస్మోసిస్ ప్లాంట్",
    "35 LPH Commercial Reverse Osmosis System": "35 LPH కమర్షియల్ రివర్స్ ఆస్మోసిస్ సిస్టమ్",
    "35 LPH Commercial RO System": "35 LPH కమర్షియల్ RO సిస్టమ్",
    "35 LPH Commercial RO Filtration Unit": "35 LPH కమర్షియల్ RO ఫిల్ట్రేషన్ యూనిట్",
    "35 LPH Commercial RO Water Purifiers": "35 LPH కమర్షియల్ RO వాటర్ ప్యూరిఫయర్లు",
    "25 Lph Commercial Ro Plant Water Purifiers": "25 LPH కమర్షియల్ RO ప్లాంట్ వాటర్ ప్యూరిఫయర్లు",
    "25 Lph Commercial Ro System": "25 LPH కమర్షియల్ RO సిస్టమ్",
    "25 LPH Compact RO Filtration System": "25 LPH కాంపాక్ట్ RO ఫిల్ట్రేషన్ సిస్టమ్",
    "25 LPH RO Filtration System": "25 LPH RO ఫిల్ట్రేషన్ సిస్టమ్",
    "250 LPH Water Purification Plant": "250 LPH వాటర్ ప్యూరిఫికేషన్ ప్లాంట్",
    "250 LPH Industrial Water Purification Plant": "250 LPH ఇండస్ట్రియల్ వాటర్ ప్యూరిఫికేషన్ ప్లాంట్",
    "250 LPH Industrial Plant": "250 LPH ఇండస్ట్రియల్ ప్లాంట్",
    "500 LPH Industrial Reverse Osmosis Plant": "500 LPH ఇండస్ట్రియల్ రివర్స్ ఆస్మోసిస్ ప్లాంట్",
    "500 LPH Industrial RO Plant": "500 LPH ఇండస్ట్రియల్ RO ప్లాంట్",
    "500 LPH Reverse Osmosis Plant": "500 LPH రివర్స్ ఆస్మోసిస్ ప్లాంట్",
    "Commercial Ro Water Purifier": "కమర్షియల్ RO వాటర్ ప్యూరిఫయర్",
    "Heavy-Duty Commercial RO Cabinet Unit": "హెవీ-డ్యూటీ కమర్షియల్ RO క్యాబినెట్ యూనిట్",
    "80 GPD Sunexa Domestic RO Membrane": "80 GPD సునెక్సా డొమెస్టిక్ RO మెంబ్రేన్",
    "80 GPD Domestic RO Membrane": "80 GPD డొమెస్టిక్ RO మెంబ్రేన్",
    "100gpd Ro Membrane": "100 GPD RO మెంబ్రేన్",
    "100 GPD RO Membrane": "100 GPD RO మెంబ్రేన్",
    "110 GPD RO Membrane": "110 GPD RO మెంబ్రేన్",
    "Ro Filter Mineral Cartridges": "RO ఫిల్టర్ మినరల్ కార్ట్రిడ్జ్‌లు",
    "RO Filter Mineral Cartridge": "RO ఫిల్టర్ మినరల్ కార్ట్రిడ్జ్",
    "PP Spun Water Filter Cartridge Set": "PP స్పన్ వాటర్ ఫిల్టర్ కార్ట్రిడ్జ్ సెట్",
    "Mlt Filter Cartridge": "MLT ఫిల్టర్ కార్ట్రిడ్జ్",
    "MLT Filter Cartridge": "MLT ఫిల్టర్ కార్ట్రిడ్జ్",
    "Inline Sediment Filter": "ఇన్‌లైన్ సెడిమెంట్ ఫిల్టర్",
    "sunexa carbon inline filter": "సునెక్సా కార్బన్ ఇన్‌లైన్ ఫిల్టర్",

    // Product Spec Table Keys & Values
    "Capacity": "సామర్థ్యం",
    "Purification Capacity": "శుద్ధి సామర్థ్యం",
    "Purification Technology": "శుద్ధి సాంకేతికత",
    "Brand": "బ్రాండ్",
    "Automation Grade": "ఆటోమేషన్ స్థాయి",
    "Input Water TDS": "ఇన్‌పుట్ నీటి TDS",
    "Application": "వినియోగం",
    "Application Type": "వినియోగ రకం",
    "Raw Water Source": "ముడి నీటి వనరు",
    "System Type": "సిస్టమ్ రకం",
    "Frame Material": "ఫ్రేమ్ పదార్థం",
    "Skid Material": "స్కిడ్ పదార్థం",
    "Cabinet Finish": "క్యాబినెట్ ఫినిష్",
    "Enclosure": "ఎన్‌క్లోజర్",
    "Number of Stages": "దశల సంఖ్య",
    "Components": "భాగాలు",
    "Voltage": "వోల్టేజ్",
    "Power Phase": "పవర్ ఫేజ్",
    "Motor Power": "మోటార్ పవర్",
    "Control Panel": "కంట్రోల్ ప్యానెల్",
    "Installation Type": "ఇన్‌స్టాలేషన్ రకం",
    "Compatibility": "అనుకూలత",
    "Filter Type": "ఫిల్టర్ రకం",
    "Filter Size": "ఫిల్టర్ పరిమాణం",
    "Filter Length": "ఫిల్టర్ పొడవు",
    "Micron Rating": "మైక్రాన్ రేటింగ్",
    "Outer Diameter": "బయటి వ్యాసం",
    "Connection Size": "కనెక్షన్ పరిమాణం",
    "Housing Material": "హౌసింగ్ పదార్థం",
    "Material": "పదార్థం",
    "Flow Rate": "ప్రవాహ రేటు",
    "Max Flow Rate": "గరిష్ట ప్రవాహ రేటు",
    "Element Size": "ఎలిమెంట్ పరిమాణం",
    "Salt Rejection": "లవణాల నిరోధకత",
    "Process Medium": "ప్రాసెస్ మాధ్యమం",
    "Service Coverage": "సేవా పరిధి",
    "Fully Automatic": "పూర్తిగా ఆటోమేటిక్",
    "Semi-Automatic / Automatic": "సెమీ-ఆటోమేటిక్ / ఆటోమేటిక్",
    "Balaji / Sunexa": "బాలాజీ / సునెక్సా",
    "Supply Water": "సప్లై నీరు",
    "Borewell / Municipal": "బోర్‌వెల్ / మునిసిపల్",
    "Borewell / Municipal Water": "బోర్‌వెల్ / మునిసిపల్ నీరు",
    "Borewell, Municipal Water": "బోర్‌వెల్, మునిసిపల్ నీరు",
    "Borewell Water, Supply Water, Tap Water": "బోర్‌వెల్ నీరు, సప్లై నీరు, ట్యాప్ నీరు",
    "Domestic": "గృహ వినియోగం",
    "Domestic RO Purifiers": "గృహ RO ప్యూరిఫయర్లు",
    "Domestic & Under-Sink RO": "గృహ & అండర్-సింక్ RO",
    "Commercial, Industrial": "కమర్షియల్, ఇండస్ట్రియల్",
    "Offices, Schools, Hospitals": "కార్యాలయాలు, పాఠశాలలు, ఆసుపత్రులు",
    "Schools, Offices, Hospitals": "పాఠశాలలు, కార్యాలయాలు, ఆసుపత్రులు",
    "Restaurants, Hostels, Labs": "రెస్టారెంట్లు, హాస్టళ్లు, ల్యాబ్‌లు",
    "Homes, Shops, Clinics": "ఇళ్లు, దుకాణాలు, క్లినిక్‌లు",
    "Shops, Homes, Small Offices": "దుకాణాలు, ఇళ్లు, చిన్న కార్యాలయాలు",
    "Factories, Institutions, Apartments": "ఫ్యాక్టరీలు, సంస్థలు, అపార్ట్‌మెంట్లు",
    "Industrial, Bottling, Hospitals": "ఇండస్ట్రియల్, బాట్లింగ్, ఆసుపత్రులు",
    "Commercial RO Purifier": "కమర్షియల్ RO ప్యూరిఫయర్",
    "Skid-Mounted RO System": "స్కిడ్-మౌంటెడ్ RO సిస్టమ్",
    "RO Plant": "RO ప్లాంట్",
    "RO Membrane": "RO మెంబ్రేన్",
    "5 Stages": "5 దశలు",
    "MS Powder Coated": "MS పౌడర్ కోటెడ్",
    "Stainless Steel": "స్టెయిన్‌లెస్ స్టీల్",
    "SS 304 Stainless Steel": "SS 304 స్టెయిన్‌లెస్ స్టీల్",
    "Powder-Coated Matte Black": "పౌడర్-కోటెడ్ మ్యాట్ బ్లాక్",
    "Matte Black Heavy-Gauge Frame": "మ్యాట్ బ్లాక్ హెవీ-గేజ్ ఫ్రేమ్",
    "Single / Three Phase": "సింగిల్ / త్రీ ఫేజ్",
    "Integrated Auto Flush Panel": "ఇంటిగ్రేటెడ్ ఆటో ఫ్లష్ ప్యానెల్",
    "Wall Mount / Countertop": "వాల్ మౌంట్ / కౌంటర్‌టాప్",
    "Wall Mount / Under Counter": "వాల్ మౌంట్ / అండర్ కౌంటర్",
    "Spun Polypropylene": "స్పన్ పాలీప్రొపైలీన్",
    "Food-Grade PP": "ఫుడ్-గ్రేడ్ PP",
    "Pre-filtration for RO Units": "RO యూనిట్లకు ప్రీ-ఫిల్ట్రేషన్",
    "Drinking Water": "తాగునీరు",
    "Inline Mineral": "ఇన్‌లైన్ మినరల్",
    "MLT Filter": "MLT ఫిల్టర్",
    "High TDS Compatibility": "అధిక TDS అనుకూలత",
    "Free Delivery Below 30 km": "30 కి.మీ. లోపు ఉచిత డెలివరీ",
    "Up to 2000 ppm": "2000 ppm వరకు",
    "Up to 2500 ppm": "2500 ppm వరకు",
    "Up to 3000 ppm": "3000 ppm వరకు",
    "Up to 3500 ppm": "3500 ppm వరకు",
    "5 micron": "5 మైక్రాన్",
    "4 Inch": "4 అంగుళాలు",
    "10 inch": "10 అంగుళాలు",
    "2.5 inch": "2.5 అంగుళాలు",
    "1/4 inch": "1/4 అంగుళం",

    // Shop & Team Section
    "BALAJI WATER PURIFIERS": "బాలాజీ వాటర్ ప్యూరిఫయర్స్",
    "Our Shop & Team": "మా షాప్ & బృందం",
    "Our Team": "మా బృందం",
    "Trained & Trusted Technicians": "శిక్షణ పొందిన & నమ్మకమైన టెక్నీషియన్లు",
    "Our Shop": "మా షాప్",
    "Balaji Water Purifiers Showroom, Guntur": "బాలాజీ వాటర్ ప్యూరిఫయర్స్ షోరూమ్, గుంటూరు",

    // Delivery Marquee
    "Free Door Delivery Below 30 km": "30 కి.మీ. లోపు ఉచిత డోర్ డెలివరీ",
    "Fast & Safe Delivery in Ahmedabad & Nearby Areas": "గుంటూరు & సమీప ప్రాంతాలలో వేగవంతమైన & సురక్షిత డెలివరీ",
    "Call 08048252120 for Same-Day Dispatch Inquiries": "అదే రోజు డెలివరీ వివరాలకు +91 81212 67508 కి కాల్ చేయండి",

    // Bajaj Finserv EMI Banner
    "Bajaj Finserv EMI Finance": "బజాజ్ ఫిన్‌సర్వ్ EMI ఫైనాన్స్",
    "Available Here!": "ఇక్కడ అందుబాటులో ఉంది!",
    "Inquire EMI Availability": "EMI వివరాలను అడగండి",

    // About Balaji Section
    "ABOUT BALAJI WATER PURIFIERS": "బాలాజీ వాటర్ ప్యూరిఫయర్స్ గురించి",
    "Pure water.": "స్వచ్ఛమైన నీరు.",
    "Trusted quality.": "నమ్మకమైన నాణ్యత.",
    "We deliver advanced RO purifiers, genuine filters, and expert technician service for safe, healthy drinking water.": "సురక్షితమైన, ఆరోగ్యకరమైన తాగునీటి కోసం మేము అధునాతన RO ప్యూరిఫయర్లు, అసలైన ఫిల్టర్లు మరియు నిపుణులైన టెక్నీషియన్ సేవలను అందిస్తాము.",
    "Safe Water": "సురక్షిత నీరు",
    "Expert Service": "నిపుణుల సేవ",
    "Trusted Quality": "నమ్మకమైన నాణ్యత",
    "WATER PURIFIERS": "వాటర్ ప్యూరిఫయర్లు",
    "SALES | SERVICE | SPARE PARTS": "అమ్మకాలు | సర్వీస్ | స్పేర్ పార్ట్స్",
    "House No. 26-73,": "ఇంటి నం. 26-73,",
    "beside Naveena Bakery,": "నవీన బేకరీ పక్కన,",
    "Collector Office Road,": "కలెక్టర్ ఆఫీస్ రోడ్,",
    "Ramesh Hospital Mainroad,": "రమేష్ హాస్పిటల్ మెయిన్‌రోడ్,",
    "Nagaram Palem,": "నగరం పాలెం,",
    "Guntur - 522004": "గుంటూరు - 522004",

    // Category Pages Intro & Sidebar
    "Water Purifiers (6)": "వాటర్ ప్యూరిఫయర్లు (6)",
    "RO Filtration Systems (5)": "RO ఫిల్ట్రేషన్ సిస్టమ్స్ (5)",
    "Filter Cartridges & Spares (6)": "ఫిల్టర్ కార్ట్రిడ్జ్‌లు & స్పేర్స్ (6)",
    "Industrial Filtration Units (4)": "ఇండస్ట్రియల్ ఫిల్ట్రేషన్ యూనిట్లు (4)",
    "Providing you the best range of 100 LPH commercial RO water purifier, 50 LPH RO water purifier, 75 LPH RO system, 35 LPH commercial reverse osmosis system, 25 LPH commercial RO plant water purifiers and compact commercial RO systems with effective & timely delivery in Guntur and nearby areas.": "గుంటూరు మరియు సమీప ప్రాంతాలలో వేగవంతమైన డెలివరీతో 100 LPH, 50 LPH, 75 LPH, 35 LPH మరియు 25 LPH కమర్షియల్ RO వాటర్ ప్యూరిఫయర్ల అత్యుత్తమ శ్రేణిని అందిస్తున్నాము.",
    "Supplying a dependable range of 100 LPH commercial reverse osmosis systems, 50 LPH automatic RO units, 75 LPH stainless steel skid RO systems, 35 LPH cabinet RO filtration units, and 25 LPH compact RO systems with professional installation and service support in Guntur.": "గుంటూరులో ప్రొఫెషనల్ ఇన్‌స్టాలేషన్ మరియు సర్వీస్ సపోర్ట్‌తో 100 LPH, 50 LPH, 75 LPH, 35 LPH మరియు 25 LPH RO ఫిల్ట్రేషన్ సిస్టమ్స్ అందిస్తున్నాము.",
    "Genuine replacement filters, RO membranes, inline sediment & carbon cartridges, and mineral filters compatible with domestic and commercial water purifiers. Stocked ready for quick dispatch and technician replacement in Guntur.": "గృహ మరియు కమర్షియల్ వాటర్ ప్యూరిఫయర్లకు సరిపోయే అసలైన రీప్లేస్‌మెంట్ ఫిల్టర్లు, RO మెంబ్రేన్లు, ఇన్‌లైన్ సెడిమెంట్ & కార్బన్ కార్ట్రిడ్జ్‌లు మరియు మినరల్ ఫిల్టర్లు గుంటూరులో తక్షణమే అందుబాటులో ఉన్నాయి.",
    "Heavy-duty water purification plants and skid-mounted industrial RO units built for factories, apartments, schools, hospitals, and bottling operations across Guntur and surrounding regions.": "గుంటూరు మరియు చుట్టుపక్కల ఫ్యాక్టరీలు, అపార్ట్‌మెంట్లు, పాఠశాలలు, ఆసుపత్రులు మరియు బాట్లింగ్ ప్లాంట్ల కోసం హెవీ-డ్యూటీ ఇండస్ట్రియల్ RO వాటర్ ప్యూరిఫికేషన్ ప్లాంట్లు.",

    // Product Detail Summary Sentences
    "We are engaged in offering": "మేము అందిస్తున్నాము",
    "with genuine filters, sturdy frame construction, and prompt installation service across Guntur.": "అసలైన ఫిల్టర్లు, దృఢమైన ఫ్రేమ్ మరియు గుంటూరు అంతటా వేగవంతమైన ఇన్‌స్టాలేషన్ సేవతో.",
    "Ideal for small offices, clinics, and eateries, this": "చిన్న కార్యాలయాలు, క్లినిక్‌లు మరియు హోటళ్లకు అనుకూలం,",
    "delivers crisp, safe drinking water with low maintenance costs.": "తక్కువ నిర్వహణ ఖర్చుతో స్వచ్ఛమైన, సురక్షిత తాగునీటిని అందిస్తుంది.",
    "Built on a corrosion-resistant stainless steel skid, the": "తుప్పు పట్టని స్టెయిన్‌లెస్ స్టీల్ స్కిడ్‌పై నిర్మించబడిన",
    "offers dependable continuous output with easy filter servicing.": "సులభమైన ఫిల్టర్ సర్వీసింగ్‌తో నిరంతర నమ్మకమైన అవుట్‌పుట్ అందిస్తుంది.",
    "Compact commercial enclosure built for high daily demand. Our range of": "అధిక రోజువారీ అవసరాల కోసం రూపొందించిన కాంపాక్ట్ కమర్షియల్ యూనిట్. మా",
    "is widely appreciated by clients.": "వినియోగదారులచే విస్తృతంగా ప్రశంసించబడింది.",
    "Reliable everyday water purification engineered for compact spaces with fast technician support and genuine spare filter availability.": "వేగవంతమైన టెక్నీషియన్ సపోర్ట్ మరియు అసలైన స్పేర్ ఫిల్టర్లతో చిన్న స్థలాలకు అనుకూలమైన రోజువారీ నీటి శుద్ధి.",
    "High-efficiency": "అధిక సామర్థ్యం గల",
    "backed by Bajaj Finserv EMI options and free door delivery below 30 km in Guntur.": "బజాజ్ ఫిన్‌సర్వ్ EMI సదుపాయం మరియు గుంటూరులో 30 కి.మీ. లోపు ఉచిత డోర్ డెలివరీతో.",
    "available with Bajaj Finserv EMI options and free door delivery below 30 km in Guntur.": "బజాజ్ ఫిన్‌సర్వ్ EMI సదుపాయం మరియు గుంటూరులో 30 కి.మీ. లోపు ఉచిత డోర్ డెలివరీతో అందుబాటులో ఉంది.",
    "High-output": "అధిక సామర్థ్యం గల",
    "designed for continuous daily operation with pressure gauges, multi-stage pre-filtration, and dependable booster pump performance.": "ప్రెషర్ గేజ్‌లు, మల్టీ-స్టేజ్ ప్రీ-ఫిల్ట్రేషన్ మరియు నమ్మకమైన బూస్టర్ పంప్‌తో నిరంతర రోజువారీ వినియోగానికి అనుకూలం.",
    "Automated": "ఆటోమేటిక్",
    "ideal for clinics, small hotels, and offices with quick cartridge swaps and consistent mineral-balanced output.": "త్వరిత కార్ట్రిడ్జ్ మార్పిడి మరియు మినరల్-బ్యాలెన్స్‌డ్ నీటితో క్లినిక్‌లు, చిన్న హోటళ్లు మరియు కార్యాలయాలకు అనుకూలం.",
    "Corrosion-resistant stainless steel frame engineered for reliable heavy-duty filtration with easy access valves and service fittings.": "సులభమైన సర్వీస్ వాల్వులతో హెవీ-డ్యూటీ ఫిల్ట్రేషన్ కోసం తుప్పు పట్టని స్టెయిన్‌లెస్ స్టీల్ ఫ్రేమ్.",
    "Sleek black-frame": "ఆకర్షణీయమైన బ్లాక్-ఫ్రేమ్",
    "built for clean modern storefronts, cafes, and workspaces.": "ఆధునిక షాపులు, కేఫ్‌లు మరియు కార్యాలయాల కోసం రూపొందించబడింది.",
    "Compact, economical": "కాంపాక్ట్, పొదుపైన",
    "High dirt-holding capacity": "అధిక మలినాలను పట్టుకునే సామర్థ్యం గల",
    "protects downstream RO membranes from sand, silt, rust, and suspended particles.": "ఇసుక, బురద, తుప్పు మరియు మలినాల నుండి RO మెంబ్రేన్లను రక్షిస్తుంది.",
    "Sealed": "సీల్డ్",
    "engineered for leak-proof push-fit installation and long filter service intervals.": "లీక్-ప్రూఫ్ పుష్-ఫిట్ ఇన్‌స్టాలేషన్ మరియు దీర్ఘకాల ఫిల్టర్ మన్నిక కోసం రూపొందించబడింది.",
    "High-flow gold-series": "అధిక-ప్రవాహ గోల్డ్-సిరీస్",
    "delivering strong TDS reduction even with hard borewell water sources.": "కఠిన బోర్‌వెల్ నీటిలో కూడా బలమైన TDS తగ్గింపును అందిస్తుంది.",
    "Durable thin-film composite": "మన్నికైన థిన్-ఫిల్మ్ కంపోజిట్",
    "with dual O-ring seals for reliable daily drinking water production.": "నమ్మకమైన రోజువారీ తాగునీటి ఉత్పత్తి కోసం డ్యూయల్ O-రింగ్ సీల్స్‌తో.",
    "Value-packed": "ఉత్తమ విలువ గల",
    "suitable for standard home RO cabinets with easy technician installation.": "సులభమైన టెక్నీషియన్ ఇన్‌స్టాలేషన్‌తో సాధారణ గృహ RO క్యాబినెట్లకు అనుకూలం.",
    "Restores essential natural minerals and improves the taste and pH balance of purified RO water.": "అవసరమైన సహజ ఖనిజాలను తిరిగి చేర్చి శుద్ధి చేసిన RO నీటి రుచి మరియు pH సమతుల్యతను మెరుగుపరుస్తుంది.",
    "Robust": "దృఢమైన",
    "designed for continuous commercial shifts with turnkey installation and annual maintenance support.": "టర్న్‌కీ ఇన్‌స్టాలేషన్ మరియు వార్షిక నిర్వహణ సపోర్ట్‌తో నిరంతర కమర్షియల్ వినియోగానికి అనుకూలం.",
    "Full stainless-steel skid": "పూర్తి స్టెయిన్‌లెస్-స్టీల్ స్కిడ్",
    "equipped with high-pressure pumps, multi-vessel pre-treatment, and flow meters for round-the-clock output.": "24 గంటల ఉత్పత్తి కోసం హై-ప్రెషర్ పంపులు, మల్టీ-వెసెల్ ప్రీ-ట్రీట్‌మెంట్ మరియు ఫ్లో మీటర్లతో.",
    "Dependable entry-level industrial RO skid offering fast payback, low energy usage, and stocked replacement cartridges.": "తక్కువ విద్యుత్ వినియోగం మరియు తక్షణ రీప్లేస్‌మెంట్ కార్ట్రిడ్జ్‌లతో నమ్మకమైన ఇండస్ట్రియల్ RO స్కిడ్.",
    "Enclosed industrial-grade RO cabinet ideal for workshops, canteens, and high-traffic commercial spaces requiring neat dust-protected installation.": "దుమ్ము నుండి రక్షణ అవసరమైన వర్క్‌షాప్‌లు, క్యాంటీన్లు మరియు రద్దీ కమర్షియల్ స్థలాలకు అనుకూలమైన RO క్యాబినెట్.",

    // Services Page
    "EXPERT TECHNICIAN SUPPORT • GUNTUR": "నిపుణులైన టెక్నీషియన్ సపోర్ట్ • గుంటూరు",
    "Water Purifier Repair, Services, Plot Booking": "వాటర్ ప్యూరిఫయర్ రిపేర్, సేవలు, ప్లాట్ బుకింగ్",
    "Door Step Delivery": "డోర్ స్టెప్ డెలివరీ",
    "Plot Booking": "ప్లాట్ బుకింగ్",
    "Available Now": "ఇప్పుడు అందుబాటులో ఉంది",
    "Water Purifier Sales, Repair & Maintenance Services": "వాటర్ ప్యూరిఫయర్ అమ్మకాలు, రిపేర్ & నిర్వహణ సేవలు",
    "From new RO installation and genuine filter replacement to doorstep repairs, annual maintenance contracts, and commercial plant servicing — our trained Guntur team keeps your water pure every day.": "కొత్త RO ఇన్‌స్టాలేషన్ మరియు అసలైన ఫిల్టర్ మార్పిడి నుండి డోర్‌స్టెప్ రిపేర్లు, వార్షిక నిర్వహణ కాంట్రాక్టులు మరియు కమర్షియల్ ప్లాంట్ సర్వీసింగ్ వరకు — మా శిక్షణ పొందిన గుంటూరు బృందం ప్రతిరోజూ మీ నీటిని స్వచ్ఛంగా ఉంచుతుంది.",
    "Same-Day": "అదే రోజు",
    "Technician Visits": "టెక్నీషియన్ విజిట్",
    "30 km": "30 కి.మీ.",
    "Free Door Delivery": "ఉచిత డోర్ డెలివరీ",
    "Genuine Spares": "అసలైన స్పేర్స్",
    "Free TDS": "ఉచిత TDS",
    "Water Quality Check": "నీటి నాణ్యత తనిఖీ",
    "Our Doorstep Services": "మా డోర్‌స్టెప్ సేవలు",
    "Select a category below, or click": "దిగువ వర్గాన్ని ఎంచుకోండి, లేదా క్లిక్ చేయండి",
    "on any service.": "ఏదైనా సేవపై.",
    "All Services": "అన్ని సేవలు",
    "Installation": "ఇన్‌స్టాలేషన్",
    "Repair & Service": "రిపేర్ & సర్వీస్",
    "AMC Plans": "AMC ప్లాన్లు",
    "Spare Filters": "స్పేర్ ఫిల్టర్లు",
    "Commercial": "కమర్షియల్",
    "Free Installation": "ఉచిత ఇన్‌స్టాలేషన్",
    "Free Service": "ఉచిత సేవ",
    "Free Checkup": "ఉచిత తనిఖీ",
    "Custom Quote": "కస్టమ్ కొటేషన్",
    "ESTIMATED PRICE": "అంచనా ధర",
    "STARTING AT": "ప్రారంభ ధర",
    "Book Now": "బుక్ చేయండి",
    "View Details": "వివరాలు చూడండి",
    "RO Service & Repair": "RO సర్వీస్ & రిపేర్",
    "RO Repair & Services": "RO రిపేర్ & సర్వీసెస్",
    "RO Installation Service": "RO ఇన్‌స్టాలేషన్ సర్వీస్",
    "RO Maintenance Service": "RO మెయింటెనెన్స్ సర్వీస్",
    "RO Spun Filter Change Service": "RO స్పన్ ఫిల్టర్ మార్పు సర్వీస్",
    "Filter Replacement": "ఫిల్టర్ మార్పిడి",
    "Water TDS Testing": "నీటి TDS పరీక్ష",
    "Water Checkup": "నీటి తనిఖీ",
    "Commercial Plant Servicing": "కమర్షియల్ ప్లాంట్ సర్వీసింగ్",
    "₹ 1,999/yr": "₹ 1,999/సం.",
    "₹ 350/visit": "₹ 350/విజిట్",
    "₹ 450/part": "₹ 450/భాగం",
    "Professional installation, perfect water flow setup, leak-free connection, and clean & safe setup.": "ప్రొఫెషనల్ ఇన్‌స్టాలేషన్, సరైన నీటి ప్రవాహ సెట్‌అప్, లీక్-ఫ్రీ కనెక్షన్ మరియు శుభ్రమైన & సురక్షితమైన సెట్‌అప్.",
    "Filter cleaning, RO membrane check, TDS check, leakage check, and full AMC card tracking.": "ఫిల్టర్ క్లీనింగ్, RO మెంబ్రేన్ తనిఖీ, TDS తనిఖీ, లీకేజీ తనిఖీ మరియు పూర్తి AMC కార్డు నిర్వహణ.",
    "RO service, fault repair, filter replacement, membrane change, and complete AMC by expert technicians.": "నిపుణులైన టెక్నీషియన్లతో RO సర్వీస్, ఫాల్ట్ రిపేర్, ఫిల్టర్ మార్పిడి, మెంబ్రేన్ మార్పు మరియు పూర్తి AMC.",
    "Outside spun filter change, pre-filter service, clean water flow, and RO performance maintenance.": "బయటి స్పన్ ఫిల్టర్ మార్పు, ప్రీ-ఫిల్టర్ సర్వీస్, శుభ్రమైన నీటి ప్రవాహం మరియు RO పనితీరు నిర్వహణ.",
    "Annual Maintenance Contract (AMC) plans for home and commercial RO purifiers with scheduled filter cleaning, RO membrane check, TDS check, leakage check, and overall system health check.": "గృహ మరియు కమర్షియల్ RO ప్యూరిఫయర్లకు నిర్ణీత ఫిల్టర్ క్లీనింగ్, RO మెంబ్రేన్ తనిఖీ, TDS తనిఖీ, లీకేజీ తనిఖీ మరియు పూర్తి సిస్టమ్ హెల్త్ చెక్‌తో AMC ప్లాన్లు.",
    "Quick replacement of the outside pre-filter spun cartridge to remove sand, mud, and rust, restore clean water flow, and extend the life of your RO membrane.": "ఇసుక, బురద మరియు తుప్పును తొలగించి, శుభ్రమైన నీటి ప్రవాహాన్ని పునరుద్ధరించడానికి మరియు RO మెంబ్రేన్ మన్నికను పెంచడానికి బయటి స్పన్ ఫిల్టర్ మార్పిడి.",
    "Professional wall-mount and under-sink RO installation with TDS setup and leak testing.": "TDS సెట్‌అప్ మరియు లీక్ టెస్టింగ్‌తో ప్రొఫెషనల్ వాల్-మౌంట్ మరియు అండర్-సింక్ RO ఇన్‌స్టాలేషన్.",
    "Worry-free yearly protection covering scheduled maintenance, inspections, and priority visits.": "నిర్ణీత నిర్వహణ, తనిఖీలు మరియు ప్రాధాన్యత విజిట్లతో ఆందోళన లేని వార్షిక రక్షణ.",
    "Fast doorstep repair for low flow, bad taste, leakage, pump noise, and power issues.": "తక్కువ ప్రవాహం, చెడు రుచి, లీకేజీ, పంప్ శబ్దం మరియు పవర్ సమస్యలకు వేగవంతమైన డోర్‌స్టెప్ రిపేర్.",
    "Genuine sediment, carbon, mineral cartridges, and RO membranes replaced cleanly on site.": "అసలైన సెడిమెంట్, కార్బన్, మినరల్ కార్ట్రిడ్జ్‌లు మరియు RO మెంబ్రేన్లు శుభ్రంగా మార్చబడతాయి.",
    "On-site borewell and tap water TDS check to match the right RO membrane and stages.": "సరైన RO మెంబ్రేన్ మరియు దశలను ఎంచుకోవడానికి ఆన్-సైట్ బోర్‌వెల్ & ట్యాప్ నీటి TDS తనిఖీ.",
    "Maintenance, media change, and pump service for 25–500 LPH commercial RO plants.": "25–500 LPH కమర్షియల్ RO ప్లాంట్లకు నిర్వహణ, మీడియా మార్పిడి మరియు పంప్ సర్వీస్.",
    "No services match your search. Try clearing the search box or choosing": "మీ శోధనకు సరిపోయే సేవలు లేవు. సెర్చ్ బాక్స్ క్లియర్ చేయండి లేదా ఎంచుకోండి",
    "How Our Service Works": "మా సేవ ఎలా పనిచేస్తుంది",
    "Call or Book Online": "కాల్ చేయండి లేదా ఆన్‌లైన్‌లో బుక్ చేయండి",
    "Click": "క్లిక్ చేయండి",
    "on any service or call": "ఏదైనా సేవపై లేదా కాల్ చేయండి",
    "with your purifier issue or location.": "మీ ప్యూరిఫయర్ సమస్య లేదా చిరునామాతో.",
    "Technician Visit": "టెక్నీషియన్ రాక",
    "Our uniformed Balaji technician arrives with genuine parts and digital TDS testing equipment.": "యూనిఫామ్ ధరించిన మా బాలాజీ టెక్నీషియన్ అసలైన భాగాలు మరియు డిజిటల్ TDS మీటర్‌తో వస్తారు.",
    "Pure Water Restored": "స్వచ్ఛమైన నీరు పునరుద్ధరించబడింది",
    "Repair or installation is tested on the spot so your family or business gets safe drinking water immediately.": "మీ కుటుంబానికి లేదా వ్యాపారానికి తక్షణమే సురక్షిత తాగునీరు అందేలా రిపేర్ లేదా ఇన్‌స్టాలేషన్ అక్కడికక్కడే పరీక్షించబడుతుంది.",
    "Need Urgent RO Service in Guntur?": "గుంటూరులో అత్యవసర RO సర్వీస్ కావాలా?",
    "Free door delivery below 30 km • Fast doorstep technician support.": "30 కి.మీ. లోపు ఉచిత డోర్ డెలివరీ • వేగవంతమైన డోర్‌స్టెప్ టెక్నీషియన్ సపోర్ట్.",

    // Footer
    "PURE WATER. PURE LIFE.": "స్వచ్ఛమైన నీరు. ఆరోగ్యకరమైన జీవితం.",
    "Quality Water Purification Solutions for Homes & Businesses": "ఇళ్లు & వ్యాపారాల కోసం నాణ్యమైన నీటి శుద్ధి పరిష్కారాలు",
    "WhatsApp Us": "వాట్సాప్ చేయండి",
    "Call Store": "స్టోర్‌కు కాల్ చేయండి",
    "CONNECT WITH US": "మాతో కనెక్ట్ అవ్వండి",
    "QUICK NAVIGATION": "త్వరిత నావిగేషన్",
    "Purifier Showcase": "ప్యూరిఫయర్ ప్రదర్శన",
    "Purifier Models & Parts": "ప్యూరిఫయర్ మోడళ్లు & భాగాలు",
    "Store Contact & Location": "స్టోర్ సంప్రదింపు & చిరునామా",
    "Admin Management Portal": "అడ్మిన్ మేనేజ్‌మెంట్ పోర్టల్",
    "STORE & SERVICE DETAILS": "స్టోర్ & సర్వీస్ వివరాలు",
    "Balaji Water Purifiers, House No. 26-73, beside Naveena Bakery, Collector Office Road, Ramesh Hospital Mainroad, Nagaram Palem, Guntur - 522004": "బాలాజీ వాటర్ ప్యూరిఫయర్స్, ఇంటి నం. 26-73, నవీన బేకరీ పక్కన, కలెక్టర్ ఆఫీస్ రోడ్, రమేష్ హాస్పిటల్ మెయిన్‌రోడ్, నగరం పాలెం, గుంటూరు - 522004",
    "© 2026 Balaji Water Purifiers. All rights reserved.": "© 2026 బాలాజీ వాటర్ ప్యూరిఫయర్స్. అన్ని హక్కులు ప్రత్యేకించబడినవి.",

    // Modals
    "Send Email to Sunexa Filtration": "బాలాజీ వాటర్ ప్యూరిఫయర్స్‌కు విచారణ పంపండి",
    "Send Inquiry to Balaji Water Purifiers": "బాలాజీ వాటర్ ప్యూరిఫయర్స్‌కు విచారణ పంపండి",
    "Share your requirement and our team will respond promptly.": "మీ అవసరాన్ని తెలియజేయండి, మా బృందం త్వరలో స్పందిస్తుంది.",
    "Share your requirement and our Guntur team will respond promptly.": "మీ అవసరాన్ని తెలియజేయండి, మా గుంటూరు బృందం త్వరలో స్పందిస్తుంది.",
    "Share your requirement and our Guntur technician team will call you back.": "మీ అవసరాన్ని తెలియజేయండి, మా గుంటూరు టెక్నీషియన్ బృందం మీకు తిరిగి కాల్ చేస్తుంది.",
    "Book a Service": "సేవను బుక్ చేయండి",
    "Your Name": "మీ పేరు",
    "Email Address": "ఇమెయిల్ చిరునామా",
    "Phone Number": "ఫోన్ నంబర్",
    "Requirement Details": "అవసరాల వివరాలు",
    "Service Details": "సేవా వివరాలు",
    "Cancel": "రద్దు చేయండి",
    "Close": "మూసివేయండి",
    "Send Inquiry": "విచారణ పంపండి",
    "Submit Request": "అభ్యర్థన పంపండి",
    "Admin ID / Email": "అడ్మిన్ ID / ఇమెయిల్",
    "Password": "పాస్‌వర్డ్",
    "Sign In": "సైన్ ఇన్",
    "Sign in to manage Balaji Water Purifiers products and inquiries.": "బాలాజీ వాటర్ ప్యూరిఫయర్స్ ఉత్పత్తులు మరియు విచారణలను నిర్వహించడానికి సైన్ ఇన్ చేయండి.",

    // Dynamic details & placeholders
    "Free Installation — Details": "ఉచిత ఇన్‌స్టాలేషన్ — వివరాలు",
    "Complete wall-mount or under-sink RO purifier installation, inlet/drain valve connection, raw and purified TDS check, leak testing, and quick usage demonstration.": "వాల్-మౌంట్ లేదా అండర్-సింక్ RO ప్యూరిఫయర్ ఇన్‌స్టాలేషన్, ఇన్‌లెట్/డ్రెయిన్ వాల్వ్ కనెక్షన్, ముడి మరియు శుద్ధి చేసిన నీటి TDS తనిఖీ, లీక్ టెస్టింగ్ మరియు వినియోగ వివరాల ప్రదర్శన.",
    "Annual Maintenance Contract (AMC) plans for home and commercial RO purifiers with scheduled preventive servicing, filter health inspection, and priority breakdown visits.": "గృహ మరియు కమర్షియల్ RO ప్యూరిఫయర్లకు నిర్ణీత నిర్వహణ, ఫిల్టర్ తనిఖీ మరియు ప్రాధాన్యత రిపేర్ విజిట్లతో వార్షిక నిర్వహణ కాంట్రాక్ట్ (AMC) ప్లాన్లు.",
    "Fast doorstep RO diagnostics and repair for low flow, bad taste, water leakage, booster pump noise, SMPS power faults, and solenoid valve replacement across all brands.": "అన్ని బ్రాండ్ల RO ప్యూరిఫయర్లకు తక్కువ ప్రవాహం, చెడు రుచి, లీకేజీ, బూస్టర్ పంప్ శబ్దం, SMPS పవర్ లోపాలు మరియు సోలెనాయిడ్ వాల్వ్ మార్పిడి కోసం వేగవంతమైన డోర్‌స్టెప్ రిపేర్.",
    "Clean replacement of sediment pre-filters, carbon blocks, inline mineral cartridges, and high-TDS RO membranes using stocked genuine spare parts.": "నిల్వ ఉన్న అసలైన స్పేర్ పార్ట్‌లతో సెడిమెంట్ ప్రీ-ఫిల్టర్లు, కార్బన్ బ్లాక్‌లు, ఇన్‌లైన్ మినరల్ కార్ట్రిడ్జ్‌లు మరియు అధిక-TDS RO మెంబ్రేన్ల శుభ్రమైన మార్పిడి.",
    "Accurate on-site testing of borewell, municipal, and purified water TDS levels so you choose the ideal purifier capacity and membrane rating.": "సరైన ప్యూరిఫయర్ సామర్థ్యం మరియు మెంబ్రేన్ రేటింగ్ ఎంచుకోవడానికి బోర్‌వెల్, మునిసిపల్ మరియు శుద్ధి చేసిన నీటి TDS స్థాయిల ఖచ్చితమైన ఆన్-సైట్ పరీక్ష.",
    "Turnkey inspection, vessel media change, high-pressure pump maintenance, and membrane cleaning for 25–500 LPH commercial & industrial RO plants.": "25–500 LPH కమర్షియల్ & ఇండస్ట్రియల్ RO ప్లాంట్లకు పూర్తి తనిఖీ, వెసెల్ మీడియా మార్పిడి, హై-ప్రెషర్ పంప్ నిర్వహణ మరియు మెంబ్రేన్ క్లీనింగ్.",

    // Service Modal Bullet Items
    "Wall-mount & under-sink fitting": "వాల్-మౌంట్ & అండర్-సింక్ ఫిట్టింగ్",
    "Digital raw & purified TDS check": "డిజిటల్ ముడి & శుద్ధి నీటి TDS తనిఖీ",
    "Leak-proof tubing & valve setup": "లీక్-ప్రూఫ్ ట్యూబింగ్ & వాల్వ్ సెట్‌అప్",
    "Full product demo & warranty note": "పూర్తి ఉత్పత్తి డెమో & వారంటీ వివరాలు",
    "Scheduled periodic checkups": "నిర్ణీత కాలానుగుణ తనిఖీలు",
    "Priority same-day visit slot": "ప్రాధాన్యత అదే రోజు విజిట్ స్లాట్",
    "TDS calibration & sanitization": "TDS క్యాలిబ్రేషన్ & శానిటైజేషన్",
    "Home & commercial coverage": "గృహ & కమర్షియల్ కవరేజ్",
    "Low water flow & taste troubleshooting": "తక్కువ ప్రవాహం & రుచి సమస్యల పరిష్కారం",
    "Pump, SMPS & float valve repair": "పంప్, SMPS & ఫ్లోట్ వాల్వ్ రిపేర్",
    "Leak sealing & connector check": "లీక్ సీలింగ్ & కనెక్టర్ తనిఖీ",
    "Multi-brand RO service support": "మల్టీ-బ్రాండ్ RO సర్వీస్ సపోర్ట్",
    "80 / 100 / 110 GPD RO membranes": "80 / 100 / 110 GPD RO మెంబ్రేన్లు",
    "Sediment & carbon inline cartridges": "సెడిమెంట్ & కార్బన్ ఇన్‌లైన్ కార్ట్రిడ్జ్‌లు",
    "Mineral & alkaline cartridge upgrade": "మినరల్ & ఆల్కలైన్ కార్ట్రిడ్జ్ అప్‌గ్రేడ్",
    "Post-change TDS quality verification": "మార్పిడి తర్వాత TDS నాణ్యత తనిఖీ",
    "Digital TDS meter testing": "డిజిటల్ TDS మీటర్ పరీక్ష",
    "Raw vs purified comparison": "ముడి & శుద్ధి నీటి పోలిక",
    "Right purifier capacity advice": "సరైన ప్యూరిఫయర్ సామర్థ్య సలహా",
    "Free with any new installation": "ఏ కొత్త ఇన్‌స్టాలేషన్‌తోనైనా ఉచితం",
    "25 to 500 LPH plant servicing": "25 నుండి 500 LPH ప్లాంట్ సర్వీసింగ్",
    "Sand & carbon vessel media change": "సాండ్ & కార్బన్ వెసెల్ మీడియా మార్పిడి",
    "High-pressure pump inspection": "హై-ప్రెషర్ పంప్ తనిఖీ",
    "Schools, hotels, offices & factories": "పాఠశాలలు, హోటళ్లు, కార్యాలయాలు & ఫ్యాక్టరీలు",

    // Placeholders
    "Enter your full name": "మీ పూర్తి పేరు నమోదు చేయండి",
    "Enter your password": "మీ పాస్‌వర్డ్ నమోదు చేయండి",
    "Describe the purifier or filtration product you are looking for...": "మీకు అవసరమైన ప్యూరిఫయర్ లేదా ఫిల్ట్రేషన్ ఉత్పత్తిని వివరించండి...",
    "Describe the purifier you are interested in...": "మీకు ఆసక్తి ఉన్న ప్యూరిఫయర్ గురించి వివరించండి...",
    "Describe the RO system you are interested in...": "మీకు ఆసక్తి ఉన్న RO సిస్టమ్ గురించి వివరించండి...",
    "Describe the filter or spare part you need...": "మీకు అవసరమైన ఫిల్టర్ లేదా స్పేర్ పార్ట్ వివరించండి...",
    "Describe the industrial filtration plant you need...": "మీకు అవసరమైన ఇండస్ట్రియల్ ఫిల్ట్రేషన్ ప్లాంట్ వివరించండి...",
    "Tell us about your purifier model and issue...": "మీ ప్యూరిఫయర్ మోడల్ మరియు సమస్య గురించి తెలియజేయండి...",

    // Brand Lockup Piece
    "BALA": "బాలా",
    "J": "జీ",
    "I": "",
    "BALAJI": "బాలాజీ",
  };

  // Prefix mappings for spec lines like "Capacity: 100 LPH"
  const SPEC_PREFIX_TE = [
    ["Capacity:", "సామర్థ్యం:"],
    ["Purification Capacity:", "శుద్ధి సామర్థ్యం:"],
    ["Purification Technology:", "శుద్ధి సాంకేతికత:"],
    ["Brand:", "బ్రాండ్:"],
    ["Automation Grade:", "ఆటోమేషన్ స్థాయి:"],
    ["Frame Material:", "ఫ్రేమ్ పదార్థం:"],
    ["Skid Material:", "స్కిడ్ పదార్థం:"],
    ["Feed Water TDS:", "ఫీడ్ వాటర్ TDS:"],
    ["Filter Media:", "ఫిల్టర్ మీడియా:"],
    ["Filter Type:", "ఫిల్టర్ రకం:"],
    ["Filter Size:", "ఫిల్టర్ పరిమాణం:"],
    ["Filter Length:", "ఫిల్టర్ పొడవు:"],
    ["Application type:", "వినియోగ రకం:"],
    ["Micron Rating:", "మైక్రాన్ రేటింగ్:"],
    ["Outer Diameter:", "బయటి వ్యాసం:"],
    ["Connection Size:", "కనెక్షన్ పరిమాణం:"],
    ["Housing Material:", "హౌసింగ్ పదార్థం:"],
    ["Process Medium:", "ప్రాసెస్ మాధ్యమం:"],
    ["Max flow rate:", "గరిష్ట ప్రవాహ రేటు:"],
    ["Element size:", "ఎలిమెంట్ పరిమాణం:"],
    ["Motor Power:", "మోటార్ పవర్:"],
    ["Estimated Price:", "అంచనా ధర:"],
  ];

  // Store exact original English text/attributes in WeakMaps so switching back to EN is lossless
  const origText = new WeakMap();
  const origAttrs = new WeakMap();
  let currentLang = DEFAULT_LANG;

  function normalize(str) {
    return (str || "").replace(/\s+/g, " ").trim();
  }

  function translateValue(raw) {
    const key = normalize(raw);
    if (!key) return raw;
    if (TE[key] !== undefined) return TE[key];

    // Spec line prefix translation
    for (const [enPrefix, tePrefix] of SPEC_PREFIX_TE) {
      if (key.startsWith(enPrefix)) {
        const rest = key.slice(enPrefix.length).trim();
        const translatedRest = TE[rest] !== undefined ? TE[rest] : rest;
        return `${tePrefix} ${translatedRest}`;
      }
    }

    // Dynamic "No products yet for ..." placeholder
    if (key.startsWith("No products yet for ")) {
      return "ఈ శోధనకు ఉత్పత్తులు లేవు: " + key.slice(20);
    }

    return raw;
  }

  function shouldSkipNode(node) {
    const parent = node.parentElement;
    if (!parent) return true;
    const tag = parent.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return true;
    if (parent.closest(".lang-switch")) return true;
    if (parent.closest("svg")) return true;
    // Keep the styled BALAJI graphic wordmark in the right sign card intact when Telugu looks awkward mid-letter
    if (parent.closest(".balaji-wordmark")) return true;
    return false;
  }

  function translateTextNodes(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (shouldSkipNode(node)) continue;
      if (!origText.has(node)) {
        origText.set(node, node.nodeValue);
      }
      const original = origText.get(node);
      if (lang === "en") {
        if (node.nodeValue !== original) node.nodeValue = original;
      } else {
        const trimmed = normalize(original);
        if (!trimmed || !/[A-Za-z]/.test(trimmed)) continue;
        const translated = translateValue(trimmed);
        if (translated !== trimmed) {
          const leading = (original.match(/^\s*/) || [""])[0];
          const trailing = (original.match(/\s*$/) || [""])[0];
          node.nodeValue = leading + translated + trailing;
        }
      }
    }
  }

  function translateAttributes(lang) {
    const els = document.querySelectorAll("[placeholder], [title]");
    els.forEach((el) => {
      if (el.closest(".lang-switch")) return;
      if (!origAttrs.has(el)) {
        origAttrs.set(el, {
          placeholder: el.getAttribute("placeholder"),
          title: el.getAttribute("title"),
        });
      }
      const saved = origAttrs.get(el);
      if (saved.placeholder !== null) {
        el.setAttribute(
          "placeholder",
          lang === "te" ? translateValue(saved.placeholder) : saved.placeholder
        );
      }
      if (saved.title !== null) {
        el.setAttribute(
          "title",
          lang === "te" ? translateValue(saved.title) : saved.title
        );
      }
    });
  }

  let origDocTitle = document.title;

  function updateSwitchButtons(lang) {
    document.querySelectorAll(".lang-switch-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "te";
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage failures
    }
    document.documentElement.lang = currentLang;
    document.title = currentLang === "te" ? translateValue(origDocTitle) : origDocTitle;

    translateTextNodes(currentLang);
    translateAttributes(currentLang);
    updateSwitchButtons(currentLang);

    // Notify script.js (e.g., to re-measure carousel width after text resize)
    window.dispatchEvent(new CustomEvent("balaji:langchange", { detail: { lang: currentLang } }));
  }

  // Load saved language or default to Telugu ("te")
  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "te") return saved;
    } catch (_) {
      // Ignore storage failures
    }
    return DEFAULT_LANG;
  }

  // Bind click events for all language switcher buttons
  function bindSwitchers() {
    document.addEventListener("click", (event) => {
      const btn = event.target.closest(".lang-switch-btn");
      if (!btn) return;
      const targetLang = btn.dataset.lang;
      if (targetLang === "en" || targetLang === "te") {
        applyLanguage(targetLang);
      }
    });
  }

  // Public helper API used by script.js
  window.balajiI18n = {
    getLang: () => currentLang,
    setLang: applyLanguage,
    apply: () => applyLanguage(currentLang),
    t: (text) => (currentLang === "te" ? translateValue(text) : text),
  };

  bindSwitchers();
  // Apply right after DOM is ready (and after script.js clones carousel cards)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      origDocTitle = document.title;
      setTimeout(() => applyLanguage(getInitialLang()), 0);
    });
  } else {
    setTimeout(() => applyLanguage(getInitialLang()), 0);
  }
})();
