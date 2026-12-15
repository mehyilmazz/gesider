# Üye listesi ve logo güncellemesi

Durum: 2026-12-15'te onaylandı.

## Amaç
Sitedeki eski üye listesini derneğin ilettiği güncel Excel listesiyle değiştirmek;
üyeleri Üyelerimiz sayfasında ve ana sayfadaki kayan alanda net logolarla göstermek.

## Kapsam
- Excel'deki 30 satır, tekrarlar (MGS x2, EEC x3) birleşince 27 üye.
- Adlarda her kelimenin yalnız ilk harfi büyük. Kısaltmalar (EDS, G4S, TAV, MGS, EEC,
  NFS, MAK, ITS, A.Ş.) büyük kalır; "ve" küçük kalır. "Güv.", "Sist." gibi kısaltmalar açılır.
- Listede olmayan 20 firma çıkar: CSU Elit, Sensormatik, Odeonist, Mebum, BTS, Evre,
  Bilgi Elektronik, RMS, Teta Tek, Asrabak, Arte, Bilmak, Denge, Elektro, Han, KS,
  Nemesis, Sensor, Videofon, TAM.
- Yeni kayıtlar: Securitas Alarm İzleme, Simge, Teknim.
- Üyelerimiz: bina simgesi yerine beyaz kart içinde firma logosu. Arama ve sektör etiketi kalır.
- Ana sayfa: 26 logo; iki Securitas kaydı tek logo.
- Logolar firmaların kendi sitelerinden; bulunamazsa mevcut logo kalır.

## Kapsam dışı
- (Güncelleme: "66+ üye" ifadeleri kullanıcı isteğiyle listedeki gerçek sayıya bağlandı.)
- Sayfa düzeninin ve kayan alan animasyonunun yeniden tasarımı.

## Yaklaşımlar
1. **Tek liste (seçilen):** logo bilgisi üye kaydında durur, iki sayfa da onu okur.
   Listeler birbirinden kopmaz.
2. Ayrı listeler (mevcut durum): daha az değişiklik, ama bugünkü tutarsızlığın nedeni.

## Yayın
Ayrı worktree'de hazırla, ekran görüntüsüyle kullanıcı onayı al, sonra canlıya al.
