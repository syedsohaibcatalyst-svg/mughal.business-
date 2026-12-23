import { ProjectPhotos } from './ProjectMedia';
import { profileAlbums } from '../content/profile-media';

const headings = {
  buildings: ['Buildings & restoration', 'عمارتیں اور بحالی', 'Binalar ve restorasyon'],
  infrastructure: ['Infrastructure & outdoor works', 'انفراسٹرکچر اور بیرونی کام', 'Altyapı ve çevre işleri'],
  installations: ['Fabrication, installation & safety', 'فیبریکیشن، تنصیبات اور حفاظت', 'İmalat, montaj ve güvenlik'],
  clients: ['Client references', 'کلائنٹس کے حوالے', 'Müşteri referansları'],
  partners: ['Partner references', 'شراکت داروں کی تفصیل', 'İş ortağı referansları'],
  architects: ['Design & engineering firms', 'ڈیزائن اور انجینئرنگ کی کمپنیاں', 'Tasarım ve mühendislik firmaları'],
};

export function ProfileAlbum({ album, language }: { album: keyof typeof profileAlbums; language: 'en'|'ur'|'tr' }) {
  const label = headings[album][{en:0, ur:1, tr:2}[language]];
  return <details className="profile-album">
    <summary>{label}<span>{profileAlbums[album].length}</span></summary>
    <ProjectPhotos set={album} language={language} />
  </details>;
}
