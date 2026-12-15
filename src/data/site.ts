import { members } from "./members";

export const siteConfig = {
  name: "GESİDER",
  fullName: "Güvenlik Endüstrisi Sanayicileri ve İşadamları Derneği",
  description:
    "Türkiye'nin önde gelen güvenlik endüstrisi sanayicileri ve işadamları derneği. 1996'dan bu yana sektörün gelişimine katkıda bulunuyoruz.",
  founded: 1996,
  memberCount: members.length,
  address:
    "Nispetiye Mahallesi, Gazi Güçnar Sokak, Uygur İş Merkezi No.4 Daire 9 Zincirlikuyu, Beşiktaş, İstanbul",
  phone: "0212 210 53 10",
  fax: "0212 210 53 08",
  email: "info@gesider.org",
  website: "https://www.gesider.org",
  // Dernegin dogrulanmis bir sosyal medya hesabi bulunamadi (2026-08).
  // Hesap acilirsa buraya eklenip Footer'da linklenebilir.
};

export const stats = [
  { label: "Kuruluş Yılı", value: "1996", suffix: "" },
  { label: "Aktif Üye", value: String(members.length), suffix: "" },
  { label: "Yıllık Deneyim", value: "28", suffix: "+" },
  { label: "Sektörel Temsil", value: "Ulusal", suffix: "" },
];