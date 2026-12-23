/**
 * Curated pairwise shared connections between regions for Feature 4 (Cultural Comparison).
 * Every pair highlights authentic shared heritage, geography, craft, poetry, or hospitality—
 * without claiming regions are identical.
 */

export const COMPARISON_ROWS = [
  { key: 'languageSummary', label: 'Languages Spoken' },
  { key: 'foodSummary', label: 'Signature Foods' },
  { key: 'clothingSummary', label: 'Traditional Attire' },
  { key: 'festivalSummary', label: 'Festivals & Gatherings' },
  { key: 'craftSummary', label: 'Arts & Craftsmanship' },
  { key: 'traditionSummary', label: 'Everyday Traditions' },
]

function pairKey(idA, idB) {
  return [idA, idB].sort().join('__')
}

export const PAIR_CONNECTIONS = {
  [pairKey('punjab', 'sindh')]: {
    headline: 'Linked by the Indus River and Centuries of Sufi Verse',
    connections: [
      {
        title: 'The Shared Lifeline of the Indus',
        detail: 'Both regions grew around fertile river plains whose agriculture, trade towns, and folk metaphors flow along the same Indus basin.',
      },
      {
        title: 'Living Sufi Poetry',
        detail: 'Qawwali, kafi, and nightly recitals celebrate shared themes of humility and humanity—from Bulleh Shah and Baba Farid in Punjab to Shah Abdul Latif Bhittai in Sindh.',
      },
      {
        title: 'Glazed Tile & Blue Pottery',
        detail: 'Multan and Uch Sharif in southern Punjab share cobalt-and-turquoise kashi tilework lineages with Hala and Thatta in Sindh.',
      },
    ],
  },
  [pairKey('punjab', 'khyber-pakhtunkhwa')]: {
    headline: 'Ancient Gandhara Roads & Generous Hospitality',
    connections: [
      {
        title: 'Gandhara Heritage Corridor',
        detail: 'Northern Punjab (Taxila) and Khyber Pakhtunkhwa (Takht-i-Bahi and Peshawar) were sister centers of Gandhara learning and trade.',
      },
      {
        title: 'Hindko & Saraiki Linguistic Bridges',
        detail: 'Hindko connects Hazara and Peshawar with northern Punjab, while Saraiki weaves southern KP (D.I. Khan) together with southern Punjab.',
      },
      {
        title: 'Bread, Tea & Courtyard Welcomes',
        detail: 'Whether over clay-tandoor roti with lassi or naan with cardamom kahwa, welcoming a guest promptly with food and warmth anchors both cultures.',
      },
    ],
  },
  [pairKey('punjab', 'balochistan')]: {
    headline: 'Crossroads of Trade, Dates & Intricate Needlework',
    connections: [
      {
        title: 'Eastern Sulaiman & Saraiki Links',
        detail: 'Southern Punjab districts like Dera Ghazi Khan and Rajanpur border eastern Balochistan, sharing poetry, seasonal markets, and family ties.',
      },
      {
        title: 'Embroidered Storytelling Textiles',
        detail: 'Both regions preserve heirloom hand-embroidery traditions—Balochi doch needlework and Punjabi phulkari—that mark weddings and family milestones.',
      },
      {
        title: 'Generous Slow-Cooked Feasting',
        detail: 'Communal meals prepared slowly for gatherings—from Balochi sajji and dumpukht to Punjabi daigs and stews—turn food into celebration.',
      },
    ],
  },
  [pairKey('punjab', 'gilgit-baltistan')]: {
    headline: 'Rivers Born in Glaciers, Flowing to the Plains',
    connections: [
      {
        title: 'One Connected Water System',
        detail: 'Glacial meltwater nurturing terraced apricot orchards in Gilgit-Baltistan feeds the great river network that sustains Punjab’s fields downstream.',
      },
      {
        title: 'Carved Timber Craftsmanship',
        detail: 'Master woodworkers in Chiniot and Lahore share an enduring South Asian–Central Asian appreciation for finely carved timber with artisans in Hunza and Baltistan.',
      },
      {
        title: 'Seasonal Harvest Celebrations',
        detail: 'Both mark the turn of agricultural seasons with communal joy—such as Ginani in Hunza and spring/harvest gatherings across Punjab.',
      },
    ],
  },
  [pairKey('punjab', 'azad-kashmir')]: {
    headline: 'Foothill Kinship, Poetry & Shared River Valleys',
    connections: [
      {
        title: 'Pothwari & Pahari Language Continuum',
        detail: 'Pothwari spoken in northern Punjab merges gracefully into Pahari-Pothwari spoken across Mirpur, Kotli, and Muzaffarabad.',
      },
      {
        title: 'Shared Jhelum River Heritage',
        detail: 'The Jhelum links green Kashmiri valleys directly with Punjab’s historic towns and agricultural plains.',
      },
      {
        title: 'Artisanal Shawls & Family Gatherings',
        detail: 'Both treasures of textile craft—Kashmiri badam shawls and Punjabi phulkari—are gifted warmly at weddings and milestone celebrations.',
      },
    ],
  },
  [pairKey('sindh', 'balochistan')]: {
    headline: 'Arabian Sea Neighbors & Interwoven Communities',
    connections: [
      {
        title: 'A Shared Coastline',
        detail: 'Karachi and the Makran coast share maritime traditions, coastal cuisines, and centuries of Arabian Sea trade routes.',
      },
      {
        title: 'Centuries of Cultural Coexistence',
        detail: 'Balochi-speaking and Brahui-speaking communities have deep historical roots across interior Sindh and Karachi, enriching music, literature, and daily life.',
      },
      {
        title: 'Mirrorwork & Geometric Textile Art',
        detail: 'From Sindhi Ajrak and gaj embroidery to Balochi doch mirrorwork, both celebrate bold symmetry, patience, and hand-worked color.',
      },
    ],
  },
  [pairKey('sindh', 'khyber-pakhtunkhwa')]: {
    headline: 'Storytelling Courtyards & Living Bazaars',
    connections: [
      {
        title: 'Community Hospitality Spaces',
        detail: 'The Sindhi otaq and the Pashtun hujra serve remarkably parallel social roles—dedicated spaces where guests are welcomed with tea, respect, and conversation.',
      },
      {
        title: 'Historic Trading Cities',
        detail: 'Karachi’s bustling coastal ports and Peshawar’s historic Qissa Khwani Bazaar have long welcomed travelers, poets, and merchants from across Pakistan.',
      },
      {
        title: 'Revered Poetic Heritage',
        detail: 'Just as Shah Abdul Latif Bhittai shaped Sindhi conscience through verse, Rahman Baba and Khushal Khan Khattak anchor Pashto literary memory.',
      },
    ],
  },
  [pairKey('sindh', 'gilgit-baltistan')]: {
    headline: 'From High Indus Petroglyphs to the Arabian Sea Delta',
    connections: [
      {
        title: 'Two Ends of the Mighty Indus',
        detail: 'The Indus passes ancient rock carvings in Gilgit-Baltistan before reaching Mohenjo-daro’s lands and emptying into the sea in Sindh—binding north and south in one story.',
      },
      {
        title: 'Warm Textile Gifts of Respect',
        detail: 'Offering a woven Ajrak shawl in Sindh and a handmade wool cap or shawl in Gilgit-Baltistan both express deep honor for an arriving guest.',
      },
      {
        title: 'Extraordinary Linguistic Pluralism',
        detail: 'Both regions nurture multilingual communities where distinct languages—Sindhi, Urdu, Gujarati, Balochi; Shina, Balti, Burushaski, Wakhi—coexist side by side.',
      },
    ],
  },
  [pairKey('sindh', 'azad-kashmir')]: {
    headline: 'Artistic Geometry & Hospitable Tea Traditions',
    connections: [
      {
        title: 'Handcrafted Textiles as Living Identity',
        detail: 'Syndhi block-printed Ajrak and rilli quilts parallel Kashmiri sozni shawls—each telling stories through patience, symmetry, and inherited family skill.',
      },
      {
        title: 'Tea as a Gesture of Welcome',
        detail: 'Offering steaming milk chai in Sindh or pink pistachio noon chai in Kashmir signals warmth and belonging from the moment a guest enters.',
      },
      {
        title: 'Revered Centres of Scholarship',
        detail: 'Both honor historic seats of learning and heritage—from ancient Mohenjo-daro and Makli to Neelum Valley’s Sharda Peeth.',
      },
    ],
  },
  [pairKey('khyber-pakhtunkhwa', 'balochistan')]: {
    headline: 'Shared Mountain Passes, Pashto & Oral Poetry',
    connections: [
      {
        title: 'Shared Pashto-Speaking Communities',
        detail: 'Northern Balochistan (including Quetta, Ziarat, and Pishin) shares language, poetry, Attan dance, and family bonds closely with Khyber Pakhtunkhwa.',
      },
      {
        title: 'Tea & Fireside Gathering Traditions',
        detail: 'Cardamom kahwa and unhurried conversation in the hujra or diwan reflect a deep shared ethic of hospitality toward travelers.',
      },
      {
        title: 'Handwoven Wool & Rugged Highlands',
        detail: 'Both regions craft durable wool rugs, kilims, and protective shawls shaped by crisp mountain winters and pastoral life.',
      },
    ],
  },
  [pairKey('khyber-pakhtunkhwa', 'gilgit-baltistan')]: {
    headline: 'Hindu Kush Neighbors, Polo & Woodwork',
    connections: [
      {
        title: 'The Iconic Shandur Polo Heritage',
        detail: 'Chitral (KP) and Gilgit-Baltistan meet annually at Shandur Pass to celebrate freestyle mountain polo—one of Pakistan’s most enduring shared sporting traditions.',
      },
      {
        title: 'Shared Languages & Wool Caps',
        detail: 'Khowar connects Chitral directly with Ghizer, and the warm wool pakol cap is worn across both mountain corridors.',
      },
      {
        title: 'Intricate Cedar & Apricot Wood Carving',
        detail: 'Carved timber balconies and geometric latticework in Swat, Chitral, Hunza, and Baltistan respond thoughtfully to snow, earthquakes, and local forests.',
      },
    ],
  },
  [pairKey('khyber-pakhtunkhwa', 'azad-kashmir')]: {
    headline: 'Cedar Valleys, Hindko & Warm Hospitality',
    connections: [
      {
        title: 'Hindko & Northern Valley Ties',
        detail: 'Abbottabad, Mansehra, and Muzaffarabad share close mountain geography, Hindko-speaking communities, and interlaced culinary customs.',
      },
      {
        title: 'Green Tea & Mountain Comfort',
        detail: 'Fragrant kahwa—infused with cardamom in KP and saffron or spices in Kashmir—anchors winter evenings and hospitable welcomes.',
      },
      {
        title: 'Timber Architecture in Pine Forests',
        detail: 'Traditional wooden-balcony homes in Swat, Kaghan, and Neelum reflect generations of adapting architecture to lush Himalayan slopes.',
      },
    ],
  },
  [pairKey('balochistan', 'gilgit-baltistan')]: {
    headline: 'Orchard Valleys, Ancient Routes & Distinct Languages',
    connections: [
      {
        title: 'Celebrated Fruit & Orchard Heritage',
        detail: 'Balochistan’s apples, grapes, and dates mirror Gilgit-Baltistan’s celebrated apricots, cherries, and walnuts—shaped by careful highland irrigation.',
      },
      {
        title: 'Rare Linguistic Treasures',
        detail: 'Both are home to languages outside Pakistan’s Indo-Aryan majority—Brahui (Dravidian) in Balochistan and Burushaski (a language isolate) in Hunza and Nagar.',
      },
      {
        title: 'Community Care & Resource Sharing',
        detail: 'Traditional karez underground channels in Balochistan and glacial kuhls in Gilgit-Baltistan both rely on cooperative village stewardship of water.',
      },
    ],
  },
  [pairKey('balochistan', 'azad-kashmir')]: {
    headline: 'Master Needlework & Living Oral Poetry',
    connections: [
      {
        title: 'Heirloom Hand Embroidery',
        detail: 'Balochi doch mirrorwork and Kashmiri sozni needlework stand among South Asia’s most patient, recognizable hand-stitched textile arts.',
      },
      {
        title: 'Respect for Elders & Guests',
        detail: 'From Balochistan’s tradition of honoring travelers as a trust (amanat) to Kashmir’s warm hearthside hospitality, kindness to guests defines community life.',
      },
      {
        title: 'Poetic Storytelling & Regional Identity',
        detail: 'Oral ballads, couplets, and seasonal gatherings pass values and local geography from elders to younger generations in both regions.',
      },
    ],
  },
  [pairKey('gilgit-baltistan', 'azad-kashmir')]: {
    headline: 'Himalayan Neighbors of Timber, Shawls & Tea',
    connections: [
      {
        title: 'Salted Tea & Mountain Warmth',
        detail: 'Kashmiri pink noon chai and Baltistan’s traditional salted butter tea both offer cozy, savory warmth suited to crisp high-altitude mornings.',
      },
      {
        title: 'Master Walnut & Apricot Woodwork',
        detail: 'Both mountain regions preserve finely carved wooden balconies, pillars, and household crafts built from regional fruit and forest timber.',
      },
      {
        title: 'Spring Blossom Renewal',
        detail: 'After long winters, families in Neelum, Leepa, Skardu, and Hunza gather outdoors to welcome blossoming fruit trees and new harvest seasons.',
      },
    ],
  },
}

export function getSharedConnections(idA, idB) {
  return (
    PAIR_CONNECTIONS[pairKey(idA, idB)] || {
      headline: 'Shared Pakistani Hospitality & Heritage',
      connections: [
        {
          title: 'Generous Hospitality',
          detail: 'Across every province and valley of Pakistan, welcoming guests with tea and warmth is a deeply shared cultural value.',
        },
        {
          title: 'Urdu as a Connecting Bridge',
          detail: 'While regional mother tongues flourish locally, Urdu helps people from different regions converse, read poetry, and share stories.',
        },
        {
          title: 'Living Textile & Craft Lineages',
          detail: 'Generational craftspeople keep regional identities visible through weaving, carving, pottery, and hand embroidery.',
        },
      ],
    }
  )
}
