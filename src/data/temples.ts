import type { Temple, TourPackage } from '../types';

export const temples: Temple[] = [
  // Shivalayams (15)
  {
    id: 'mayuranathaswamy',
    name: 'Mayuranathaswamy Temple',
    location: 'Mayiladuthurai',
    description: 'The primary temple of Mayiladuthurai town.',
    significance: 'Goddess Parvati worshipped Shiva here in the form of a peahen (Mayil).',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Gopuram_of_Mayuranathaswami_Temple.jpg'
  },
  {
    id: 'vallalar-koil',
    name: 'Vallalar Koil (Thiruindalur)',
    location: 'Mayiladuthurai',
    description: 'Located on the banks of the Cauvery.',
    significance: 'Famous for its Medha Dakshinamurthy shrine, highly revered for wisdom and education.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Mayuranathar_Temple%2C_Mayiladuthurai.jpg'
  },
  {
    id: 'moovalur',
    name: 'Moovalur Margasahayar Temple',
    location: 'Moovalur',
    description: 'One of the Pancha Dakshinamurthy temples.',
    significance: 'Known for its unique architectural beauty.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Mayuranathar_temple1.jpg'
  },
  {
    id: 'thirumanancheri',
    name: 'Thirumanancheri Kalyanasundareswarar Temple',
    location: 'Thirumanancheri',
    description: 'The most famous temple for marriage-related prayers.',
    significance: 'Where Lord Shiva married Goddess Parvati.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Thirumananjeri_temple_rajagopuram.jpg'
  },
  {
    id: 'thiruvelvikudi',
    name: 'Thiruvelvikudi Manavaleswarar Temple',
    location: 'Thiruvelvikudi',
    description: 'Close to Thirumanancheri.',
    significance: 'Where the Vedic rituals (Velvi) for the divine marriage were performed.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Mayuranathar_Temple_Nandi.jpg'
  },
  {
    id: 'vaidheeswaran-koil',
    name: 'Vaidheeswaran Koil',
    location: 'Vaidheeswaran Koil',
    description: 'Lord Shiva as the Divine Healer.',
    significance: 'Angaraka (Mars) Sthalam. Famous for healing various diseases.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Vaitheeswaran_Koil.JPG'
  },
  {
    id: 'sirkazhi-sattainathar',
    name: 'Sirkazhi Sattainathar Temple',
    location: 'Sirkazhi',
    description: 'A massive temple complex where Shiva is worshipped in three forms.',
    significance: 'Birthplace of the saint Thirugnanasambandar.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Sirkazhi_Sattanathar_Temple.jpg'
  },
  {
    id: 'thirukkadaiyur',
    name: 'Thirukkadaiyur Amritaghateswarar Temple',
    location: 'Thirukkadaiyur',
    description: 'One of the most important temples for longevity.',
    significance: 'People celebrate 60th and 80th birthdays here.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Thirukkadaiyur_Temple_Gopuram.jpg'
  },
  {
    id: 'thiruvenkadu',
    name: 'Thiruvenkadu Swetharanyeswarar Temple',
    location: 'Thiruvenkadu',
    description: 'Known as the "Kashi of the South".',
    significance: 'Budha (Mercury) Sthalam. Features unique Agora Murthy form.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Thiruvenkadu_Temple.jpg'
  },
  {
    id: 'thirunallar',
    name: 'Thirunallar Darbaranyeswarar Temple',
    location: 'Thirunallar',
    description: 'Famous for the Shani (Saturn) shrine.',
    significance: 'Believed that King Nala was relieved of his troubles here.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Thirunallar_Saniswaran_Temple.jpg'
  },
  {
    id: 'kanjanur',
    name: 'Kanjanur Agneeswarar Temple',
    location: 'Kanjanur',
    description: 'Sukra (Venus) Sthalam.',
    significance: 'Lord Shiva himself represents the planet Sukra here.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Agneeswarar_Temple_Kanjanur.jpg'
  },
  {
    id: 'thirunageswaram',
    name: 'Thirunageswaram Naganathaswamy Temple',
    location: 'Thirunageswaram',
    description: 'Rahu Sthalam.',
    significance: 'Famous for milk abhishekam where milk turns blue.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Thirunageswaram_Temple.jpg'
  },
  {
    id: 'alangudi',
    name: 'Alangudi Apatsahayeswarar Temple',
    location: 'Alangudi',
    description: 'Guru (Jupiter) Sthalam.',
    significance: 'Lord Shiva is worshipped as the "Saviour from Dangers".',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Alangudi_Guru_Temple.jpg'
  },
  {
    id: 'thiruvavaduthurai',
    name: 'Thiruvavaduthurai Gomuktheeswarar Temple',
    location: 'Thiruvavaduthurai',
    description: 'Ancient and large temple.',
    significance: 'Has one of the biggest Nandi statues in India.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Thiruvaduthurai_Temple.jpg'
  },
  {
    id: 'thirukorukkai',
    name: 'Thiru Korukkai Veeratteswarar Temple',
    location: 'Thiru Korukkai',
    description: 'One of the eight Veeratta temples.',
    significance: 'Where Lord Shiva burnt Manmatha to ashes.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Mayuranathar_Temple_Pillar.jpg'
  },

  // Navagrahas
  {
    id: 'suryanar-koil',
    name: 'Suryanar Koil',
    location: 'Suryanar Koil',
    description: 'Dedicated to the Sun God.',
    significance: 'The primary Navagraha temple for Surya.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Suryanar_Koil.jpg'
  },
  {
    id: 'thingalur',
    name: 'Thingalur Kailasanathar Temple',
    location: 'Thingalur',
    description: 'Moon (Chandra) Sthalam.',
    significance: 'Famous for prayers for children and health.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Thingalur_Temple.jpg'
  },
  {
    id: 'keelaperumpallam',
    name: 'Keelaperumpallam Naganathar Temple',
    location: 'Keelaperumpallam',
    description: 'Kethu Sthalam.',
    significance: 'One of the important Navagraha temples.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Keelaperumpallam_Temple.jpg'
  },

  // Divya Desams - Kumbakonam Cluster
  { id: 'sarangapani', name: 'Sarangapani Temple', location: 'Kumbakonam', description: 'Third in importance after Srirangam and Tirupati.', significance: 'Largest Vishnu temple in Kumbakonam.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Kumbakonam-Sarangapani_Temple-WUS03048.jpg' },
  { id: 'oppiliappan', name: 'Oppiliappan Temple', location: 'Kumbakonam', description: 'Srinivasa of the South.', significance: 'Salt-less offerings (Uppilla-appan).', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/Oppiliappan_Temple.jpg' },
  { id: 'nachiyar-koil', name: 'Nachiyar Koil', location: 'Kumbakonam', description: 'Famous for the Stone Garuda.', significance: 'Garuda increases in weight during procession.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Nachiyar_Koil_Entrance.jpg' },
  { id: 'thirucherai', name: 'Thirucherai Saranatha Perumal', location: 'Thirucherai', description: 'Unique posture with five consorts.', significance: 'The only Divya Desam with five consorts.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Thirucherai_Temple.jpg' },
  { id: 'nathan-koil', name: 'Nathan Koil', location: 'Kumbakonam', description: 'Associated with Nandi.', significance: 'Nandi performed penance here.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Kumbakonam-Sarangapani_Temple-WUS03050.jpg' },
  { id: 'thiruvelliyankudi', name: 'Thiruvelliyankudi', location: 'Thiruvelliyankudi', description: 'Dedicated to Lord Rama.', significance: 'Rama seen with bow and conch/discus.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Kumbakonam-Sarangapani_Temple-WUS03049.jpg' },
  { id: 'thiru-aadhanoor', name: 'Thiru Aadhanoor', location: 'Kumbakonam', description: 'Unique reclining posture.', significance: 'Vishnu with a measuring jar pillow.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Adhanoor_Temple.jpg' },
  { id: 'thiruppullam-boothangudi', name: 'Thiruppullam Boothangudi', location: 'Kumbakonam', description: 'Rama performed rites for Jatayu.', significance: 'Associated with the legend of Jatayu.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Pullaboothangudi_Temple.jpg' },
  { id: 'kabisthalam', name: 'Kabisthalam', location: 'Kabisthalam', description: 'Gajendra Moksham site.', significance: 'Vishnu saved the elephant king.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Kabisthalam_Temple.jpg' },
  { id: 'thirukkoodaloor', name: 'Thirukkoodaloor', location: 'Thirukkoodaloor', description: 'Sangama Kshetram.', significance: 'Kaveri and Kollidam rivers meet here.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Koodaloor_Temple.jpg' },
  { id: 'thirukkandiyur', name: 'Thirukkandiyur', location: 'Thirukkandiyur', description: 'Relief from Shiva\'s curse.', significance: 'Shiva was relieved of a curse here.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Kandiyur_Temple.jpg' },
  { id: 'thirukkannamangai', name: 'Thirukkannamangai', location: 'Thirukkannamangai', description: 'Massive temple tank.', significance: 'Known for its giant tank and Saptha Rishi legend.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Kannamangai_Temple.jpg' },

  // Divya Desams - Mayavaram/Sirkazhi Belt
  { id: 'parimala-ranganatha', name: 'Parimala Ranganatha', location: 'Mayiladuthurai', description: 'Pancha Ranga Kshetram.', significance: 'Located in Indhalur part of Mayavaram.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Mayuranathar_Temple%2C_Mayiladuthurai.jpg' },
  { id: 'therazhundur', name: 'Therazhundur', location: 'Mayiladuthurai', description: 'Birthplace of poet Kambar.', significance: 'Sri Amaruviappan Temple.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Therazhundur_Temple.jpg' },
  { id: 'sirupuliyur', name: 'Sirupuliyur', location: 'Mayiladuthurai', description: 'Arulmaakadal Perumal.', significance: 'Near Kollumangudi.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/Sirupuliyur_Temple.jpg' },
  { id: 'thalaicchanga-naanmathiyam', name: 'Thalaicchanga Naanmathiyam', location: 'Mayiladuthurai', description: 'Naan Madhiya Perumal.', significance: 'Unique moon-related significance.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Thalaicchanga_Temple.jpg' },
  { id: 'thiruvellakkulam', name: 'Annan Koil', location: 'Sirkazhi', description: 'Known as Then Tirupathi.', significance: 'Very sacred temple near Sirkazhi.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Annan_Koil_Sirkazhi.jpg' },
  { id: 'thirumananimada-koil', name: 'Thirumanimada Koil', location: 'Sirkazhi', description: 'Narayana Perumal.', significance: 'Part of 11 Thirunangur Divya Desams.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Thirunangur_Temple.jpg' },
  
  // More Divya Desams (Completing the 36)
  { id: 'thirukkannapuram', name: 'Thirukkannapuram', location: 'Nagapattinam', description: 'Sowriraja Perumal.', significance: 'One of the Pancha Krishna Kshetrams.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Thirukkannapuram_Temple.jpg' },
  { id: 'thirukkannangudi', name: 'Thirukkannangudi', location: 'Nagapattinam', description: 'Loganatha Perumal.', significance: 'One of the Pancha Krishna Kshetrams.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Thirukkannangudi_Temple.jpg' },
  { id: 'nagapattinam-perumal', name: 'Soundararaja Perumal', location: 'Nagapattinam', description: 'Thiru Naagai.', significance: 'Ancient coastal Divya Desam.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Nagapattinam_Perumal_Temple.jpg' },
  { id: 'sirkazhi-perumal', name: 'Trivikrama Perumal', location: 'Sirkazhi', description: 'Kazhicheerama Vinnagaram.', significance: 'Lord as Vamana/Trivikrama.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/Sirkazhi_Trivikrama.jpg' },
  { id: 'thiruvaali', name: 'Thiruvaali', location: 'Sirkazhi', description: 'Associated with Thirumangai Azhwar.', significance: 'Part of Thiruvaali-Thirunagari pair.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Thiruvaali_Temple.jpg' },
  { id: 'thirunagari', name: 'Thirunagari', location: 'Sirkazhi', description: 'Associated with Thirumangai Azhwar.', significance: 'Part of Thiruvaali-Thirunagari pair.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Thirunagari_Temple.jpg' },
  { id: 'vaikunda-vinnagaram', name: 'Vaikunda Nathan', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Divine Vaikunda experience.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Vaikunda_Vinnagaram.jpg' },
  { id: 'arimeya-vinnagaram', name: 'Kudamaadu Koothan', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Krishna as the dancer.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/74/Arimeya_Vinnagaram.jpg' },
  { id: 'thevanarthogai', name: 'Madhava Perumal', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Where Devas gathered.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Thevanarthogai_Temple.jpg' },
  { id: 'vanpurushothamam', name: 'Purushothama Perumal', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Lord as the Supreme Person.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Vanpurushothamam_Temple.jpg' },
  { id: 'semponsey-kovil', name: 'Perarulalan', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Golden temple of Nangur.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Semponsey_Kovil.jpg' },
  { id: 'thiruttetriambalam', name: 'Senganmal Ranganatha', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Reclining posture.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Thiruttetriambalam.jpg' },
  { id: 'thirumanikkoodam', name: 'Varadaraja Perumal', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Giver of boons.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Thirumanikkoodam.jpg' },
  { id: 'thirukavalampadi', name: 'Gopala Krishna', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Krishna as the protector.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Thirukavalampadi.jpg' },
  { id: 'thiruparthanpalli', name: 'Thamaraiyal Kelvan', location: 'Sirkazhi', description: 'Thirunangur cluster.', significance: 'Associated with Arjuna.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Thiruparthanpalli.jpg' },
  { id: 'thanjai-mamani', name: 'Thanjai Mamani Koil', location: 'Thanjavur', description: '3 temples in one Divya Desam.', significance: 'Neelamega, Manikunram, Thanjai Yaali.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Thanjavur_Mamani_Koil.jpg' },
  { id: 'thillai-chitrakoodam', name: 'Govindaraja Perumal', location: 'Chidambaram', description: 'Inside Natarajar Temple.', significance: 'Vishnu and Shiva in one complex.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Chidambaram_Govindaraja.jpg' },
  { id: 'srimushnam', name: 'Bhuvaraha Swamy', location: 'Srimushnam', description: 'Abhimana Sthalam.', significance: 'Highly recommended to complete the tour.', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Srimushnam_Temple.jpg' }
];

export const tours: TourPackage[] = [
  {
    id: 'dd-36',
    title: '36 Divya Desams Tour',
    duration: '7 Days',
    description: 'A comprehensive 7-day pilgrimage covering 36 sacred Divya Desams in the Chola Nadu region.',
    templeIds: [
      'sarangapani', 'oppiliappan', 'nachiyar-koil', 'thirucherai', 'nathan-koil', 'thiruvelliyankudi',
      'thiru-aadhanoor', 'thiruppullam-boothangudi', 'kabisthalam', 'thirukkoodaloor', 'thirukkandiyur',
      'thirukkannamangai', 'parimala-ranganatha', 'therazhundur', 'sirupuliyur', 'thalaicchanga-naanmathiyam',
      'thiruvellakkulam', 'thirumananimada-koil', 'thirukkannapuram', 'thirukkannangudi', 'nagapattinam-perumal',
      'sirkazhi-perumal', 'thiruvaali', 'thirunagari', 'vaikunda-vinnagaram', 'arimeya-vinnagaram',
      'thevanarthogai', 'vanpurushothamam', 'semponsey-kovil', 'thiruttetriambalam', 'thirumanikkoodam',
      'thirukavalampadi', 'thiruparthanpalli', 'thanjai-mamani', 'thillai-chitrakoodam', 'srimushnam'
    ],
    category: 'divya-desam'
  },
  {
    id: 'dd-24',
    title: '24 Divya Desams Tour',
    duration: '6 Days',
    description: 'A 6-day spiritual journey through 24 key Divya Desams near Kumbakonam and Mayiladuthurai.',
    templeIds: [
      'sarangapani', 'oppiliappan', 'nachiyar-koil', 'thirucherai', 'nathan-koil', 'thiruvelliyankudi',
      'thiru-aadhanoor', 'thiruppullam-boothangudi', 'kabisthalam', 'thirukkoodaloor', 'thirukkandiyur',
      'thirukkannamangai', 'parimala-ranganatha', 'therazhundur', 'sirupuliyur', 'thalaicchanga-naanmathiyam',
      'thiruvellakkulam', 'thirumananimada-koil', 'thirukkannapuram', 'thirukkannangudi', 'nagapattinam-perumal',
      'sirkazhi-perumal', 'thiruvaali', 'thirunagari'
    ],
    category: 'divya-desam'
  },
  {
    id: 'dd-12',
    title: '12 Divya Desams Tour',
    duration: '3 Days',
    description: 'Quick 3-day tour covering the primary 12 Divya Desams in the Kumbakonam cluster.',
    templeIds: [
      'sarangapani', 'oppiliappan', 'nachiyar-koil', 'thirucherai', 'nathan-koil', 'thiruvelliyankudi',
      'thiru-aadhanoor', 'thiruppullam-boothangudi', 'kabisthalam', 'thirukkoodaloor', 'thirukkandiyur',
      'thirukkannamangai'
    ],
    category: 'divya-desam'
  },
  {
    id: 'navagraha-tour',
    title: 'Navagraha Pilgrimage',
    duration: '3 Days',
    description: 'Visit all 9 planetary temples (Navagrahas) in a structured 3-day tour.',
    templeIds: ['suryanar-koil', 'thingalur', 'vaidheeswaran-koil', 'thiruvenkadu', 'alangudi', 'kanjanur', 'thirunageswaram', 'thirunallar', 'keelaperumpallam'],
    category: 'navagraha'
  },
  {
    id: 'shivalayam-tour',
    title: '15 Important Shivalayams',
    duration: '3 Days',
    description: 'A dedicated 3-day tour of 15 most significant Shiva temples near Mayiladuthurai.',
    templeIds: [
      'mayuranathaswamy', 'vallalar-koil', 'moovalur', 'thirumanancheri', 'thiruvelvikudi',
      'vaidheeswaran-koil', 'sirkazhi-sattainathar', 'thirukkadaiyur', 'thiruvenkadu', 'thirunallar',
      'kanjanur', 'thirunageswaram', 'alangudi', 'thiruvavaduthurai', 'thirukorukkai'
    ],
    category: 'shivalayam'
  }
];
