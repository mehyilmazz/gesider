# Üye Listesi Güncellemesi: Uygulama Planı

**Goal:** Güncel 27 üyeyi iki sayfada da net logolarla göstermek.
**Architecture:** `src/data/members.ts` tek kaynak; `Member.logo` iki sayfada da kullanılır.
**Tech Stack:** Next.js 16, React 19, sharp, node:test.
**Spec:** docs/superpowers/specs/2026-12-15-uye-listesi-guncelleme-design.md

## Global Constraints
- 27 üye, 26 benzersiz logo; yeni bağımlılık yok; canlı kopyaya onaydan önce dokunma.

## Review Focus
- "izleme", "iletişim", "its", "guvenlik" aramaları Türkçe İ/ı farkına takılmadan sonuç vermeli.
- Logosu eksik üye olmamalı; kullanılmayan logo dosyası kalmamalı.
- Uzun unvanlar dar ekranda karttan taşmamalı.
- Kayan alan daha az logoyla geniş ekranda boşluk bırakmamalı.
- Beyaz/şeffaf logolar beyaz kartta kaybolmamalı.

### Task 1: Logolar
- [ ] Firma sitelerinden logoları indir, kaynağı kontrol et, göz ile doğrula.
- [ ] `public/gesider-sirket-logo/` altında eskilerin yerine koy, çıkan 12 firmanın dosyalarını sil.
- [ ] `npm run logos:normalize`, kontak tablosuyla kontrol et, commit.

### Task 2: Veri ve sayfalar
**Interfaces:** `Member { id, name, sector, logo }`, `logoSrc(logo: string): string`,
`memberLogos: string[]` (benzersiz), `foldTr(text: string): string`.
- [ ] `tests/members.test.mjs`: 27 üye, 26 logo, her logonun dosyası var, fazla dosya yok, arama örnekleri.
- [ ] Testin kaldığını gör; veriyi, LogoMarquee'yi ve üyelik sayfasını güncelle; testi geçir.
- [ ] lint + build, commit.

### Task 3: Önizleme ve yayın
- [ ] 3001 portunda çalıştır, masaüstü ve mobil ekran görüntüsü al.
- [ ] Kullanıcı onayından sonra master'a birleştir, build, restart, push.
