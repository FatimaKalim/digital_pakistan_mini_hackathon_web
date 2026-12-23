import ajkImg from '../assets/region_ajk.jpg'
import balochistanImg from '../assets/region_balochistan.jpg'
import gbImg from '../assets/region_gb.jpg'
import kpImg from '../assets/region_kp.jpg'
import punjabImg from '../assets/region_punjab.jpg'
import sindhImg from '../assets/region_sindh.jpg'

/**
 * Structured cultural profiles for Pakistan's six major regions represented in RABTA.
 * Each profile notes internal diversity rather than reducing any region to a single community.
 */
export const REGIONS = [
  {
    id: 'punjab',
    name: 'Punjab',
    urduName: 'پنجاب',
    tagline: 'Land of Five Rivers',
    capital: 'Lahore',
    landscape: 'Fertile river plains, historic walled cities, and the Pothohar plateau',
    coordinatesNote: 'Eastern Plains',
    primaryLanguageId: 'punjabi',
    image: punjabImg,
    imageAlt: 'Sandstone Mughal courtyard arches with glazed tilework and calm water reflection in Punjab',
    imageCredit: 'Editorial illustration inspired by Wazir Khan and Badshahi Mosque architecture (generated asset)',
    accentColor: '#994930',
    overview:
      'Punjab stretches from the Pothohar plateau in the north to the Cholistan desert in the south, shaped by the Indus river system and centuries of agrarian, Sufi, and architectural heritage.',
    diversityNote:
      'Punjab is home to diverse linguistic and cultural traditions including Majhi, Pothwari, Hindko-speaking pockets, Saraiki in the south, and vibrant urban communities in Lahore, Faisalabad, Multan, and Rawalpindi.',
    languages: ['Punjabi (Majhi, Pothwari, Jhangochi)', 'Saraiki', 'Urdu', 'Hindko (northern districts)'],
    clothing:
      'Shalwar kameez paired with embroidered phulkari dupattas, khussas (handcrafted leather footwear), and traditional turbans (pagri) worn on formal and ceremonial occasions. In southern cities like Multan, block-printed and mirror-accented fabrics are also widely worn.',
    food:
      'Seasonal rural and urban staples such as sarson ka saag with makki di roti in winter, slow-cooked Lahori chanay, lassi in clay tumblers, Multani sohan halwa, and fragrant biryani and pulao served during family gatherings.',
    festivals:
      'Basant spring heritage (observed historically through kites and yellow attire), Mela Chiraghan in Lahore, Urs gatherings of Sufi poets such as Bulleh Shah and Shah Hussain, and harvest celebrations around Vaisakhi.',
    artsAndCrafts:
      'Multan’s blue-glazed kashi pottery, intricate camel-skin lamps (naqqashi), kashi-kari tilework in historic mosques, phulkari silk embroidery, brasswork, and dhol-accompanied folk music and bhangra.',
    heritage: [
      {
        title: 'Wazir Khan & Mughal Lahore',
        detail: 'Built in the 17th century, Wazir Khan Mosque showcases glazed kashi-kari tilework and fresco painting in the heart of Lahore’s Walled City.',
      },
      {
        title: 'Shrines of Multan & Uch Sharif',
        detail: 'Cobalt and turquoise tiled mausoleums across southern Punjab testify to centuries of Sufi scholarship and Central Asian artistic exchange.',
      },
      {
        title: 'Rohtas & Taxila',
        detail: 'UNESCO-listed sites in the Pothohar region linking ancient Gandhara scholarship with 16th-century defensive masonry.',
      },
    ],
    facts: [
      'The name Punjab derives from Persian words meaning "five waters" (panj = five, ab = water), referring to the Jhelum, Chenab, Ravi, Beas, and Sutlej rivers.',
      'Classical Punjabi Sufi poetry by Baba Farid, Shah Hussain, Bulleh Shah, and Waris Shah remains sung across South Asia today.',
      'Chiniot is widely recognized for centuries-old hand-carved wooden furniture craftsmanship passed down through family workshops.',
    ],
    traditions: 'Warm courtyard hosting, poetry evenings (mehfil), shared tandoor bread, and seasonal harvest gratitude.',
    relatedRegionIds: ['sindh', 'azad-kashmir'],
    highlights: {
      languageSummary: 'Punjabi, Saraiki & Urdu',
      foodSummary: 'Sarson ka saag, makki di roti, Multani sohan halwa',
      clothingSummary: 'Shalwar kameez, phulkari dupatta & handcrafted khussas',
      festivalSummary: 'Mela Chiraghan, Sufi Urs & harvest gatherings',
      craftSummary: 'Multani blue pottery, naqqashi & phulkari embroidery',
      traditionSummary: 'Shared courtyard hospitality and Sufi poetry mehfils',
    },
  },
  {
    id: 'sindh',
    name: 'Sindh',
    urduName: 'سندھ',
    tagline: 'Cradle of the Indus',
    capital: 'Karachi',
    landscape: 'Indus delta, Thar desert, carved sandstone hills, and the Arabian Sea coast',
    coordinatesNote: 'Southern Indus Valley',
    primaryLanguageId: 'sindhi',
    image: sindhImg,
    imageAlt: 'Carved honey-colored sandstone arches inspired by Makli Necropolis with traditional indigo and crimson Ajrak cloth',
    imageCredit: 'Editorial illustration inspired by Makli Necropolis and Ajrak block-printing (generated asset)',
    accentColor: '#1b4332',
    overview:
      'Sindh bridges ancient Indus Valley civilizations, thriving maritime trade along the Arabian Sea, serene Sufi poetry, and the dynamic urban mosaic of Karachi.',
    diversityNote:
      'Alongside Sindhi-speaking communities across interior Sindh, the province includes Urdu-speaking, Gujarati, Memon, Balochi, Saraiki, Brahui, Hindu, Christian, and Parsi communities—especially in Karachi, Hyderabad, and Tharparkar.',
    languages: ['Sindhi (Vicholi, Larri, Thari)', 'Urdu', 'Gujarati & Memoni', 'Balochi & Saraiki'],
    clothing:
      'Iconic geometric block-printed Ajrak shawls (offered to honored guests as a mark of respect), mirror-worked Sindhi topi caps, richly embroidered gaj tunics, and traditional rilli-patterned textiles.',
    food:
      'Sindhi biryani layered with potatoes and dried plums, dal pakwan (crispy flatbread with spiced lentils), sai bhaji (wholesome spinach and lentil dish), palla fish along the Indus, and sweet mitho lolo.',
    festivals:
      'Sindhi Cultural Day (celebrated with Ajrak and Sindhi topi), Urs of Shah Abdul Latif Bhittai at Bhit Shah, Holi celebrations in Tharparkar and Umerkot, and seasonal folk melas.',
    artsAndCrafts:
      'Multi-stage natural-dye Ajrak block printing, hand-stitched rilli patchwork quilts, Hala’s glazed kashi pottery and lacquered woodwork (jandi), and Thari embroidery.',
    heritage: [
      {
        title: 'Mohenjo-daro',
        detail: 'One of the world’s earliest planned urban settlements (c. 2500 BCE), featuring baked-brick grids and advanced drainage.',
      },
      {
        title: 'Makli Necropolis',
        detail: 'A UNESCO World Heritage site near Thatta displaying centuries of carved sandstone and glazed brick funerary artistry.',
      },
      {
        title: 'Bhit Shah & Sufi Music',
        detail: 'The shrine of poet-philosopher Shah Abdul Latif Bhittai keeps the Shah jo Risalo alive through nightly yaktaro and damburo recitals.',
      },
    ],
    facts: [
      'Traditional Ajrak printing involves over a dozen careful steps of washing, mordanting, block-stamping, and natural indigo/madder dyeing.',
      'Rilli quilts are handmade using geometric cotton scraps, often worked collaboratively by women in rural households.',
      'Shah Abdul Latif Bhittai’s poetry celebrates devotion, resilience, and everyday heroines from across Sindh and neighboring regions.',
    ],
    traditions: 'Presenting an Ajrak shawl to welcome guests, evening otaq (community lounge) tea gatherings, and poetic storytelling.',
    relatedRegionIds: ['balochistan', 'punjab'],
    highlights: {
      languageSummary: 'Sindhi, Urdu, Gujarati & Balochi',
      foodSummary: 'Sindhi biryani, dal pakwan & sai bhaji',
      clothingSummary: 'Ajrak shawls, Sindhi topi & embroidered gaj',
      festivalSummary: 'Sindhi Cultural Day, Bhit Shah Urs & Thari melas',
      craftSummary: 'Ajrak block-printing, rilli quilts & Hala pottery',
      traditionSummary: 'Ajrak guest honor and otaq community gatherings',
    },
  },
  {
    id: 'khyber-pakhtunkhwa',
    name: 'Khyber Pakhtunkhwa',
    urduName: 'خیبر پختونخوا',
    tagline: 'Mountain Passes & Living Valleys',
    capital: 'Peshawar',
    landscape: 'Cedar-clad valleys, Hindu Kush and Himalayan passes, and historic trade bazaars',
    coordinatesNote: 'Northwestern Highlands',
    primaryLanguageId: 'pashto',
    image: kpImg,
    imageAlt: 'Emerald Swat Valley river seen through a carved dark deodar wood veranda with a copper samovar tea vessel',
    imageCredit: 'Editorial illustration inspired by Swat Valley and Peshawari woodwork (generated asset)',
    accentColor: '#255a43',
    overview:
      'From the ancient trading hub of Peshawar to the lush valleys of Swat, Kaghan, Abbottabad, and Chitral, Khyber Pakhtunkhwa weaves together mountain hospitality, literary traditions, and millennia of Silk Road history.',
    diversityNote:
      'While Pashto is widely spoken, the province is richly multilingual: Hindko thrives in Peshawar and Hazara, Khowar in Chitral, Kohistani and Shina in northern valleys, Saraiki in Dera Ismail Khan, and Kalasha in the valleys of Chitral.',
    languages: ['Pashto', 'Hindko', 'Khowar (Chitral)', 'Saraiki (southern districts)', 'Kohistani & Kalasha'],
    clothing:
      'Loose-fitting shalwar kameez paired with handmade leather Peshawari chappals, woolen pakol caps in northern valleys, traditional waistcoats, and finely embroidered chadors and shawls.',
    food:
      'Hospitality centers around freshly baked tandoori naan, slow-cooked chapli kabab, aromatic Kabuli pulao, lamb karahi, and endless cups of cardamom-scented green tea (kahwa) poured from ornate copper samovars.',
    festivals:
      'Eid gatherings with communal dastarkhwans, Attan folk dance celebrations at weddings, Josh and Chilam Joshi seasonal festivals of the Kalash valleys, and Shandur Polo Festival.',
    artsAndCrafts:
      'Peshawar’s Qissa Khwani brass and copperware, intricate deodar wood carving in Swat and Chitral, handwoven wool patti cloth, geometric kilims, and rabab-accompanied folk music.',
    heritage: [
      {
        title: 'Qissa Khwani Bazaar',
        detail: 'Historically called the "Bazaar of Storytellers," where traders from Central Asia, South Asia, and Persia shared tales over kahwa.',
      },
      {
        title: 'Takht-i-Bahi & Gandhara',
        detail: 'Ancient hilltop monastic ruins near Mardan preserving remarkable Buddhist Gandhara stone architecture.',
      },
      {
        title: 'Chitral & Kalash Valleys',
        detail: 'High-altitude mountain communities sustaining unique wooden architecture, oral poetry, and seasonal agrarian calendars.',
      },
    ],
    facts: [
      'The classic wooden rabab, deeply tied to Pashto music and poetry, is carved from seasoned mulberry wood.',
      'Traditional hujras serve as shared village guest spaces where neighbors meet for tea, dialogue, and resolving community matters.',
      'Chitrali patti is a tightly handwoven sheep-wool fabric suited for crisp Himalayan winters.',
    ],
    traditions: 'Melmastia (generous hospitality toward guests), communal hujra conversations, and poetry by Rahman Baba and Khushal Khan Khattak.',
    relatedRegionIds: ['gilgit-baltistan', 'balochistan'],
    highlights: {
      languageSummary: 'Pashto, Hindko, Khowar & Saraiki',
      foodSummary: 'Chapli kabab, Kabuli pulao & cardamom kahwa',
      clothingSummary: 'Shalwar kameez, Peshawari chappal & wool pakol',
      festivalSummary: 'Shandur Polo, Attan celebrations & Kalash festivals',
      craftSummary: 'Deodar wood carving, copper samovars & handwoven patti',
      traditionSummary: 'Hujra dialogue and generous kahwa hospitality',
    },
  },
  {
    id: 'balochistan',
    name: 'Balochistan',
    urduName: 'بلوچستان',
    tagline: 'Desert Horizons & Makran Shore',
    capital: 'Quetta',
    landscape: 'Rugged mountains, golden limestone coasts, juniper forests, and ancient orchards',
    coordinatesNote: 'Southwestern Plateau & Coast',
    primaryLanguageId: 'balochi',
    image: balochistanImg,
    imageAlt: 'Sculpted limestone coastal cliffs overlooking the turquoise Arabian Sea in Balochistan with folded mirrorwork embroidery',
    imageCredit: 'Editorial illustration inspired by Hingol coast and Balochi embroidery (generated asset)',
    accentColor: '#a68249',
    overview:
      'Pakistan’s largest province by area, Balochistan spans snow-dusted orchards near Quetta and Ziarat, sculpted coastal cliffs along Makran and Hingol, and deep traditions of oral balladry and intricate needlework.',
    diversityNote:
      'Balochistan brings together Balochi, Brahui, Pashto, Hazaragi, Saraiki, Sindhi, and Urdu-speaking communities, each contributing distinct culinary, musical, and craft lineages.',
    languages: ['Balochi (Makrani, Rakhshani, Sulaimani)', 'Brahui', 'Pashto', 'Hazaragi & Urdu'],
    clothing:
      'Distinguished by finely hand-embroidered doch needlework on women’s dresses (incorporating delicate geometric stitching and small mirrors), flowing pleated trousers, traditional turbans (pag), and embroidered waistcoats.',
    food:
      'Slow-roasted sajji (lightly spiced whole lamb or chicken cooked beside open embers), Balochi dumpukht, hearty landi dishes in colder highlands, fresh Makran coastal seafood, and abundant grapes, apples, and dates.',
    festivals:
      'Balochi Culture Day celebrating traditional attire and music, Sibi Mela (a centuries-old cultural, agricultural, and livestock gathering), and harvest celebrations in date-growing regions like Panjgur and Turbat.',
    artsAndCrafts:
      'Intricate Balochi doch embroidery, woven flat-weave rugs and kilims, silver ornamental jewelry, carved wooden instruments like the soroz and dambura, and palm-leaf basketry along the coast.',
    heritage: [
      {
        title: 'Mehrgarh Archaeological Site',
        detail: 'One of South Asia’s earliest known farming and settlement sites (c. 7000 BCE), revealing early bead-making and pottery.',
      },
      {
        title: 'Ziarat Juniper Forest',
        detail: 'Ancient highland juniper woodlands surrounding the historic timber residency where Quaid-e-Azam spent his final days.',
      },
      {
        title: 'Hingol & Makran Coast',
        detail: 'Wind-carved limestone formations meeting the Arabian Sea along one of South Asia’s most striking coastal corridors.',
      },
    ],
    facts: [
      'Balochistan accounts for roughly 44% of Pakistan’s landmass while hosting both coastal ecosystems and 3,000-meter mountain valleys.',
      'Traditional Balochi embroidery patterns are often named after regional landscapes, flora, and geometric stars passed down orally.',
      'Brahui, widely spoken in central Balochistan, belongs to the Dravidian language family—highlighting Pakistan’s remarkable linguistic depth.',
    ],
    traditions: 'Diwan (community storytelling and poetry gatherings), oral balladry, date harvest sharing, and honoring travelers as amanat (a trust).',
    relatedRegionIds: ['sindh', 'khyber-pakhtunkhwa'],
    highlights: {
      languageSummary: 'Balochi, Brahui, Pashto & Hazaragi',
      foodSummary: 'Sajji, dumpukht, Makran seafood & Turbat dates',
      clothingSummary: 'Doch mirrorwork embroidery, flowing pleats & pag',
      festivalSummary: 'Sibi Mela, Balochi Culture Day & harvest gatherings',
      craftSummary: 'Doch needlework, woven kilims & soroz instruments',
      traditionSummary: 'Diwan gatherings and deep oral poetry traditions',
    },
  },
  {
    id: 'gilgit-baltistan',
    name: 'Gilgit-Baltistan',
    urduName: 'گلگت بلتستان',
    tagline: 'Where Three Great Ranges Meet',
    capital: 'Gilgit',
    landscape: 'Karakoram, Himalaya, and Hindu Kush peaks, terraced orchards, and glacial rivers',
    coordinatesNote: 'Northern High Mountains',
    primaryLanguageId: 'urdu',
    image: gbImg,
    imageAlt: 'Baltit Fort wooden balconies and stone walls in Karimabad, Hunza Valley, Gilgit-Baltistan',
    imageCredit: 'Photo: Bilal Javed Awan — Wikimedia Commons (CC BY-SA 3.0 Unported, Wiki Loves Earth 2015)',
    accentColor: '#1b4332',
    overview:
      'Resting at the meeting point of the Karakoram, Himalaya, and Hindu Kush ranges, Gilgit-Baltistan blends Silk Road heritage, centuries-old timber-and-stone forts, orchard agriculture, and a remarkable variety of mountain languages.',
    diversityNote:
      'Gilgit-Baltistan is extraordinarily diverse: Shina is spoken in Gilgit and Diamer, Balti across Baltistan, Burushaski in Hunza and Nagar, Wakhi in Gojal, and Khowar in Ghizer—each carrying distinct song and oral traditions.',
    languages: ['Shina', 'Balti', 'Burushaski', 'Wakhi', 'Khowar & Urdu'],
    clothing:
      'Traditional woolen caps (often adorned with local flowers or feathers), long embroidered chogas and coats for winter gatherings, handwoven woolen shawls, and richly beaded headgear in Hunza and Baltistan.',
    food:
      'Nourishing high-altitude dishes such as mamtu (steamed stuffed dumplings), chapshuro (savory stuffed flatbread), harissa, buckwheat pancakes (ghiyaling), dried apricots, walnut oils, and salted butter tea.',
    festivals:
      'Navroz (spring renewal), Shandur and regional polo tournaments, Ginani (the barley harvest celebration in Hunza), and Jashn-e-Baharan blossom gatherings across Skardu and Hunza.',
    artsAndCrafts:
      'Hand-carved apricot and walnut wood architectural panels, gemstone cutting (topaz, aquamarine, ruby), handwoven patti wool textiles, willow basketry, and traditional surnai-and-dadang music.',
    heritage: [
      {
        title: 'Baltit & Altit Forts (Hunza)',
        detail: 'Restored timber-cribbed stone forts perched above Karimabad, engineered historically to flex safely during mountain tremors.',
      },
      {
        title: 'Shigar & Khaplu Palaces',
        detail: 'Exquisite examples of Balti wooden latticework and stone masonry blending Himalayan and Central Asian design.',
      },
      {
        title: 'Ancient Rock Carvings',
        detail: 'Thousands of petroglyphs along the Indus corridor recording travelers,ibex motifs, and ancient trade scripts.',
      },
    ],
    facts: [
      'Burushaski, spoken primarily in Hunza, Nagar, and Yasin, is considered a language isolate with no proven genetic link to neighboring families.',
      'Traditional irrigation channels called kuhls carry mineral-rich glacial meltwater across terraced stone walls to nurture apricot orchards.',
      'Freestyle mountain polo—played in Gilgit-Baltistan and Chitral—has been practiced in the region for centuries.',
    ],
    traditions: 'Community-led orchard harvests, collaborative kuhl maintenance, welcoming visitors with apricots and tea, and seasonal mountain festivals.',
    relatedRegionIds: ['khyber-pakhtunkhwa', 'azad-kashmir'],
    highlights: {
      languageSummary: 'Shina, Balti, Burushaski, Wakhi & Urdu',
      foodSummary: 'Mamtu, chapshuro, apricots & salted tea',
      clothingSummary: 'Wool caps, embroidered chogas & beaded headgear',
      festivalSummary: 'Navroz, Ginani harvest & freestyle polo',
      craftSummary: 'Apricot wood carving, wool weaving & gemstones',
      traditionSummary: 'Shared kuhl irrigation and orchard hospitality',
    },
  },
  {
    id: 'azad-kashmir',
    name: 'Azad Jammu & Kashmir',
    urduName: 'آزاد جموں و کشمیر',
    tagline: 'Emerald Valleys & Timeless Craft',
    capital: 'Muzaffarabad',
    landscape: 'Pine-covered ridges, terraced fields, rushing mountain rivers, and misty meadows',
    coordinatesNote: 'Northeastern Foothills',
    primaryLanguageId: 'punjabi',
    image: ajkImg,
    imageAlt: 'Terraced green hills and wooden houses of Neelum Valley with a finely woven Kashmiri shawl draped over a rail',
    imageCredit: 'Editorial illustration inspired by Neelum Valley and Kashmiri textile craft (generated asset)',
    accentColor: '#337356',
    overview:
      'Spanning the rushing rivers of Neelum, Jhelum, and Poonch, Azad Jammu and Kashmir is defined by terraced green valleys, cedar architecture, literary heritage, and globally admired needlework and shawl craftsmanship.',
    diversityNote:
      'Across Muzaffarabad, Mirpur, Rawalakot, Kotli, and Neelum Valley, residents speak Pahari-Pothwari, Hindko, Gujari, Kashmiri, and Urdu—reflecting intertwined mountain and foothill heritages.',
    languages: ['Pahari-Pothwari', 'Kashmiri (Koshur)', 'Gujari', 'Hindko & Urdu'],
    clothing:
      'Traditional loose pheran cloaks during cool seasons, intricately embroidered woolen shawls featuring paisley (badam) and floral motifs, paired with modest everyday shalwar kameez.',
    food:
      'Fragrant pink noon chai (Kashmiri salted pistachio tea), saffron kahwa, gushtaba and yakhni-style festive curries, hearty rajma chawal (red kidney beans with rice), saag, and fresh walnut chutneys.',
    festivals:
      'Seasonal blossom gatherings in Neelum and Leepa valleys, Eid family reunions over noon chai, local poetic mushairas, and traditional artisan fairs celebrating weaving and woodcraft.',
    artsAndCrafts:
      'Sozni and aari embroidered Kashmiri shawls, intricate walnut wood carving, hand-knotted carpets, paper-mache decorative boxes, and hand-stitched wool rugs (namda).',
    heritage: [
      {
        title: 'Red Fort (Muzaffarabad)',
        detail: 'Built along a bend of the Neelum River, standing as a historic riverfront fortification overlooking the valley.',
      },
      {
        title: 'Sharda Peeth Ruins',
        detail: 'Remains of an ancient center of learning nestled high in the Neelum Valley, revered in regional scholarly history.',
      },
      {
        title: 'Leepa & Neelum Timber Homes',
        detail: 'Multi-story wooden houses with carved balconies designed naturally to insulate households through mountain snow.',
      },
    ],
    facts: [
      'Pink noon chai derives its color from slow whisking, green tea leaves, milk, a pinch of baking soda, and crushed almonds or pistachios.',
      'The iconic teardrop motif widely seen on Kashmiri shawls is known locally as badam (almond) or boteh.',
      'Gujari oral folk traditions contribute rich poetry, pastoral wisdom, and mountain songs across northern valleys.',
    ],
    traditions: 'Serving steaming pink noon chai to guests, poetic valley gatherings, cooperative terrace farming, and multi-generational craft mentorship.',
    relatedRegionIds: ['gilgit-baltistan', 'punjab'],
    highlights: {
      languageSummary: 'Pahari-Pothwari, Kashmiri, Gujari & Urdu',
      foodSummary: 'Noon chai, saffron kahwa, rajma chawal & walnut chutney',
      clothingSummary: 'Wool pherans and badam-motif embroidered shawls',
      festivalSummary: 'Spring blossom fairs, Eid & poetic mushairas',
      craftSummary: 'Sozni shawls, walnut wood carving & namda rugs',
      traditionSummary: 'Noon chai hospitality and cooperative valley craft',
    },
  },
]

export function getRegionById(id) {
  return REGIONS.find((region) => region.id === id) || null
}
