const hotels = [
  { id: 1, coordinates: [17.405362, 102.801614], name: "The Old Inn", rate: "A" },
  { id: 2, coordinates: [17.405582, 102.801891], name: "At Home at Udon", rate: "A" },
  { id: 3, coordinates: [17.403308, 102.801299], name: "City Inn Udonthani", rate: "B" },
  { id: 4, coordinates: [17.405259, 102.801955], name: "Banbua Grand Udon Hotel", rate: "A" },
  { id: 6, coordinates: [13.735797, 100.552139], name: "Boss Suites Nana", rate: "A" },
  { id: 6, coordinates: [13.738398, 100.553222], name: "The Dawin Hotel", rate: "A" },
  { id: 7, coordinates: [13.730815, 100.570518], name: "Retro 39 Hotel", rate: "A" },
  { id: 8, coordinates: [13.7354, 100.561899], name: "Darjelling Boutique Hotel", rate: "D" },
  { id: 9, coordinates: [13.735208, 100.555749], name: "La Petite Salil Sukhumvit 8", rate: "A" },
  { id: 10, coordinates: [13.740061, 100.553282], name: "DI Place Hotel", rate: "B" },
  { id: 11, coordinates: [13.740098, 100.559513], name: "Arte Hotel", rate: "A" },
  { id: 12, coordinates: [13.755984, 100.536349], name: "Top High Airport Link Hotel", rate: "D" },
  { id: 13, coordinates: [13.739697, 100.553111], name: "Nana City Hotel", rate: "B" },
  { id: 14, coordinates: [13.736028, 100.555833], name: "Sawasdee Hotel Sukhumvit Soi 8", rate: "A" },
  { id: 15, coordinates: [13.740464, 100.509917], name: "Hotel Royal Bangkok China Town", rate: "B" },
  { id: 16, coordinates: [13.742774, 100.557949], name: "Citrus Sukhumvit 13 Nana Bangkok", rate: "B" },
  { id: 17, coordinates: [13.755, 100.540559], name: "Baiyoke Boutique Hotel", rate: "C" },
  { id: 18, coordinates: [13.757427, 100.525845], name: "Bangkok Oasis Hotel", rate: "A" },
  { id: 19, coordinates: [13.737995, 100.555823], name: "The Promenade Hotel", rate: "C" },
  { id: 20, coordinates: [13.734755, 100.56752], name: "Sakura Sky Residence", rate: "C" },
  { id: 21, coordinates: [13.739093, 100.511107], name: "China Town Hotel", rate: "C" },
  { id: 22, coordinates: [13.786271, 100.569448], name: "Bangkok 68", rate: "B" },
  { id: 23, coordinates: [13.753989, 100.476395], name: "Baansuanprannok Hotel", rate: "A" },
  { id: 24, coordinates: [12.566517, 99.957703], name: "Hua Hin Loft Hotel", rate: "C" },
  { id: 25, coordinates: [12.564055, 99.959598], name: "VISA Hotel Hua Hin", rate: "B" },
  { id: 26, coordinates: [12.551595, 99.957928], name: "Guuden Hua Hin", rate: "A" },
  { id: 27, coordinates: [12.554708, 99.952678], name: "Initial Hua Hin Hotel & Residence", rate: "C" },
  { id: 28, coordinates: [12.569252, 99.958914], name: "Baan Busarin Hotel", rate: "A" },
  { id: 29, coordinates: [12.568896, 99.959501], name: "Sirin Hotel", rate: "D" },
  { id: 30, coordinates: [14.034069, 99.51829], name: "Pong Phen Guesthouse", rate: "B" },
  { id: 31, coordinates: [16.429487, 102.832127], name: "Kosa Hotel & Wellness Center", rate: "B" },
  { id: 32, coordinates: [16.423759, 102.839686], name: "Mantra Varee Hotel", rate: "C" },
  { id: 33, coordinates: [16.43094, 102.830423], name: "Chada Veranda Hotel", rate: "B" },
  { id: 34, coordinates: [16.430788, 102.830955], name: "Phanthipha Residence", rate: "C" },
  { id: 35, coordinates: [14.97447, 102.08679], name: "Siri Hotel", rate: "C" },
  { id: 36, coordinates: [14.975005, 102.085575], name: "Leosor Hotel", rate: "A" },
  { id: 37, coordinates: [14.977621, 102.076849], name: "U Place Korat", rate: "B" },
  { id: 38, coordinates: [14.973263, 102.091178], name: "Moonlight House", rate: "B" },
  { id: 39, coordinates: [12.568377, 101.464437], name: "Lazy Sandals", rate: "A" },
  { id: 40, coordinates: [12.567098, 101.461886], name: "Riddim Garden", rate: "A" },
  { id: 41, coordinates: [17.880495, 102.747756], name: "White Inn Nongkhai", rate: "B" },
  { id: 42, coordinates: [17.881238, 102.74731], name: "Nongkhai City Hotel", rate: "A" },
  { id: 43, coordinates: [17.865934, 102.731585], name: "Park & Pool Hotel", rate: "A" },
  { id: 44, coordinates: [7.885035, 98.297947], name: "Islanda Boutique Hotel", rate: "C" },
  { id: 45, coordinates: [7.885943, 98.298276], name: "iCheck inn Residences Patong", rate: "A" },
  { id: 46, coordinates: [7.884167, 98.29777], name: "Tropical Sunset Hotel Patong", rate: "C" },
  { id: 47, coordinates: [7.884389, 98.297533], name: "Breezotel", rate: "C" },
  { id: 48, coordinates: [7.892633, 98.300521], name: "Acca Patong", rate: "C" },
  { id: 49, coordinates: [12.936715, 100.886095], name: "Hotel Pattaya Beach", rate: "C" },
  { id: 50, coordinates: [12.936497, 100.88467], name: "Eastiny Seven Hotel", rate: "C" },
  { id: 51, coordinates: [12.962248, 100.910622], name: "Centre Point Prime Hotel Pattaya", rate: "A" },
  { id: 52, coordinates: [12.92854, 100.891651], name: "At Home Resort Pattaya", rate: "A" },
  { id: 53, coordinates: [12.936659, 100.887321], name: "August Suites Pattaya", rate: "A" },
  { id: 54, coordinates: [12.936013, 100.88373], name: "Eastiny Inn", rate: "A" },
  { id: 55, coordinates: [12.682443, 101.257446], name: "Crystal Jade Rayong Hotel", rate: "C" },
  { id: 56, coordinates: [14.219957, 99.05204], name: "Riverside Hill Resort and Restaurant", rate: "C" },
  { id: 57, coordinates: [14.886431, 103.499589], name: "Thongtarin Hotel", rate: "B" },
  { id: 58, coordinates: [14.885101, 103.504302], name: "Surin Mansion", rate: "C" },
  { id: 59, coordinates: [12.899089, 100.86727], name: "Escobar and Guesthouse", rate: "C" },
  { id: 60, coordinates: [13.812766, 100.563598], name: "TD Bangkok", rate: "C" },
  { id: 61, coordinates: [13.103126, 99.940558], name: "Thanyachatra Boutique", rate: "B" },
  { id: 62, coordinates: [12.931146, 100.880356], name: "A.A. Pattaya Golden Beach Hotel", rate: "C" },
  { id: 63, coordinates: [12.925486, 100.786211], name: "At The Beach Koh Larn", rate: "A" },
  { id: 64, coordinates: [12.924041, 100.874214], name: "Babylon Residence Inn Pattaya", rate: "C" },
  { id: 65, coordinates: [12.923946, 100.787426], name: "Bee Orchid Pool Villa", rate: "A" },
  { id: 66, coordinates: [12.957145, 100.890382], name: "Blue Boat Hotel JC", rate: "C" },
  { id: 67, coordinates: [12.923858, 100.877957], name: "Boutique City And Bravo Hotel Pattaya", rate: "C" },
  { id: 68, coordinates: [12.934029, 100.888354], name: "D Hotel Pattaya", rate: "B" },
  { id: 69, coordinates: [12.932893, 100.895384], name: "DeeProm Pattaya Hotel", rate: "A" },
  { id: 70, coordinates: [12.924497, 100.789023], name: "HappyLove2 Seaview", rate: "B" },
  { id: 71, coordinates: [12.929263, 100.884964], name: "Katesiree House", rate: "B" },
  { id: 72, coordinates: [17.883032, 102.746455], name: "Klang Muang @ Nongkhai Hotel", rate: "C" },
  { id: 73, coordinates: [12.887554, 100.880359], name: "Lighthouse Residence Pattaya", rate: "B" },
  { id: 74, coordinates: [12.674425, 100.912021], name: "Little Hill Sattahip Resort", rate: "C" },
  { id: 75, coordinates: [14.973217, 102.095775], name: "Mayflower Grand Hotel Korat", rate: "A" },
  { id: 76, coordinates: [12.56879, 101.464371], name: "MossMan House", rate: "B" },
  { id: 77, coordinates: [12.93042, 100.884508], name: "Pasadena Lodge", rate: "A" },
  { id: 78, coordinates: [12.572179, 99.959876], name: "Plaza Huahin", rate: "B" },
  { id: 79, coordinates: [13.738419, 100.556055], name: "Stable Lodge Hotel & Restaurant", rate: "C" },
  { id: 80, coordinates: [12.889725, 100.887635], name: "Tevan Jomtien Hotel Pattaya", rate: "B" },
  { id: 81, coordinates: [12.884945, 100.880823], name: "Thai Orchid Guest House", rate: "C" },
  { id: 82, coordinates: [17.406937, 102.802441], name: "Top Hostel Udon Thani", rate: "B" },
  { id: 83, coordinates: [13.286081, 100.921335], name: "View Mansion", rate: "C" },
  { id: 84, coordinates: [12.54097, 101.954986], name: "Villa Phra Chan Resort", rate: "A" },
  { id: 85, coordinates: [12.567051, 99.960074], name: "Wannara Hotel Hua Hin", rate: "B" },
  { id: 86, coordinates: [12.791779, 99.982636], name: "Golden Guest House", rate: "C" },
  { id: 87, coordinates: [13.154012, 100.805422], name: "Yellow House Koh Si Chang", rate: "B" },
  { id: 88, coordinates: [12.79186, 99.98222], name: "The Beach Cha-Am Guesthouse & Residence", rate: "C" },
  { id: 89, coordinates: [12.791841, 99.981478], name: "Cha-Am My House", rate: "B" },
  { id: 90, coordinates: [12.796469, 99.984246], name: "Chaleelay Hotel", rate: "C" },
  { id: 91, coordinates: [14.359901, 100.579286], name: "Unyak Room", rate: "A" },
  { id: 92, coordinates: [14.994889, 103.092098], name: "Sita Princess Hotel", rate: "B" },
  { id: 93, coordinates: [18.792717, 98.99103], name: "Manee House", rate: "D" },
  { id: 94, coordinates: [18.783932, 98.991843], name: "Top North Guesthouse", rate: "D" },
  { id: 95, coordinates: [18.786806, 98.992959], name: "Top North Hotel", rate: "B" },
  { id: 96, coordinates: [18.783843, 98.994814], name: "Centre Place Hotel", rate: "D" },
  { id: 97, coordinates: [13.291257, 100.916629], name: "Lomsabai Apartments", rate: "C" },
  { id: 98, coordinates: [13.282853, 100.916387], name: "Sleep Hotel", rate: "C" },
  { id: 99, coordinates: [8.643003, 98.251686], name: "Rakkawan Residence Khao Lak", rate: "C" },
];

