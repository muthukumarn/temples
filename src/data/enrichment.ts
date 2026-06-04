/**
 * Extra data for key temples — merged with base data at runtime.
 * Add more entries here as data is gathered.
 */
export const templeEnrichment: Record<string, {
  deity?: string;
  period?: string;
  builtBy?: string;
  architecture?: string;
  festivals?: string;
  openHours?: string;
  coordinates?: { lat: number; lng: number };
}> = {
  mayuranathaswamy: {
    deity: 'Lord Shiva as Mayuranathaswamy, Goddess Parvati as Thirugnanambigai',
    period: '7th century CE and later; major renovations under Chola kings',
    builtBy: 'Originally attributed to early Chola kings; expanded by medieval Chola rulers',
    architecture: 'Dravidian style with a towering multi-tiered gopuram; extensive mandapam with sculpted pillars',
    festivals: 'Brahmotsavam (10 days, Thai month); Arudra Darisanam; Panguni Uthiram',
    openHours: '6:00 AM – 12:30 PM, 4:00 PM – 8:30 PM',
    coordinates: { lat: 11.1037, lng: 79.6542 },
  },
  'vaidheeswaran-koil': {
    deity: 'Lord Shiva as Vaidheeswaran (the Divine Physician); Parvati as Thaiyalnayagi',
    period: 'References in Thevaram hymns (7th–8th century CE); expanded under Chola kings',
    builtBy: 'Ancient origin; major additions by Vijayalaya Chola and later rulers',
    architecture: 'Massive Dravidian complex with a large temple tank (Siddhamirtham); five-tier gopuram',
    festivals: 'Skandha Sashti (6 days); Angaraka Chaturthi (every Mars-day Tuesday)',
    openHours: '5:30 AM – 1:00 PM, 4:00 PM – 9:00 PM',
    coordinates: { lat: 11.2032, lng: 79.5773 },
  },
  'sirkazhi-sattainathar': {
    deity: 'Lord Shiva as Brahmapaureeswarar / Sattainathar; Parvati as Thirunilayanar',
    period: '7th century CE; birthplace of saint Thirugnanasambandar (Appar era)',
    builtBy: 'Ancient; significantly developed during the Chola period',
    architecture: 'Large Dravidian temple; famous for its 3 separate shrines in one complex',
    festivals: 'Birth anniversary of Thirugnanasambandar; Shivaratri',
    openHours: '6:00 AM – 12:00 PM, 4:00 PM – 8:30 PM',
    coordinates: { lat: 11.2285, lng: 79.7457 },
  },
  thirukkadaiyur: {
    deity: 'Lord Shiva as Amritaghateswarar; Parvati as Abhirami',
    period: 'Ancient; mentioned in Thevaram by Thirugnanasambandar',
    builtBy: 'Chola origin; major contributions from Vijayanagara-period rulers',
    architecture: 'Five-tiered gopuram; celebrated Abhirami shrine inside',
    festivals: 'Sashtiabdapoorthi (60th birthday) and Sadabhishekam (80th birthday) rituals; Shivaratri',
    openHours: '6:00 AM – 1:00 PM, 4:00 PM – 9:00 PM',
    coordinates: { lat: 11.1462, lng: 79.7419 },
  },
  thiruvenkadu: {
    deity: 'Lord Shiva as Swetharanyeswarar; Goddess as Brahmavidya Ambika; Budha (Mercury) Navagraha',
    period: '7th–10th century CE; major expansion under medieval Chola kings',
    builtBy: 'Chola dynasty; additions by Pandya kings',
    architecture: 'Classic Chola-Dravidian style; the Budha shrine faces east — unusual among Navagraha temples',
    festivals: 'Budha Puja (every Wednesday); Aadi Perukku',
    openHours: '6:30 AM – 12:00 PM, 4:30 PM – 8:30 PM',
    coordinates: { lat: 11.1986, lng: 79.6398 },
  },
  thirunallar: {
    deity: 'Lord Shiva as Darbaranyeswarar; Parvati as Bhoganandhi; Shani (Saturn) Navagraha',
    period: '8th century CE references in Thevaram hymns; continued expansion through Chola–Nayak periods',
    builtBy: 'Ancient; key renovations by Chola kings and Maratha rulers of Thanjavur',
    architecture: 'Large temple complex with a famous copper-roofed Shani shrine; massive tank',
    festivals: 'Saturdays (massive weekly pilgrimage); Shani Jayanti; Amavasai (new moon)',
    openHours: '5:30 AM – 1:00 PM, 4:00 PM – 9:00 PM',
    coordinates: { lat: 10.9264, lng: 79.8547 },
  },
  kanjanur: {
    deity: 'Lord Shiva as Agneeswarar; Goddess as Angayarkanni; Sukra (Venus) Navagraha',
    period: 'Ancient; Chola-period expansion; unique as the presiding Shiva himself embodies Sukra',
    builtBy: 'Chola dynasty',
    architecture: 'Compact Dravidian temple; Sukra (Venus) shrine faces southeast — unique orientation',
    festivals: 'Sukra Puja (every Friday); Skanda Sashti',
    openHours: '6:00 AM – 12:30 PM, 4:00 PM – 8:30 PM',
    coordinates: { lat: 10.9485, lng: 79.4456 },
  },
  thirunageswaram: {
    deity: 'Lord Shiva as Naganathaswamy; Parvati as Girigujambika; Rahu (North Lunar Node) Navagraha',
    period: '9th century CE; mentioned in Thevaram',
    builtBy: 'Chola kings; additions by Thanjavur Nayak rulers',
    architecture: 'Five-tiered gopuram; the Rahu shrine faces southwest — following astrological tradition',
    festivals: 'Rahu Kaalam puja (daily); Rahu Puja (every Ashtami and Navami)',
    openHours: '6:00 AM – 1:00 PM, 5:00 PM – 9:00 PM',
    coordinates: { lat: 10.9598, lng: 79.3937 },
  },
  alangudi: {
    deity: 'Lord Shiva as Apatsahayeswarar; Parvati as Elavarkuzhali; Guru (Jupiter) Navagraha',
    period: 'Ancient; Chola-era inscriptions confirm existence by 10th century CE',
    builtBy: 'Chola dynasty; expansions by Vijayalaya Chola',
    architecture: 'Classic Dravidian; Jupiter shrine faces north — in keeping with Vedic astronomy',
    festivals: 'Guru Peyarchi (Jupiter transit — major festival every 12 months); Brahaspati Puja (Thursdays)',
    openHours: '6:00 AM – 12:00 PM, 5:00 PM – 8:30 PM',
    coordinates: { lat: 10.8741, lng: 79.3736 },
  },
  'suryanar-koil': {
    deity: 'Surya (Sun God) — all nine Navagrahas enshrined separately in one compound',
    period: 'Ancient; Chola dynasty expanded it substantially in the 10th–11th centuries CE',
    builtBy: 'Attributed to Kulottunga Chola I; expanded by later Chola and Nayak rulers',
    architecture: 'Unique layout: nine separate shrines for all Navagrahas arranged in a single large compound; Surya shrine is the central sanctum',
    festivals: 'Surya Puja (every Sunday); Ratha Saptami; Vaikasi Visakam',
    openHours: '6:30 AM – 12:30 PM, 4:30 PM – 8:00 PM',
    coordinates: { lat: 10.9597, lng: 79.4965 },
  },
  thingalur: {
    deity: 'Lord Shiva as Kailasanathar; Parvati as Periyanayaki; Chandra (Moon) Navagraha',
    period: 'Ancient; Chola-era temple with Thevaram references',
    builtBy: 'Chola kings',
    architecture: 'Classic Dravidian; Chandra (Moon) shrine faces northeast',
    festivals: 'Mondays (Moon-day puja); Karthigai Deepam; full-moon days',
    openHours: '6:00 AM – 12:00 PM, 4:30 PM – 8:30 PM',
    coordinates: { lat: 10.9700, lng: 79.4560 },
  },
  keelaperumpallam: {
    deity: 'Lord Shiva as Naganathar; Kethu (South Lunar Node) Navagraha',
    period: 'Ancient; Chola-era origin',
    builtBy: 'Chola dynasty',
    architecture: 'Modest Dravidian temple; Kethu shrine faces southwest',
    festivals: 'Kethu Puja (every Ashtami); Amavasai',
    openHours: '6:00 AM – 12:00 PM, 4:00 PM – 8:00 PM',
    coordinates: { lat: 11.2090, lng: 79.6180 },
  },
  sarangapani: {
    deity: 'Lord Vishnu as Sarangapani (one who holds the Saranga bow); Goddess Komalavalli',
    period: '9th–12th century CE; the towering 11-tiered gopuram is attributed to Achyuta Deva Raya (16th century)',
    builtBy: 'Chola kings; major additions by Vijayanagara king Achyuta Deva Raya',
    architecture: 'Dravidian; 11-tiered eastern gopuram (one of the tallest in the region at ~45m); the sanctum shows Vishnu in a reclining posture emerging from a chariot',
    festivals: 'Brahmotsavam (10 days, Vaikasi month); Vaikunta Ekadasi; Adi Pooram',
    openHours: '7:00 AM – 1:00 PM, 4:00 PM – 9:00 PM',
    coordinates: { lat: 10.9632, lng: 79.3819 },
  },
  oppiliappan: {
    deity: 'Lord Vishnu as Oppiliappan; Goddess Bhoomidevi (Earth Goddess) as the consort',
    period: 'Ancient; Chola-period expansion; sang by Thirumangai Azhwar',
    builtBy: 'Chola dynasty',
    architecture: 'Four-tiered gopuram; notable for the large granite Garuda statue facing the sanctum',
    festivals: 'Brahmotsavam (Karthigai month); Vaikunta Ekadasi',
    openHours: '7:00 AM – 1:00 PM, 4:00 PM – 9:00 PM',
    coordinates: { lat: 10.9485, lng: 79.4012 },
  },
  thirumanancheri: {
    deity: 'Lord Shiva as Kalyanasundareswarar (the beautiful groom); Parvati as Kokilambika',
    period: 'Ancient; major Chola-period development; sung by Sundarar in Thevaram',
    builtBy: 'Chola dynasty; expanded by Vijayanagara kings',
    architecture: 'Five-tiered gopuram; the wedding hall (kalyana mandapam) is the spiritual centrepiece',
    festivals: 'Kalyanam (divine wedding festival, Panguni month) — one of the most famous temple festivals in TN; Shivaratri',
    openHours: '6:00 AM – 12:30 PM, 4:00 PM – 9:00 PM',
    coordinates: { lat: 11.0487, lng: 79.6230 },
  },
};
