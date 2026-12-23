// Numbers correspond to the pages of the supplied company presentation.
function photos(ids: (number | string)[], en: string, ur = en, tr = en) {
  return ids.map((id, i) => {
    const suffix = ids.length > 1 ? ' · ' + (i + 1) : '';
    return { src: '/profile-media/' + id + '.webp', label: { en: en + suffix, ur: ur + suffix, tr: tr + suffix } };
  });
}

export const profileAlbums = {
  buildings: [
    ...photos(['centre'], 'Faiyaz Centre'), ...photos([18], 'Early work', 'ابتدائی کام', 'İlk çalışmalar'),
    ...photos([15], 'FGEHA Residentia'), ...photos([16], 'Mall of Bahawalpur'),
    ...photos([25,26], 'Structural work', 'ڈھانچے کا کام', 'Yapı çalışmaları'),
    ...photos([27], 'Column jacketing', 'ستون کی مضبوطی', 'Kolon mantolama'),
  ],
  infrastructure: [
    ...photos([28,29], 'Pipeline work', 'پائپ لائن کا کام', 'Boru hattı'),
    ...photos([30], 'Road work', 'سڑک کا کام', 'Yol çalışmaları'),
    ...photos([31,32], 'Civil work', 'سول ورک', 'İnşaat işleri'),
    ...photos([33], 'Parks', 'پارک', 'Parklar'),
    ...photos([34,35], 'Paving', 'پیورز', 'Parke döşeme'),
    ...photos([36], 'Entrance gates', 'داخلی دروازے', 'Giriş kapıları'),
    ...photos([37], 'Landscaping', 'لینڈ اسکیپنگ', 'Peyzaj'),
  ],
  installations: [
    ...photos([21,23,24], 'Fabrication', 'فیبریکیشن', 'İmalat'),
    ...photos([59], 'MEP', 'ایم ای پی'), ...photos([60], 'Steel sheds', 'اسٹیل شیڈ', 'Çelik sundurmalar'),
    ...photos([61,'car'], 'Car lift', 'کار لفٹ', 'Araç lifti'),
    ...photos([62], 'Fencing', 'باڑ', 'Çit montajı'),
    ...photos([63], 'Cargo lift', 'کارگو لفٹ', 'Yük asansörü'),
    ...photos([64], 'Weighbridge', 'وزن کا کانٹا', 'Kantar'),
    ...photos([65], 'Site safety signs', 'حفاظتی علامات', 'İş güvenliği levhaları'),
  ],
  clients: [
    ...photos([12], 'Taj Corporation'), ...photos([13], 'Master Highway Motors'),
    ...photos([44], 'Mehran · Rauf · Renfro'), ...photos([45], 'SEE TV · ZAM · Perfect Foods'),
    ...photos(['unibro'], 'Unibro'), ...photos([46], 'Bayer'),
    ...photos([47], 'Jubilee Textiles · Planning and Development Department'),
    ...photos([48], 'AGP · Farooq Textile'), ...photos([49], 'Askari Bank · Godil'),
    ...photos([50], 'Yousaf Industries · Dewan Group · AGC'),
    ...photos([51], 'PNS Karsaz · University of Karachi'),
    ...photos([52], 'Shafi Group · Din Group'), ...photos([53], 'Civil Hospital Thatta · NB Steel'),
  ],
  partners: [
    ...photos([38], 'Karizma · Naya Nazimabad'), ...photos([39], 'Hammer Properties · RF Associates · ZAM'),
    ...photos([40], 'Topone Builders · Karizma'), ...photos([42], 'Geo Technical Consultants · Unity Engineers'),
    ...photos([43], 'ZCL · Fospak · Star Sam & Co.'),
  ],
  architects: [
    ...photos([54], 'Mushtaq and Bilal · ASA · FND · Habib Fida Ali · Bilgrami & Partners'),
    ...photos([55], 'Shuja Rahim Associates · Engineers'),
    ...photos([56], 'Siddiqui Associates · Naqvi & Siddique'),
    ...photos([57], 'Shahab Ghani & Associates'), ...photos([58], 'MA Associates · Arif & Associates'),
  ],
};