const restaurants = [
  { id: 1, coordinates: [14.975518, 102.087433], name: "Monkey Bar/Restaurant Korat", rate: "A" },
  { id: 2, coordinates: [13.740244, 100.552819], name: "Hillary 1", rate: "A" },
];

const bars = [
  { id: 1, coordinates: [12.899089, 100.86727], name: "Escobar and Guesthouse", rate: "B" },
  { id: 2, coordinates: [18.790917, 98.990488], name: "Zoe in Yellow", rate: "A" },
  { id: 3, coordinates: [18.784986, 98.994155], name: "White Bar", rate: "C" },
  { id: 4, coordinates: [18.784371, 98.995027], name: "Up 2 U Bar", rate: "B" },
  { id: 5, coordinates: [18.784147305777065, 98.99614717054848], name: "Sweethearts Bar", rate: "B" },
  { id: 6, coordinates: [12.569294338821438, 99.96026067062952], name: "Barbon HuaHin", rate: "A" },
  { id: 7, coordinates: [18.784432858702445, 98.99565339591872], name: "Good Friends Bar", rate: "A" },
  { id: 8, coordinates: [18.783616770989433, 98.99768338772431], name: "789 Bar", rate: "B" },
  { id: 9, coordinates: [18.784574132783664, 98.99518875757963], name: "Paradise Bar", rate: "C" },
  { id: 10, coordinates: [18.78393073935348, 98.99775008527652], name: "King Kong's Bar", rate: "C" },
  { id: 11, coordinates: [18.79118592413396, 98.99035782944776], name: "Hakuna Matata", rate: "B" },
  { id: 12, coordinates: [14.350791983659759, 100.60616527270113], name: "New Cow Boy", rate: "A" },
  { id: 13, coordinates: [12.791924780560565, 99.98130772503998], name: "The Dog House Bar & Grill", rate: "C" },
  { id: 14, coordinates: [12.7920965390908, 99.9815977883363], name: "Double 6 Sports Bar", rate: "B" },
  { id: 15, coordinates: [12.571372009471105, 99.95958553982743], name: "The Temple Irish Bar & Restaurant", rate: "B" },
  { id: 16, coordinates: [12.56596811734928, 99.95969118281388], name: "Lek Bar", rate: "B" },
  { id: 17, coordinates: [12.56502263031414, 99.95622859137345], name: "Bimmy's Bar", rate: "B" },
  { id: 18, coordinates: [12.5557622374263, 99.95652638096757], name: "Lucky Bar Hua Hin", rate: "A" },
  { id: 19, coordinates: [14.975518668041438, 102.08743300633245], name: "Monkey Bar/Restaurant Korat", rate: "A" },
  { id: 20, coordinates: [14.976436959938628, 102.09506090858399], name: "Tiger is coming beer and eatery", rate: "B" },
  { id: 21, coordinates: [16.429733013305107, 102.83111896465806], name: "My Bar", rate: "A" },
  { id: 22, coordinates: [16.429269605556144, 102.83089740872059], name: "Smile Bar & Restaurant", rate: "A" },
  { id: 23, coordinates: [16.429912204397116, 102.83110522944075], name: "Lucky Bar", rate: "B" },
  { id: 24, coordinates: [17.40662959910852, 102.80197085029155], name: "Honey Bar 1", rate: "B" },
  { id: 25, coordinates: [17.405809053416327, 102.80206866230276], name: "Pegasus Bar", rate: "C" },
  { id: 26, coordinates: [17.405109707278196, 102.80188017702146], name: "Tiffy Bar", rate: "A" },
  { id: 27, coordinates: [17.88183945076246, 102.74733159062194], name: "Jimmy Bar 2", rate: "C" },
  { id: 28, coordinates: [17.883605866268354, 102.74549964188407], name: "Danish Corner", rate: "A" },
  { id: 29, coordinates: [17.881060895011153, 102.74729940411453], name: "Aussie Booze Bar", rate: "A" },
  { id: 30, coordinates: [17.879930421333494, 102.7480244062644], name: "Moonshine Bar", rate: "A" },
  { id: 31, coordinates: [17.40489279796676, 102.8016434720826], name: "Meeting Point", rate: "B" },
  { id: 32, coordinates: [17.40451431999581, 102.802807531681], name: "New Smile Bar", rate: "B" },
  { id: 33, coordinates: [17.88120574762173, 102.73966050920227], name: "Bamboo Bar", rate: "B" },
  { id: 34, coordinates: [14.887303291658721, 103.49989197115136], name: "Fantasy Restaurant & Bar", rate: "A" },
  { id: 35, coordinates: [14.996907306549156, 103.09781719999297], name: "Bee Stop Bar and Grill Buriram", rate: "B" },
  { id: 36, coordinates: [12.675861753555418, 101.23895433556697], name: "East House Pub & Restaurant", rate: "A" },
  { id: 37, coordinates: [12.5661925693651, 101.46096540839319], name: "Naga Bar", rate: "B" },
  { id: 38, coordinates: [14.888332334531375, 103.50037627098583], name: "FATBoyd", rate: "A" },
  { id: 39, coordinates: [16.432106558231926, 102.84228619090204], name: "Tawandang Mahason Na Khon Kaen", rate: "A" },
  { id: 40, coordinates: [14.96860384544176, 102.06494796343442], name: "Tawandang Mahason Na Korat", rate: "A" },
  { id: 41, coordinates: [14.885791914707834, 103.4989658180175], name: "Tawandang Mahason Na Surin", rate: "A" },
  { id: 42, coordinates: [13.81295911601647, 100.56074070387731], name: "Akiba Izakaya", rate: "A" },
  { id: 43, coordinates: [13.761316115533697, 100.4936747616244], name: "YABAR Secret Bar & Rooftop", rate: "A" },
  { id: 44, coordinates: [12.954047590532143, 100.88948201806862], name: "Nice Bar Pattaya", rate: "B" },
  { id: 45, coordinates: [13.740676308300387, 100.55309803818272], name: "Hillary 2", rate: "B" },
  { id: 46, coordinates: [13.740346695280111, 100.55293657095719], name: "Angels Four", rate: "B" },
  { id: 47, coordinates: [13.740244025410835, 100.55281955193156], name: "Hillary 1", rate: "A" },
  { id: 48, coordinates: [12.928829378656992, 100.88173317928299], name: "Easy Bar", rate: "C" },
  { id: 49, coordinates: [12.929467763257785, 100.8800906470178], name: "Bodega Bar", rate: "C" },
  { id: 50, coordinates: [12.930422640685324, 100.89430976626855], name: "Yaya Beer bar", rate: "B" },
  { id: 51, coordinates: [12.931822958199133, 100.88567613128362], name: "Bar 307", rate: "C" },
  { id: 52, coordinates: [12.93629420824319, 100.88479764710088], name: "Zombies", rate: "C" },
  { id: 53, coordinates: [12.929449014205101, 100.88647248220195], name: "Smile Bar", rate: "C" },
  { id: 54, coordinates: [12.93147206311666, 100.88669426365928], name: "Kisses Bar", rate: "C" },
  { id: 55, coordinates: [12.931654503477858, 100.88525598624054], name: "Palm Beach Bar Tree Town Pattaya", rate: "A" },
  { id: 56, coordinates: [12.929937163039332, 100.88543714328856], name: "VOODOO Pattaya", rate: "B" },
  { id: 57, coordinates: [12.932232535227461, 100.88653745327608], name: "Blue Moon Bar", rate: "B" },
  { id: 58, coordinates: [12.932607810231255, 100.88483298833627], name: "Skammer Bar", rate: "B" },
  { id: 59, coordinates: [12.936934586839588, 100.88340448567163], name: "SP Swiss Bar", rate: "C" },
  { id: 60, coordinates: [12.937053529574323, 100.88312687704511], name: "Lovely Corner", rate: "C" },
  { id: 61, coordinates: [12.936946882910192, 100.8833522928831], name: "Black Angels", rate: "C" },
  { id: 62, coordinates: [12.936624038074465, 100.8840570432852], name: "Original Aussie Bar Soi 7", rate: "B" },
  { id: 63, coordinates: [12.935724854007287, 100.88461061733352], name: "Aussie Bar Soi 7-8", rate: "B" },
  { id: 64, coordinates: [12.896324532829412, 100.87066192339533], name: "Bunmee Bar", rate: "B" },
  { id: 65, coordinates: [12.886902200546379, 100.87997991116558], name: "Lucky Cat Bar", rate: "A" },
  { id: 66, coordinates: [12.886931050776361, 100.87965010687492], name: "WAZSUP Bar", rate: "A" },
];

