import { ConnectionMap } from './ImmersiveProjects';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { apartmentListings } from '../content/turkiye';
import { contactActionLabel, whatsappContacts } from './ContactLink';
import { ProjectPhotos } from './ProjectMedia';
import { ProjectOpportunities } from './ProjectOpportunities';
import './turkiye-properties.css';

type Language = 'en' | 'ur' | 'tr';
type ApartmentListing = (typeof apartmentListings)[number];
const categoryIds = ['ready-to-move', 'under-construction', 'farmhouses'];
const copy = {
  en: {
    title: 'Türkiye Property & Business Opportunities', apartments: 'Apartments for Sale',
    index: 'Türkiye sections', shortcuts: ['Listings', 'Ready to move', 'Under construction', 'Farmhouses', 'Partner showcase'],
    model: 'Partner showcase · Unike Galaksi architectural model',
    listingMessage: (listing: ApartmentListing, price: string) => `Hello, I’m enquiring about the ${listing.layout} apartment advertised in ${listing.district}, İstanbul, at ${price}. Please confirm the project name, block and unit, gross and net area, current price and availability. Could you send the floor plan, walkthrough video and Google Maps pin for that exact unit?`,
    listingEnquire: 'Check the unit, price and availability on WhatsApp',
    categoryMessages: [
      'Hello, I’m looking for a ready-to-move apartment in Türkiye. Could you send the available units with the project and unit numbers, layout, gross and net areas, current asking prices, handover status and viewing times?',
      'Hello, I’m interested in apartments under construction in Türkiye. Could you send the project name, available units, their current asking prices, the construction stage and the expected handover dates?',
      'Hello, I’m interested in the farmhouse shown in your photo gallery. Is that farmhouse currently for sale? Please confirm the exact district and map pin, land area, indoor floor area, current asking price and viewing times. If it is unavailable, could you share the same details for an available farmhouse?',
    ],
    categoryActions: ['Request available units on WhatsApp', 'Request project and handover details on WhatsApp', 'Request farmhouse details on WhatsApp'],
    location: 'İstanbul, Türkiye', price: 'Advertised price', area: 'Reported area', gross: 'Gross area', net: 'Net area',
    availability: 'Availability', pending: 'To be confirmed',
    areaBasis: 'The listing does not specify whether the reported area is gross or net.',
    viewingMedia: 'The floor plan, walkthrough and map pin for this exact unit are pending confirmation.',
    eyupsultanContext: 'The listing describes a six-year-old building near the metro, hospitals, schools and universities. Confirm current shuttle terms before booking a viewing.',
    moreAmenities: 'More amenities',
    note: 'Prices are from the original offers. Confirm current pricing, availability and the exact building before arranging a viewing.',
    other: 'Other property enquiries',
    categories: ['Ready-to-move apartments', 'Under-construction projects', 'Farmhouses'],
    categoryNotes: ['Ask for available completed units, their current prices, handover status and viewing times.', 'Ask which units can be reserved, what they cost and when handover is expected.', 'Browse the farmhouse and grounds album. The exact location, land and indoor area, price and sale status are awaiting confirmation.'],
    partner: 'Unike Galaksi partner showcase', photoGallery: 'See all apartment photos',
    farmGallery: 'See all farmhouse photos',
    visit: 'AL Mughal Associates and its Türkiye partner at the Unike Galaksi office in İstanbul.',
    shared: 'Parking · Swimming pool · 24/7 security · Gym · Family parks',
    eyupsultan: 'Basement parking · Swimming pool · 24/7 security · Four lifts · Four basements · Fitness centre · Family parks · Ground-floor restaurant · Complimentary resident pick-up and drop-off listed',
  },
  ur: {
    title: 'ترکیہ میں جائیداد اور کاروباری مواقع', apartments: 'فروخت کے لیے اپارٹمنٹس',
    index: 'ترکیہ کے حصے', shortcuts: ['فروخت کے اشتہارات', 'رہائش کے لیے تیار', 'زیر تعمیر', 'فارم ہاؤسز', 'پارٹنر شوکیس'],
    model: 'پارٹنر شوکیس · یونیکے گلیکسی کا تعمیراتی ماڈل',
    listingMessage: (listing: ApartmentListing, price: string) => `السلام علیکم، مجھے استنبول کے علاقے ${listing.district} میں ${price} پر مشتہر ${listing.layout} اپارٹمنٹ میں دلچسپی ہے۔ منصوبے کا نام، بلاک، یونٹ نمبر، مجموعی اور خالص رقبہ، موجودہ قیمت اور دستیابی بتا دیں۔ براہِ کرم اسی یونٹ کا فلور پلان، ویڈیو اور گوگل میپس پن بھیجیں۔`,
    listingEnquire: 'واٹس ایپ پر یونٹ، قیمت اور دستیابی کی تصدیق کریں',
    categoryMessages: [
      'السلام علیکم، میں ترکیہ میں رہائش کے لیے تیار اپارٹمنٹ تلاش کر رہا ہوں۔ دستیاب یونٹس کے منصوبے اور یونٹ نمبر، کمروں کی ترتیب، مجموعی اور خالص رقبہ، موجودہ قیمت، حوالگی کی صورت حال اور وزٹ کے اوقات بتا دیں۔',
      'السلام علیکم، مجھے ترکیہ میں زیر تعمیر اپارٹمنٹس میں دلچسپی ہے۔ منصوبے کا نام، دستیاب یونٹس، ان کی موجودہ قیمت، تعمیر کا موجودہ مرحلہ اور متوقع حوالگی کی تاریخ بتا دیں۔',
      'السلام علیکم، مجھے آپ کے البم میں دکھائے گئے فارم ہاؤس میں دلچسپی ہے۔ کیا یہ ابھی فروخت کے لیے دستیاب ہے؟ درست علاقہ اور نقشے کا پن، زمین اور اندرونی حصے کا رقبہ، موجودہ قیمت اور وزٹ کے اوقات بتا دیں۔ اگر یہ دستیاب نہیں تو کسی دستیاب فارم ہاؤس کی یہی تفصیلات بھیج دیں۔',
    ],
    categoryActions: ['واٹس ایپ پر دستیاب یونٹس پوچھیں', 'واٹس ایپ پر منصوبے اور حوالگی کی تفصیل پوچھیں', 'واٹس ایپ پر فارم ہاؤس کی تفصیل پوچھیں'],
    location: 'استنبول، ترکیہ', price: 'اشتہار میں درج قیمت', area: 'فراہم کردہ رقبہ', gross: 'مجموعی رقبہ', net: 'خالص رقبہ',
    availability: 'دستیابی', pending: 'تصدیق باقی ہے',
    areaBasis: 'اشتہار میں واضح نہیں کہ فراہم کردہ رقبہ مجموعی ہے یا خالص۔',
    viewingMedia: 'اس مخصوص اپارٹمنٹ کے فلور پلان، ویڈیو اور نقشے کے پن کی تصدیق باقی ہے۔',
    eyupsultanContext: 'اشتہار کے مطابق عمارت چھ سال پرانی ہے اور میٹرو، ہسپتالوں، اسکولوں اور یونیورسٹیوں کے قریب ہے۔ وزٹ سے پہلے شٹل سروس کی موجودہ شرائط کی تصدیق کریں۔',
    moreAmenities: 'مزید سہولیات',
    note: 'قیمتیں اصل اشتہارات سے لی گئی ہیں۔ وزٹ سے پہلے موجودہ قیمت، دستیابی اور عمارت کی درست تفصیل کی تصدیق کریں۔',
    other: 'دیگر جائیدادوں کے بارے میں پوچھیں',
    categories: ['رہائش کے لیے تیار اپارٹمنٹس', 'زیر تعمیر منصوبے', 'فارم ہاؤسز'],
    categoryNotes: ['دستیاب تیار یونٹس، ان کی موجودہ قیمت، حوالگی اور وزٹ کے اوقات کے بارے میں پوچھیں۔', 'پوچھیں کہ کون سے یونٹس بک ہو سکتے ہیں، ان کی قیمت کیا ہے اور حوالگی کب متوقع ہے۔', 'فارم ہاؤس اور زمین کا البم دیکھیں۔ درست مقام، زمین اور اندرونی حصے کے رقبے، قیمت اور فروخت کی دستیابی کی تصدیق باقی ہے۔'],
    partner: 'یونیکے گلیکسی پارٹنر شوکیس', photoGallery: 'اپارٹمنٹ کی تمام تصاویر دیکھیں',
    farmGallery: 'فارم ہاؤس کی تمام تصاویر دیکھیں',
    visit: 'استنبول کے یونیکے گلیکسی دفتر میں ال مغل ایسوسی ایٹس اور ترکیہ کے پارٹنر۔',
    shared: 'پارکنگ · سوئمنگ پول · 24/7 سیکیورٹی · جم · فیملی پارکس',
    eyupsultan: 'بیسمنٹ پارکنگ · سوئمنگ پول · 24/7 سیکیورٹی · چار لفٹس · چار بیسمنٹ · فٹنس سینٹر · فیملی پارکس · گراؤنڈ فلور ریسٹورنٹ · اشتہار کے مطابق رہائشیوں کے لیے مفت پک اینڈ ڈراپ',
  },
  tr: {
    title: 'Türkiye’de Gayrimenkul ve İş Fırsatları', apartments: 'Satılık Daireler',
    index: 'Türkiye bölümleri', shortcuts: ['İlanlar', 'Oturuma hazır', 'İnşaatı süren', 'Çiftlik evleri', 'İş ortağı tanıtımı'],
    model: 'İş ortağı tanıtımı · Unike Galaksi mimari maketi',
    listingMessage: (listing: ApartmentListing, price: string) => `Merhaba, İstanbul ${listing.district} bölgesinde ${price} fiyatla ilan edilen ${listing.layout} daireyle ilgileniyorum. Proje adını, blok ve daire numarasını, brüt ve net alanı, güncel fiyatı ve müsaitliği doğrulayabilir misiniz? Bu dairenin kat planını, iç mekân videosunu ve Google Haritalar konumunu paylaşır mısınız?`,
    listingEnquire: 'WhatsApp’tan daireyi, fiyatı ve müsaitliği teyit edin',
    categoryMessages: [
      'Merhaba, Türkiye’de oturuma hazır bir daire arıyorum. Satışa açık daireleri proje ve daire numarası, oda düzeni, brüt ve net alan, güncel fiyat, teslim durumu ve ziyaret saatleriyle birlikte paylaşabilir misiniz?',
      'Merhaba, Türkiye’de inşaatı süren dairelerle ilgileniyorum. Proje adını, satışa açık daireleri, güncel fiyatları, inşaat aşamasını ve tahmini teslim tarihlerini paylaşabilir misiniz?',
      'Merhaba, fotoğraf albümünüzdeki çiftlik eviyle ilgileniyorum. Bu çiftlik evi şu anda satılık mı? İlçesini, harita konumunu, arazi ve kapalı kullanım alanını, güncel fiyatı ve ziyaret saatlerini paylaşabilir misiniz? Satışta değilse müsait bir çiftlik evi için aynı bilgileri paylaşır mısınız?',
    ],
    categoryActions: ['WhatsApp’tan müsait daireleri sorun', 'WhatsApp’tan proje ve teslim bilgilerini isteyin', 'WhatsApp’tan çiftlik evi bilgilerini isteyin'],
    location: 'İstanbul, Türkiye', price: 'İlan fiyatı', area: 'Bildirilen alan', gross: 'Brüt alan', net: 'Net alan',
    availability: 'Satış durumu', pending: 'Teyit bekliyor',
    areaBasis: 'İlanda bildirilen alanın brüt mü net mi olduğu belirtilmemiştir.',
    viewingMedia: 'Bu daireye ait kat planı, iç mekân videosu ve harita konumu henüz doğrulanmadı.',
    eyupsultanContext: 'İlana göre bina altı yıllık ve metroya, hastanelere, okullara ve üniversitelere yakın. Ziyaret planlamadan önce güncel servis koşullarını teyit edin.',
    moreAmenities: 'Diğer olanaklar',
    note: 'Fiyatlar ilk ilanlardan alınmıştır. Ziyaret planlamadan önce güncel fiyatı, dairenin müsaitliğini ve binayı teyit edin.',
    other: 'Diğer gayrimenkul talepleri',
    categories: ['Oturuma hazır daireler', 'İnşaatı süren projeler', 'Çiftlik evleri'],
    categoryNotes: ['Satışa açık, oturuma hazır daireleri, güncel fiyatları, teslim durumunu ve ziyaret saatlerini sorun.', 'Hangi dairelerin rezerve edilebildiğini, güncel fiyatlarını ve tahmini teslim tarihlerini sorun.', 'Çiftlik evi ve arazi albümünü inceleyin. Tam konum, arazi ve kapalı kullanım alanı, fiyat ve satış durumu henüz teyit edilmedi.'],
    partner: 'Unike Galaksi iş ortağı tanıtımı', photoGallery: 'Tüm daire fotoğraflarını görün',
    farmGallery: 'Tüm çiftlik evi fotoğraflarını görün',
    visit: 'AL Mughal Associates ve Türkiye’deki iş ortağı, İstanbul’daki Unike Galaksi ofisinde.',
    shared: 'Otopark · Yüzme havuzu · 7/24 güvenlik · Spor salonu · Aile parkları',
    eyupsultan: 'Kapalı otopark · Yüzme havuzu · 7/24 güvenlik · Dört asansör · Dört bodrum katı · Fitness merkezi · Aile parkları · Zemin katta restoran · İlana göre site sakinlerine ücretsiz servis',
  },
};

