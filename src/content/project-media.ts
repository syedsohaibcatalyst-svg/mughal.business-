type MediaLabel = { en: string; ur: string; tr: string };
type Photo = { src: string; label: MediaLabel };

const turkey = '/projects/turkey';
const siteWork = '/projects/site-work';

export const eyupsultanPhotos: Photo[] = [
  { src: `${turkey}/eyupsultan-dining.webp`, label: { en: 'Dining and living area', ur: 'کھانے اور بیٹھنے کی جگہ', tr: 'Yemek ve oturma alanı' } },
  { src: `${turkey}/eyupsultan-living.webp`, label: { en: 'Window-side seating', ur: 'کھڑکی کے پاس بیٹھنے کی جگہ', tr: 'Pencere önü oturma alanı' } },
  { src: `${turkey}/eyupsultan-lounge.webp`, label: { en: 'Living room', ur: 'بیٹھک', tr: 'Salon' } },
  { src: `${turkey}/eyupsultan-bedroom.webp`, label: { en: 'Bedroom with red headboard', ur: 'سرخ ہیڈ بورڈ والا بیڈروم', tr: 'Kırmızı başlıklı yatak odası' } },
  { src: `${turkey}/eyupsultan-main-bedroom.webp`, label: { en: 'Bedroom with double bed', ur: 'ڈبل بیڈ والا کمرہ', tr: 'Çift kişilik yataklı oda' } },
  { src: `${turkey}/eyupsultan-bedroom-window.webp`, label: { en: 'Bedroom with full-height windows', ur: 'اونچی کھڑکیوں والا بیڈروم', tr: 'Boydan boya pencereli yatak odası' } },
  { src: `${turkey}/eyupsultan-kitchen.webp`, label: { en: 'Kitchen', ur: 'باورچی خانہ', tr: 'Mutfak' } },
  { src: `${turkey}/eyupsultan-bathroom-vanity.webp`, label: { en: 'Bathroom vanity', ur: 'باتھ روم کا واش بیسن', tr: 'Banyo lavabosu' } },
];

export const farmhousePhotos: Photo[] = [
  { src: `${turkey}/farmhouse-exterior.webp`, label: { en: 'Farmhouse exterior', ur: 'فارم ہاؤس کا بیرونی منظر', tr: 'Çiftlik evinin dış görünümü' } },
  { src: `${turkey}/farmhouse-hillside-exterior.webp`, label: { en: 'Hillside farmhouse exterior', ur: 'پہاڑی ڈھلوان پر فارم ہاؤس کا بیرونی منظر', tr: 'Yamaçtaki çiftlik evinin dış görünümü' } },
  { src: `${turkey}/farmhouse-timber-exterior.webp`, label: { en: 'Timber farm building', ur: 'فارم کی لکڑی کی عمارت', tr: 'Ahşap çiftlik yapısı' } },
  { src: `${turkey}/farmhouse-hillside-timber-buildings.webp`, label: { en: 'Timber buildings on the hillside', ur: 'پہاڑی ڈھلوان پر لکڑی کی عمارتیں', tr: 'Yamaçtaki ahşap yapılar' } },
  { src: `${turkey}/farmhouse-dusk-outbuilding.webp`, label: { en: 'Farm building at dusk', ur: 'شام کے وقت فارم کی عمارت', tr: 'Gün batımında çiftlik yapısı' } },
  { src: `${turkey}/farmhouse-arrival-yard.webp`, label: { en: 'Farmyard and outbuildings', ur: 'فارم کا صحن اور ملحقہ عمارتیں', tr: 'Çiftlik avlusu ve ek yapılar' } },
  { src: `${turkey}/farmhouse-grounds.webp`, label: { en: 'Farm grounds', ur: 'فارم کی زمین', tr: 'Çiftlik arazisi' } },
  { src: `${turkey}/farmhouse-rocky-grounds.webp`, label: { en: 'Geese on the farm grounds', ur: 'فارم کی زمین پر راج ہنس', tr: 'Çiftlik arazisindeki kazlar' } },
  { src: `${turkey}/farmhouse-cattle-yard.webp`, label: { en: 'Cattle beside the farmyard', ur: 'فارم کے صحن کے پاس مویشی', tr: 'Çiftlik avlusu yakınındaki sığırlar' } },
  { src: `${turkey}/farmhouse-pasture.webp`, label: { en: 'Cattle in the pasture', ur: 'چراگاہ میں مویشی', tr: 'Merada otlayan sığırlar' } },
  { src: `${turkey}/farmhouse-shelter.webp`, label: { en: 'Covered farm structure', ur: 'فارم کا چھت والا شیڈ', tr: 'Üstü kapalı çiftlik yapısı' } },
  { src: `${turkey}/farmhouse-rooftops.webp`, label: { en: 'Farm buildings and surrounding hills', ur: 'فارم کی عمارتیں اور اردگرد کی پہاڑیاں', tr: 'Çiftlik yapıları ve çevredeki tepeler' } },
  { src: `${turkey}/farmhouse-valley.webp`, label: { en: 'Wooded valley', ur: 'درختوں سے گھری وادی', tr: 'Ağaçlık vadi' } },
  { src: `${turkey}/farmhouse-fenced-field.webp`, label: { en: 'Fenced field', ur: 'باڑ والا کھیت', tr: 'Çitle çevrili tarla' } },
  { src: `${turkey}/farmhouse-covered-walkway.webp`, label: { en: 'Covered farm passage', ur: 'فارم کی چھت والی گزرگاہ', tr: 'Üstü kapalı çiftlik geçidi' } },
  { src: `${turkey}/farmhouse-barn-bays.webp`, label: { en: 'Barn interior', ur: 'جانوروں کے شیڈ کا اندرونی حصہ', tr: 'Ahırın içi' } },
  { src: `${turkey}/farmhouse-barn-aisle.webp`, label: { en: 'Barn aisle', ur: 'باڑے کی راہداری', tr: 'Ahır koridoru' } },
  { src: `${turkey}/farmhouse-feeding-stalls.webp`, label: { en: 'Barn feeding stalls', ur: 'باڑے میں چارہ ڈالنے کی جگہ', tr: 'Ahırdaki yemleme bölmeleri' } },
];

export const sitePhotos: Photo[] = [
  { src: `${siteWork}/excavation.webp`, label: { en: 'Excavation', ur: 'کھدائی', tr: 'Kazı çalışması' } },
  { src: `${siteWork}/foundation.webp`, label: { en: 'Foundation preparation', ur: 'بنیاد کی تیاری', tr: 'Temel hazırlığı' } },
  { src: `${siteWork}/structural-frame.webp`, label: { en: 'Concrete building frame', ur: 'عمارت کا کنکریٹ ڈھانچہ', tr: 'Betonarme bina iskeleti' } },
];

export const siteVideos = [
  { src: `${siteWork}/site-earthworks`, label: { en: 'Earthworks on site', ur: 'تعمیراتی مقام پر زمین کی تیاری', tr: 'Sahada hafriyat çalışmaları' } },
  { src: `${siteWork}/foundation-steelwork`, label: { en: 'Foundation reinforcement', ur: 'بنیاد میں سریے کا کام', tr: 'Temel donatısı uygulaması' } },
] as const;