const spots = [
  { id: 1, coordinates: [17.399121952609978, 102.80454952434532], name: "UD Town", rate: "B" },
  { id: 2, coordinates: [14.378792229714078, 100.57205485005078], name: "Wat Mahathat", rate: "B" },
  { id: 3, coordinates: [14.356778245163724, 100.56835510919971], name: "Buddha Head Embedded in a Banyan Tree", rate: "A" },
  { id: 4, coordinates: [14.358752937260483, 100.56746254964878], name: "Wat Ratchaburana", rate: "B" },
  { id: 5, coordinates: [14.35596071047293, 100.55802911862875], name: "Wat Phra Si Sanphet", rate: "B" },
  { id: 6, coordinates: [18.785346014585716, 99.0002971460464], name: "Night Bazaar Chiang Mai", rate: "B" },
  { id: 7, coordinates: [13.80028110526398, 100.55023137826979], name: "Chatuchak Weekend Market", rate: "A" },
  { id: 8, coordinates: [13.759024796335137, 100.49723633964234], name: "Khao San Road", rate: "A" },
  { id: 9, coordinates: [13.731782441043151, 100.54165548197031], name: "Lumphini Park", rate: "B" },
  { id: 10, coordinates: [13.744952197020742, 100.52996672614958], name: "MBK Center Bangkok", rate: "B" },
  { id: 11, coordinates: [13.738401206258207, 100.56044871265688], name: "Terminal 21 Bangkok", rate: "B" },
  { id: 12, coordinates: [13.539713685432671, 100.62321373963972], name: "Ancient City", rate: "A" },
  { id: 14, coordinates: [13.766992977219063, 100.56864309411557], name: "Train Night Market Ratchada", rate: "A" },
  { id: 15, coordinates: [13.704481873011673, 100.50325899272866], name: "Asiatique The Riverfront", rate: "B" },
  { id: 16, coordinates: [13.741195896600493, 100.50861292676133], name: "Chinatown Bangkok", rate: "A" },
  { id: 17, coordinates: [13.75020278573552, 100.53164728197068], name: "Chaloemla Gardens", rate: "A" },
  { id: 18, coordinates: [12.799020021419826, 99.96782662613933], name: "Cha-am Wednesday Night Market", rate: "A" },
  { id: 20, coordinates: [12.503275052408629, 99.96306888380771], name: "Rajabhakti Park - 7 Kings", rate: "C" },
  { id: 21, coordinates: [12.569972552900028, 99.96254803758633], name: "Hua Hin Beach", rate: "B" },
  { id: 22, coordinates: [12.501449426014235, 99.91502636846468], name: "Sam Pan Nam Floating Market", rate: "C" },
  { id: 23, coordinates: [12.571236528407466, 99.95546108080012], name: "Hua Hin Night Market", rate: "B" },
  { id: 24, coordinates: [12.891392832990206, 100.8739507031148], name: "Jomtien Beach Night Market", rate: "C" },
  { id: 25, coordinates: [14.031667773331675, 99.52555063389805], name: "Kanchanaburi War Cemetery", rate: "C" },
  { id: 26, coordinates: [13.971151564384853, 99.57877203746281], name: "Wat Ban Tham", rate: "B" },
  { id: 27, coordinates: [17.887225167415533, 102.78141929736702], name: "Sala Kaeo Ku", rate: "A" },
  { id: 28, coordinates: [8.737476847561766, 98.24249808192435], name: "White Sand Beach Khao Lak", rate: "B" },
  { id: 29, coordinates: [8.656309197398485, 98.28702408007312], name: "Ton Chong Fa Waterfall", rate: "A" },
  { id: 30, coordinates: [8.623207057687953, 98.23293224144581], name: "Small Sandy Beach", rate: "A" },
  { id: 31, coordinates: [16.425649645355033, 102.8345737250344], name: "Ruen Rom Night Food Market", rate: "C" },
  { id: 32, coordinates: [16.425451715162847, 102.83180167275543], name: "KhonKaen Art Wall", rate: "B" },
  { id: 33, coordinates: [14.974897846192281, 102.09800366664169], name: "Thao Suranaree Monument", rate: "B" },
  { id: 34, coordinates: [14.982163062683401, 102.08992701082072], name: "Terminal 21 Korat", rate: "B" },
  { id: 35, coordinates: [14.958101787315927, 102.04508553780576], name: "Saveone Night Market", rate: "A" },
  { id: 37, coordinates: [17.885665817361375, 102.74738128387442], name: "ThaSadet Market", rate: "B" },
  { id: 38, coordinates: [17.809892262054646, 102.74584215318711], name: "Nong Khai Aquarium", rate: "A" },
  { id: 39, coordinates: [18.036497005637877, 102.30420812620514], name: "Wat Pha Tak Suea", rate: "A" },
  { id: 40, coordinates: [7.893673218263491, 98.29677001075457], name: "Patong Bangla Road", rate: "C" },
  { id: 41, coordinates: [7.82770383860082, 98.31281011075401], name: "Big Buddha Phuket", rate: "A" },
  { id: 42, coordinates: [12.926473269419667, 100.87297998381233], name: "Pattaya Walking Street", rate: "C" },
  { id: 43, coordinates: [12.972934943164807, 100.88911601029692], name: "Sanctuary of Truth", rate: "A" },
  { id: 44, coordinates: [12.867949342153304, 100.90464784074646], name: "Pattaya Floating Market", rate: "C" },
  { id: 45, coordinates: [12.914743346585844, 100.8684556598973], name: "Wat Phra Yai", rate: "B" },
  { id: 46, coordinates: [12.765042837761914, 100.95580628389023], name: "Khao Chi Chan Buddha Mountain", rate: "A" },
  { id: 47, coordinates: [12.93306390799084, 100.88400908196168], name: "Pattaya Night Bazaar", rate: "B" },
  { id: 48, coordinates: [12.950089794622395, 100.89001129730511], name: "Terminal 21 Pattaya", rate: "B" },
  { id: 49, coordinates: [13.107781969537266, 99.9485281392806], name: "Phetchaburi Riverside Old Market", rate: "A" },
  { id: 50, coordinates: [13.135353227985295, 99.93284033788713], name: "Tham Khao Luang Cave", rate: "B" },
  { id: 51, coordinates: [13.11003591202133, 99.93660303172713], name: "Phra Nakhon Khiri", rate: "A" },
  { id: 52, coordinates: [14.939034482696496, 103.09373434931729], name: "Kradong Volcano", rate: "A" },
  { id: 53, coordinates: [14.945881805578265, 103.10321186849202], name: "Buriram City Stadium", rate: "B" },
  { id: 54, coordinates: [14.987315033352635, 103.10463343021868], name: "King Rama I Monument", rate: "B" },
  { id: 55, coordinates: [16.41884508391144, 102.81791096197564], name: "Ton Tann Market0", rate: "A" },
  { id: 56, coordinates: [17.41954980005023, 102.78093805788356], name: "Khaosod Duck", rate: "A" },
  { id: 57, coordinates: [17.400756620144463, 102.80662887619873], name: "Chao Pu-Ya Shrine", rate: "B" },
  { id: 58, coordinates: [17.857419351504642, 102.76090621846964], name: "Nong Khai Lotus Lake", rate: "B" },
  { id: 59, coordinates: [12.206659002264082, 100.01033592409176], name: "Phraya Nakhon Cave", rate: "A" },
  { id: 60, coordinates: [12.908550677040148, 100.88885457107953], name: "Buffalo Market", rate: "A" },
  { id: 61, coordinates: [12.908711769720508, 100.89310808467542], name: "Thepprasit Night Market", rate: "A" },
  { id: 62, coordinates: [12.570765304879298, 99.95611017536646], name: "Chatsila Night Market", rate: "A" },
  { id: 63, coordinates: [12.5705375465309, 99.95651250670922], name: "Patio Oldtown Market", rate: "A" },
  { id: 64, coordinates: [13.727671236836482, 100.51559337716175], name: "General Post Office", rate: "C" },
  { id: 65, coordinates: [13.732961267378979, 100.5127224957349], name: "Talat Noi Street Art", rate: "A" },
  { id: 66, coordinates: [18.781923600153835, 98.97965871058143], name: "Nong Buak Hard Public Park", rate: "B" },
  { id: 67, coordinates: [18.788730673192543, 98.98197464986607], name: "Wat Phra Singh", rate: "A" },
  { id: 68, coordinates: [18.78794135045485, 98.99342089226937], name: "Tha Phae Gate", rate: "A" },
];

