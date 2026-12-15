import { members } from "./members";

export const siteConfig = {
  name: "GESIDER",
  fullName: "Guvenlik Endustrisi Sanayicileri ve Isadamlari Dernegi",
  description:
    "Turkiye'nin onde gelen guvenlik endustrisi sanayicileri ve isadamlari dernegi. 1996'dan bu yana sektorun gelisimine katkida bulunuyoruz.",
  founded: 1996,
  memberCount: members.length,
  address:
    "Nispetiye Mahallesi, Gazi Gucnar Sokak, Uygur Is Merkezi No.4 Daire 9 Zincirlikuyu, Besiktas, Istanbul",
  phone: "0212 210 53 10",
  fax: "0212 210 53 08",
  email: "info@gesider.org",
  website: "https://www.gesider.org",
  // Dernegin dogrulanmis bir sosyal medya hesabi bulunamadi (2026-08).
  // Hesap acilirsa buraya eklenip Footer'da linklenebilir.
};

export const stats = [
  { label: "Kurulus Yili", value: "1996", suffix: "" },
  { label: "Aktif Uye", value: String(members.length), suffix: "" },
  { label: "Yillik Deneyim", value: "28", suffix: "+" },
  { label: "Sektorel Temsil", value: "Ulusal", suffix: "" },
];