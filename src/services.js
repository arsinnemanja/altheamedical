// =====================================================================
//  USLUGE I CENOVNIK
//  Ovde se menjaju sve usluge i cene na stranici "Medicinske usluge".
//
//  price: 999    -> prikazuje "999 RSD"
//  price: 4500   -> prikazuje "4.500 RSD"
//  price: null   -> prikazuje "Na upit"
//
//  SHOW_PRICES = false -> SVE usluge prikazuju "Na upit", bez obzira na price.
//
//  Posle svake izmene ovog fajla povecaj broj ?v= kod services.js u
//  src/main.js (prvi red) i kod main.js u svim .html fajlovima.
// =====================================================================

export const SHOW_PRICES = true;
export const CURRENCY = 'RSD';

export const serviceGroups = [
  {
    id: 'pregledi',
    sr: 'Pregledi',
    en: 'Consultations',
    items: [
      { sr: 'Prvi reumatološki pregled', en: 'Initial rheumatology consultation',
        descSr: 'Razgovor, pregled zglobova, uvid u ranije nalaze i plan dalje dijagnostike i lečenja.',
        descEn: 'Medical history, joint examination, review of previous results and a plan for diagnostics and treatment.',
        price: 999 },
      { sr: 'Kontrolni pregled', en: 'Follow-up consultation',
        descSr: 'Praćenje toka bolesti i efekta terapije, korekcija terapije po potrebi.',
        descEn: 'Monitoring of the condition and treatment response, with therapy adjustments if needed.',
        price: 999 },
      { sr: 'Konsultacija – drugo mišljenje', en: 'Second opinion',
        descSr: 'Procena postavljene dijagnoze ili predložene terapije.',
        descEn: 'Review of an existing diagnosis or proposed treatment.',
        price: 999 },
      { sr: 'Tumačenje nalaza', en: 'Review of test results',
        descSr: 'Tumačenje laboratorijskih nalaza i snimaka uz preporuke za dalje korake.',
        descEn: 'Interpretation of laboratory results and imaging with recommendations for next steps.',
        price: 999 },
    ],
  },
  {
    id: 'dijagnostika',
    sr: 'Dijagnostika',
    en: 'Diagnostics',
    items: [
      { sr: 'Ultrazvuk zglobova i mekih tkiva', en: 'Joint and soft tissue ultrasound',
        descSr: 'Procena upale, izliva i promena na tetivama i burzama.',
        descEn: 'Assessment of inflammation, effusion and changes in tendons and bursae.',
        price: 999 },
      { sr: 'Reumatološke laboratorijske analize', en: 'Rheumatology laboratory tests',
        descSr: 'SE, CRP, RF, anti-CCP, ANA, mokraćna kiselina i druge analize, u saradnji sa laboratorijom.',
        descEn: 'ESR, CRP, RF, anti-CCP, ANA, uric acid and other tests, in partnership with a laboratory.',
        price: 999 },
      { sr: 'Kapilaroskopija', en: 'Nailfold capillaroscopy',
        descSr: 'Pregled sitnih krvnih sudova kod Rejnoovog fenomena i sistemskih bolesti.',
        descEn: 'Examination of small blood vessels in Raynaud’s phenomenon and systemic diseases.',
        price: 999 },
      { sr: 'Procena rizika od osteoporoze', en: 'Osteoporosis risk assessment',
        descSr: 'Procena rizika, upućivanje na denzitometriju i tumačenje nalaza.',
        descEn: 'Risk assessment, referral for bone density scan and interpretation of results.',
        price: 999 },
    ],
  },
  {
    id: 'intervencije',
    sr: 'Intervencije',
    en: 'Procedures',
    items: [
      { sr: 'Intraartikularna injekcija', en: 'Intra-articular injection',
        descSr: 'Aplikacija leka direktno u zglob.',
        descEn: 'Medication delivered directly into the joint.',
        price: 999 },
      { sr: 'Aplikacija hijaluronske kiseline', en: 'Hyaluronic acid injection',
        descSr: 'Kod artroze kolena i kuka.',
        descEn: 'For knee and hip osteoarthritis.',
        price: 999 },
      { sr: 'PRP terapija', en: 'PRP therapy',
        descSr: 'Terapija plazmom bogatom trombocitima.',
        descEn: 'Platelet-rich plasma therapy.',
        price: 999 },
      { sr: 'Punkcija zgloba', en: 'Joint aspiration',
        descSr: 'Uklanjanje izliva iz zgloba, dijagnostički i terapijski.',
        descEn: 'Removal of joint fluid for diagnosis and relief.',
        price: 999 },
      { sr: 'Infiltracija mekih tkiva', en: 'Soft tissue injection',
        descSr: 'Tetive, burze i pripoji tetiva.',
        descEn: 'Tendons, bursae and tendon insertions.',
        price: 999 },
      { sr: 'Intervencija vođena ultrazvukom', en: 'Ultrasound-guided procedure',
        descSr: 'Preciznija i sigurnija aplikacija uz ultrazvučno navođenje.',
        descEn: 'More precise and safer injection under ultrasound guidance.',
        price: 999 },
    ],
  },
  {
    id: 'dodatno',
    sr: 'Dodatne usluge',
    en: 'Additional services',
    items: [
      { sr: 'Paket: prvi pregled + ultrazvuk + tumačenje nalaza', en: 'Package: initial consultation + ultrasound + results review',
        descSr: 'Kompletna procena u jednoj poseti.',
        descEn: 'A complete assessment in a single visit.',
        price: 999 },
      { sr: 'Online konsultacija', en: 'Online consultation',
        descSr: 'Razgovor i tumačenje nalaza na daljinu.',
        descEn: 'Remote consultation and review of results.',
        price: 999 },
      { sr: 'Praćenje bezbednosti terapije', en: 'Treatment safety monitoring',
        descSr: 'Kontrole uz metotreksat, biološku i drugu dugotrajnu terapiju.',
        descEn: 'Check-ups for methotrexate, biologic and other long-term therapy.',
        price: 999 },
      { sr: 'Izveštaj i lekarsko mišljenje', en: 'Medical report and opinion',
        descSr: 'Za posao, osiguranje, banjsko lečenje i slično.',
        descEn: 'For employment, insurance, spa treatment and similar purposes.',
        price: 999 },
    ],
  },
];

// Bolesti koje se leče (prikazuju se bez cene)
export const conditions = [
  { sr: 'Reumatoidni artritis', en: 'Rheumatoid arthritis' },
  { sr: 'Psorijazni artritis', en: 'Psoriatic arthritis' },
  { sr: 'Ankilozirajući spondilitis', en: 'Ankylosing spondylitis' },
  { sr: 'Giht', en: 'Gout' },
  { sr: 'Artroza (osteoartritis)', en: 'Osteoarthritis' },
  { sr: 'Osteoporoza', en: 'Osteoporosis' },
  { sr: 'Sistemski lupus', en: 'Systemic lupus' },
  { sr: 'Šegrenov sindrom', en: 'Sjögren’s syndrome' },
  { sr: 'Sklerodermija', en: 'Scleroderma' },
  { sr: 'Vaskulitisi', en: 'Vasculitis' },
  { sr: 'Polimijalgija reumatika', en: 'Polymyalgia rheumatica' },
  { sr: 'Fibromijalgija', en: 'Fibromyalgia' },
];

export const formatPrice = (price, lang) => {
  if (!SHOW_PRICES || price === null || price === undefined || price === '') {
    return lang === 'en' ? 'On request' : 'Na upit';
  }
  return `${Number(price).toLocaleString('sr-RS')} ${CURRENCY}`;
};
