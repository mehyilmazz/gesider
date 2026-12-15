export interface Member {
  id: string;
  name: string;
  sector: string;
  /** public/gesider-sirket-logo/normalized/ altindaki dosya adi (uzantisiz) */
  logo: string;
}

// Tek uye listesi: Uyelerimiz sayfasi ve ana sayfadaki logo akisi buradan beslenir.
// Yeni uye: logoyu public/gesider-sirket-logo/ altina koy, `npm run logos:normalize`
// calistir, buraya satir ekle, `npm test` ile kontrol et.
export const members: Member[] = [
  { id: "1", name: "Pronet Güvenlik Hizmetleri A.Ş.", sector: "Alarm & İzleme", logo: "pronet" },
  { id: "2", name: "Securitas Teknoloji Hizmetleri Tic. A.Ş.", sector: "Entegre Güvenlik", logo: "securitas" },
  { id: "3", name: "Securitas Alarm İzleme ve Güvenlik Sistemleri A.Ş.", sector: "Alarm & İzleme", logo: "securitas" },
  { id: "4", name: "EDS Elektronik Destek San. Tic. Ltd. Şti.", sector: "Elektronik Güvenlik", logo: "eds" },
  { id: "5", name: "Topcu Güvenlik Otomasyon Bilişim Teknolojileri San. Tic. Ltd. Şti.", sector: "Güvenlik Teknolojileri", logo: "topcu" },
  { id: "6", name: "Tepe Savunma ve Güvenlik Sistemleri San. A.Ş.", sector: "Entegre Güvenlik", logo: "tepe" },
  { id: "7", name: "G4S Güvenlik Hizmetleri A.Ş.", sector: "Entegre Güvenlik", logo: "g4s" },
  { id: "8", name: "TAV Özel Güvenlik Hizmetleri A.Ş.", sector: "Havalimanı Güvenliği", logo: "tav" },
  { id: "9", name: "Tesan İletişim A.Ş.", sector: "Bilişim & İletişim", logo: "tesan" },
  { id: "10", name: "Simge Taahhüt Elektronik San. Ltd. Şti.", sector: "Elektronik Güvenlik", logo: "simge" },
  { id: "11", name: "Biges Güvenli Hayat Teknolojileri Elektronik A.Ş.", sector: "Elektronik Güvenlik", logo: "biges" },
  { id: "12", name: "Senkron Siber Güvenlik İletişim Sistemleri A.Ş.", sector: "Elektronik Güvenlik", logo: "senkron" },
  { id: "13", name: "Okisan Güvenlik Teknolojileri San. ve Tic. A.Ş.", sector: "Elektronik Güvenlik", logo: "okisan" },
  { id: "14", name: "Safepoint Güvenlik Sistemleri A.Ş.", sector: "Alarm & İzleme", logo: "safepoint" },
  { id: "15", name: "MGS Merkezi Güvenlik Sistemleri San. ve Tic. A.Ş.", sector: "Güvenlik Sistemleri", logo: "mgs" },
  { id: "16", name: "Teknim Elektronik San. Tic. A.Ş.", sector: "Yangın ve Güvenlik", logo: "teknim" },
  { id: "17", name: "EEC Entegre Bina Kontrol Sistemleri San. Tic. A.Ş.", sector: "Bina Otomasyon", logo: "eec" },
  { id: "18", name: "Mavili Elektronik Tic. San. A.Ş.", sector: "Yangın ve Güvenlik", logo: "mavili" },
  { id: "19", name: "Desi Alarm Güvenlik Sistemleri San. Tic. A.Ş.", sector: "Alarm Sistemleri", logo: "desi" },
  { id: "20", name: "Franklin Ticaret", sector: "Güvenlik Sistemleri", logo: "franklin" },
  { id: "21", name: "Telekom Elektronik San. ve Tic. A.Ş.", sector: "Telekomünikasyon", logo: "telekom" },
  { id: "22", name: "NFS Teknoloji ve Otomasyon Sistemleri San. Tic. Ltd. Şti.", sector: "Teknoloji Çözümleri", logo: "nfs" },
  { id: "23", name: "Etken Güvenlik", sector: "Güvenlik Çözümleri", logo: "etken" },
  { id: "24", name: "MAK Bilişim Güvenlik", sector: "Bilişim & Güvenlik", logo: "mak" },
  { id: "25", name: "Teknik Yayıncılık", sector: "Sektörel Yayıncılık", logo: "teknik" },
  { id: "26", name: "ITS Elektronik", sector: "Güvenlik Teknolojileri", logo: "its" },
  { id: "27", name: "Koyuncu Elektronik Bilgi İşlem Sistemleri Dış Tic. A.Ş.", sector: "Elektronik Güvenlik", logo: "koyuncu" },
];

/** Logo akisi icin: ayni logoyu kullanan uyeler tek kez gorunur. */
export const memberLogos: string[] = [...new Set(members.map((member) => member.logo))];

export const logoSrc = (logo: string): string => `/gesider-sirket-logo/normalized/${logo}.webp`;

/** Aramada I/İ/ı/i ve aksan farklarini yok sayar ("guvenlik" -> "Güvenlik"). */
const foldTr = (text: string): string =>
  text
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");

export function searchMembers(query: string): Member[] {
  const needle = foldTr(query.trim());
  return members.filter(
    (member) => foldTr(member.name).includes(needle) || foldTr(member.sector).includes(needle)
  );
}