// --------------------
// Icons
// --------------------

const myHotelIcon = new L.Icon({
  iconUrl: "../assets/images/hotel.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const myRestaurantIcon = new L.Icon({
  iconUrl: "../assets/images/food.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const myBarIcon = new L.Icon({
  iconUrl: "../assets/images/beer.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const mySpotIcon = new L.Icon({
  iconUrl: "../assets/images/camera.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// --------------------
// Hotel layer
// --------------------

const hotelLayer = new L.LayerGroup();

hotels.forEach((item) => {
  hotelLayer.addLayer(
    new L.Marker(item.coordinates, {
      icon: myHotelIcon,
    }).bindPopup(`<strong>${item.name}</strong><span>Rate: ${item.rate}</span>`),
  );
});

// --------------------
// Restaurant layer
// --------------------

const restaurantLayer = new L.LayerGroup();

restaurants.forEach((item) => {
  restaurantLayer.addLayer(
    new L.Marker(item.coordinates, {
      icon: myRestaurantIcon,
    }).bindPopup(`<strong>${item.name}</strong><span>Rate: ${item.rate}</span>`),
  );
});

// --------------------
// Bar layer
// --------------------

const barLayer = new L.LayerGroup();

bars.forEach((item) => {
  barLayer.addLayer(
    new L.Marker(item.coordinates, {
      icon: myBarIcon,
    }).bindPopup(`<strong>${item.name}</strong><span>Rate: ${item.rate}</span>`),
  );
});

// --------------------
// Spot layer
// --------------------

const spotLayer = new L.LayerGroup();

spots.forEach((item) => {
  spotLayer.addLayer(
    new L.Marker(item.coordinates, {
      icon: mySpotIcon,
    }).bindPopup(`<strong>${item.name}</strong><span>Rate: ${item.rate}</span>`),
  );
});

// --------------------
// Base map
// --------------------

const osmLayer = new L.TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
});