function Enquiry({ label, message, language }: { label: string; message: string; language: Language }) {
  return <details className="property-enquiry">
    <summary><MessageCircle size={17} aria-hidden="true" />{label}</summary>
    <div>{whatsappContacts.map(({ number, href }) => <a key={number} href={`${href}?text=${encodeURIComponent(message)}`}
      aria-label={contactActionLabel(language, 'whatsapp', number)} target="_blank" rel="noreferrer" dir="ltr">{number}</a>)}</div>
  </details>;
}

function Amenities({ items, label }: { items: string[]; label: string }) {
  const list = (features: string[]) => <ul className="property-features">
    {features.map(feature => <li key={feature}>{feature}</li>)}
  </ul>;
  return <div className="property-amenities">
    {list(items.slice(0, 3))}
    <details>
      <summary>{label}<ChevronDown size={16} aria-hidden="true" /></summary>
      {list(items.slice(3))}
    </details>
  </div>;
}

export function TurkiyeProperties({ language }: { language: Language }) {
  const t = copy[language];
  const company = language === 'ur' ? 'ال مغل ایسوسی ایٹس' : 'AL Mughal Associates';
  const [visitBefore, visitAfter] = t.visit.split(company);
  const prices = new Intl.NumberFormat(language, { style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 0 });
  return <section id="turkiye" className="turkiye-page" aria-labelledby="turkiye-title">
    <header className="turkiye-hero">
      <div>
        <p>{t.location}</p>
        <h1 id="turkiye-title">{t.title}</h1>
      </div>
      <figure>
        <img src="/projects/turkey/istanbul-tower-model-detail.jpg" alt="" />
        <figcaption>{t.model}</figcaption>
      </figure>
    </header>
    <nav className="turkiye-section-index project-destinations" aria-label={t.index}>
      {['turkiye-apartments', ...categoryIds, 'turkiye-partner'].map((id, index) =>
        <a key={id} href={`#${id}`}>{t.shortcuts[index]}</a>)}
    </nav>
    <section aria-labelledby="turkiye-apartments">
      <h3 id="turkiye-apartments">{t.apartments}</h3>
      <p>{t.note}</p>
      <div className="turkiye-listings">{apartmentListings.map(listing => <article id={listing.id} key={listing.id}>
        <h4 className="property-heading"><bdi>{listing.district}</bdi><bdi className="property-layout">{listing.layout}</bdi></h4>
        {'net' in listing && <ProjectPhotos set="eyupsultan" language={language} coverLabel={t.photoGallery} />}
        <dl>
          <dt className="property-price-label">{t.price}</dt><dd className="property-price" dir="ltr">{prices.format(listing.price)}</dd>
          <dt>{'net' in listing ? t.gross : t.area}</dt><dd>{listing.area}</dd>
          {'net' in listing && <><dt>{t.net}</dt><dd>{listing.net}</dd></>}
          <dt>{t.availability}</dt><dd>{t.pending}</dd>
        </dl>
        <p className="property-media-note">{'net' in listing ? t.eyupsultanContext : `${t.areaBasis} ${t.viewingMedia}`}</p>
        <Amenities items={(listing.features === 'eyupsultan' ? t.eyupsultan : t.shared).split(' · ')} label={t.moreAmenities} />
        <Enquiry label={t.listingEnquire} message={t.listingMessage(listing, prices.format(listing.price))} language={language} />
      </article>)}</div>
    </section>
    <section aria-labelledby="turkiye-other">
      <h3 id="turkiye-other">{t.other}</h3>
      <div className="turkiye-listings turkiye-category-grid">{t.categories.map((category, index) => <article className="turkiye-category" key={categoryIds[index]} id={categoryIds[index]}>
        <h4>{category}</h4>
        <p>{t.categoryNotes[index]}</p>
        {categoryIds[index] === 'farmhouses' && <ProjectPhotos set="farmhouses" language={language} coverLabel={t.farmGallery} />}
        <Enquiry label={t.categoryActions[index]} message={t.categoryMessages[index]} language={language} />
      </article>)}</div>
    </section>
    <ConnectionMap language={language} />
    <section aria-labelledby="turkiye-partner">
      <h3 id="turkiye-partner">{t.partner}</h3>
      <div className="turkiye-showcase">
        <ProjectOpportunities language={language} partnerOnly />
        <figure><img src="/projects/turkey/unike-galaksi-office-visit.jpg" width="900" height="1200" loading="lazy" alt="" /><figcaption>{visitBefore}<strong>{company}</strong>{visitAfter}</figcaption></figure>
      </div>
    </section>
  </section>;
}