// --------------------
// Map
// --------------------

const map = new L.Map("map", {
  zoomControl: false,
  layers: [osmLayer, hotelLayer, restaurantLayer, barLayer, spotLayer],
}).setView([13.69569, 100.75167], 7);

// --------------------
// Layer control
// --------------------

const hotelsBtn = document.getElementById("hotels-btn");
const restaurantsBtn = document.getElementById("restaurants-btn");
const barsBtn = document.getElementById("bars-btn");
const spotsBtn = document.getElementById("spots-btn");

hotelsBtn.addEventListener("click", () => {
  if (map.hasLayer(hotelLayer)) {
    map.removeLayer(hotelLayer);
    hotelsBtn.classList.remove("active");
  } else {
    map.addLayer(hotelLayer);
    hotelsBtn.classList.add("active");
  }
});

restaurantsBtn.addEventListener("click", () => {
  if (map.hasLayer(restaurantLayer)) {
    map.removeLayer(restaurantLayer);
    restaurantsBtn.classList.remove("active");
  } else {
    map.addLayer(restaurantLayer);
    restaurantsBtn.classList.add("active");
  }
});

barsBtn.addEventListener("click", () => {
  if (map.hasLayer(barLayer)) {
    map.removeLayer(barLayer);
    barsBtn.classList.remove("active");
  } else {
    map.addLayer(barLayer);
    barsBtn.classList.add("active");
  }
});

spotsBtn.addEventListener("click", () => {
  if (map.hasLayer(spotLayer)) {
    map.removeLayer(spotLayer);
    spotsBtn.classList.remove("active");
  } else {
    map.addLayer(spotLayer);
    spotsBtn.classList.add("active");
  }
});
