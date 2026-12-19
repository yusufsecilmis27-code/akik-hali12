/*
  ÜRÜN LİSTESİ
  Yeni ürün eklemek için bir bloğu { ... }, kopyalayıp altına yapıştırın ve bilgileri değiştirin.

  kod      : Ürün kodu (WhatsApp mesajına otomatik eklenir)
  ad / adEn: Ürün adı (Türkçe / İngilizce)
  tur      : "Makine Halısı", "Cami Halısı", "Shaggy", "Kilim", "Yolluk", "Çocuk Halısı"
  malzeme  : "Akrilik", "Polyester", "Pamuk", "Yün" (bilinmiyorsa "" bırakın)
  renk     : "Kırmızı", "Lacivert", "Gri", "Krem", "Bej", "Vizon", "Yeşil", "Kahverengi", "Mavi"
             (Bu listelerin İngilizcesi app.js içindeki CEVIRI'de. Yeni bir tür/renk eklerseniz oraya da ekleyin.)
  ebatlar  : Mevcut ebatlar (cm)
  etiket   : "seri" (seri üretim), "spot" (spot halı) veya "" (boş). İlk 4 seri ve ilk 4 spot ürün "Yeni gelenler"de görünür.
  gorseller: Fotoğraflar ve videolar (.mp4, video klasöründe). İlk fotoğraf kartta görünür, hepsi ürün galerisinde. Örnek:
             gorseller: ["img/urunler/AK-101.jpg", "img/urunler/AK-101-yakin.jpg", "img/urunler/AK-101-arka.jpg"]
             Önerilen sıra: genel görünüm, yakın çekim doku, arka yüz, ortamda.
  renkler  : Fotoğraf yoksa gösterilen yer tutucunun renkleri

  İSTEĞE BAĞLI DETAYLAR (ürün penceresinde görünür, yazmazsanız o satır gizlenir):
  hav      : Hav, örn. "20 lanset"
  iplik    : İplik türü, örn. "Polip, Floş Polyester"
  siklik   : Sıklık, örn. "420.000 nokta/m²"
  agirlik  : m² ağırlığı, örn. "2.300 g/m²"
  taban    : Taban, örn. "Jüt", "Kaymaz taban"
  mensei   : Menşei, örn. "Türkiye"
  aciklama : { tr: "...", en: "..." }

  NOT: Ürün kodları (AKS-..., SPT-...) geçicidir; gerçek kodlarla değiştirin.
*/
const URUNLER = [
  // Ürün Ekle uygulamasından eklendi (19.12.2026, Emin Seçilmiş)
  { kod: "AKS-017", ad: "Akik Halı Özel Seri - Sadece Sipariş", adEn: "Akik Carpet – Exclusive Collection Available by Special Order Only", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["İstenilen ebatta üretim","80x150","120x180","100x200","160x230","200x290","240x340","300x400"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/aks-017-01.jpg","img/seri/aks-017-02.jpg","img/seri/aks-017-03.jpg","img/seri/aks-017-04.jpg","img/seri/aks-017-05.jpg","img/seri/aks-017-06.jpg","img/seri/aks-017-07.jpg","img/seri/aks-017-08.jpg","img/seri/aks-017-09.jpg","img/seri/aks-017-10.jpg","img/seri/aks-017-11.jpg","img/seri/aks-017-12.jpg"],
    agirlik: "1,3 kg/m² veya 2 kg/m²",
    aciklama: { tr: "Akik Halı – Özel Üretim Serisi\n\nAkik Halı özel üretim serisi, kaliteli malzeme yapısı ve özenli üretim anlayışıyla hazırlanmaktadır. Flosh iplik kullanılarak üretilen halılarımız, kendine özgü çöken hav yapısıyla farklı bir doku ve görünüm sunar.\n\nÜrün Özellikleri:\n- 1300 gr ve 2000 gr seçenekleri\n- Pamuk atkı ve çözgü yapısı\n- Flosh iplik kullanımı\n- Özel çöken hav tasarımı\n- Sipariş üzerine üretim\nAkik Halı – Kaliteyi ve estetiği bir araya getiren özel koleksiyon.", en: "" } },

  // 1000 Tarak spot (depo stoğu), stok PDF'lerinden eklendi (29.11.2026)
  { kod: "AKS-014", ad: "1000 Tarak 16 Lanset", adEn: "1000 Reed 16 Lancet", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["150x230"], etiket: "spot", desenli: false,
    gorseller: ["img/seri/aks-014-01.jpg","img/seri/aks-014-02.jpg","img/seri/aks-014-03.jpg"],
    hav: "16 lanset",
    agirlik: "2.800 g/m²",
    aciklama: { tr: "1000 tarak makine halısı, 16 lanset hav. Depoda stoktan teslim.", en: "1000 reed machine-made carpet, 16 lancet pile. Delivered from warehouse stock." } },

  { kod: "AKS-015", ad: "1000 Tarak 18 Lanset", adEn: "1000 Reed 18 Lancet", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["91x400","150x230","200x300","250x350","300x400"], etiket: "spot", desenli: false,
    gorseller: ["img/seri/aks-015-01.jpg","img/seri/aks-015-02.jpg","img/seri/aks-015-03.jpg","img/seri/aks-015-04.jpg","img/seri/aks-015-05.jpg"],
    hav: "18 lanset", agirlik: "2.800 g/m²",
    aciklama: { tr: "1000 tarak makine halısı, 18 lanset hav. Depoda stoktan teslim.", en: "1000 reed machine-made carpet, 18 lancet pile. Delivered from warehouse stock." } },

  { kod: "AKS-016", ad: "1000 Tarak 20 Lanset", adEn: "1000 Reed 20 Lancet", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["91x200","91x300","91x400","195x300","200x300","300x400"], etiket: "spot", desenli: false,
    gorseller: ["img/seri/aks-016-01.jpg","img/seri/aks-016-02.jpg","img/seri/aks-016-03.jpg","img/seri/aks-016-04.jpg","img/seri/aks-016-05.jpg","img/seri/aks-016-06.jpg"],
    hav: "20 lanset", agirlik: "2.800 g/m²",
    aciklama: { tr: "1000 tarak makine halısı, 20 lanset hav. Depoda stoktan teslim.", en: "1000 reed machine-made carpet, 20 lancet pile. Delivered from warehouse stock." } },

  // Ürün Ekle uygulamasından eklendi (28.11.2026, Emin Seçilmiş)
  { kod: "AKS-013", ad: "Polyester Çöken Floş – Seri Üretim", adEn: "Polyester Shrink Flush – Mass Production", tur: "Makine Halısı", malzeme: "Polyester", renk: "",
    ebatlar: ["İstenilen ebatta üretim"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/aks-013-01.jpg","img/seri/aks-013-02.jpg","img/seri/aks-013-03.jpg","img/seri/aks-013-04.jpg","img/seri/aks-013-05.jpg","img/seri/aks-013-06.jpg","img/seri/aks-013-07.jpg","img/seri/aks-013-08.jpg","img/seri/aks-013-09.jpg","img/seri/aks-013-10.jpg","img/seri/aks-013-11.jpg","img/seri/aks-013-12.jpg","img/seri/aks-013-13.jpg","img/seri/aks-013-14.jpg","img/seri/aks-013-15.jpg","img/seri/aks-013-16.jpg","img/seri/aks-013-17.jpg","img/seri/aks-013-18.jpg","img/seri/aks-013-19.jpg","img/seri/aks-013-20.jpg","img/seri/aks-013-21.jpg","img/seri/aks-013-22.jpg","img/seri/aks-013-23.jpg","img/seri/aks-013-24.jpg","img/seri/aks-013-25.jpg","img/seri/aks-013-26.jpg","img/seri/aks-013-27.jpg","img/seri/aks-013-28.jpg","img/seri/aks-013-29.jpg","img/seri/aks-013-30.jpg"],
    iplik: "Floş Polyester", siklik: "440.000 nokta/m²", hav: "20 lanset", agirlik: "2.000 g/m²",
    aciklama: { tr: "Çöken floş polyester makine halısı. 440.000 nokta sıklık, 20 lanset hav. İstenilen ebatta seri üretim.",
                en: "Shrink flush polyester machine-made carpet. 440,000 points/m² density, 20 lancet pile. Mass production in any custom size." } },

  // Ürün Ekle uygulamasından eklendi (27.11.2026, Emin Seçilmiş)
  { kod: "AKS-012", ad: "Seri Üretim 2,400 Kg/m² Polip", adEn: "Mass Production Polyp Carpet", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["160x230","200x290"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/aks-012-01.jpg","img/seri/aks-012-02.jpg","img/seri/aks-012-03.jpg","img/seri/aks-012-04.jpg","img/seri/aks-012-05.jpg","img/seri/aks-012-06.jpg","img/seri/aks-012-07.jpg","img/seri/aks-012-08.jpg","img/seri/aks-012-09.jpg","img/seri/aks-012-10.jpg","img/seri/aks-012-11.jpg","img/seri/aks-012-12.jpg"],
    agirlik: "2,400 kg/m²",
    aciklama: { tr: "Sık dokulu polip makine halısı. Farklı renk ve desen seçenekleri ile stoklarda.", en: "" } },

  // SERİ ÜRETİM
  { kod: "AKS-011", ad: "İhracata Özel Seri", adEn: "Export Series", adAr: "سلسلة خاصة بالتصدير", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["İstenilen ebatta üretim"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/ihracat-01.jpg", "img/seri/ihracat-02.jpg", "img/seri/ihracat-03.jpg", "img/seri/ihracat-04.jpg", "img/seri/ihracat-05.jpg", "img/seri/ihracat-06.jpg", "img/seri/ihracat-07.jpg", "img/seri/ihracat-08.jpg", "img/seri/ihracat-09.jpg", "img/seri/ihracat-10.jpg", "img/seri/ihracat-11.jpg", "img/seri/ihracat-12.jpg", "img/seri/ihracat-13.jpg", "img/seri/ihracat-14.jpg", "img/seri/ihracat-15.jpg", "img/seri/ihracat-16.jpg", "img/seri/ihracat-17.jpg", "img/seri/ihracat-18.jpg", "img/seri/ihracat-19.jpg", "img/seri/ihracat-20.jpg", "img/seri/ihracat-21.jpg", "img/seri/ihracat-22.jpg", "img/seri/ihracat-23.jpg", "img/seri/ihracat-24.jpg", "img/seri/ihracat-25.jpg", "img/seri/ihracat-26.jpg", "img/seri/ihracat-27.jpg", "img/seri/ihracat-28.jpg", "img/seri/ihracat-29.jpg", "img/seri/ihracat-30.jpg", "img/seri/ihracat-31.jpg", "img/seri/ihracat-32.jpg", "img/seri/ihracat-33.jpg", "img/seri/ihracat-34.jpg", "img/seri/ihracat-35.jpg"],
    agirlik: "1.200 g/m²",
    aciklama: { tr: "Sadece ihracata özel seri üretim. Modern ve geometrik desenler. İstenilen ebat ve ölçüde konteyner bazında üretim sağlanır.", en: "Series production for export only. Modern and geometric designs. Produced in container loads in any size you need.", ar: "إنتاج متسلسل مخصص للتصدير فقط. تصاميم عصرية وهندسية. يتم الإنتاج بالحاويات وبأي مقاس تحتاجه." } },

  { kod: "AKS-010", ad: "Yapboz Halı", adEn: "Puzzle Rug", adAr: "سجاد بازل", tur: "Yapboz Halı", malzeme: "", renk: "",
    ebatlar: ["Standart ebat"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/yapboz-01.jpg", "img/seri/yapboz-02.jpg", "img/seri/yapboz-03.jpg", "img/seri/yapboz-04.jpg", "img/seri/yapboz-05.jpg", "img/seri/yapboz-06.jpg", "img/seri/yapboz-07.jpg", "img/seri/yapboz-08.jpg", "img/seri/yapboz-09.jpg", "img/seri/yapboz-10.jpg", "img/seri/yapboz-11.jpg", "img/seri/yapboz-12.jpg", "img/seri/yapboz-13.jpg", "img/seri/yapboz-14.jpg", "img/seri/yapboz-15.jpg", "img/seri/yapboz-16.jpg", "img/seri/yapboz-17.jpg", "img/seri/yapboz-18.jpg", "img/seri/yapboz-19.jpg", "img/seri/yapboz-20.jpg", "img/seri/yapboz-21.jpg", "img/seri/yapboz-22.jpg", "img/seri/yapboz-23.jpg", "img/seri/yapboz-24.jpg", "img/seri/yapboz-25.jpg", "img/seri/yapboz-26.jpg", "img/seri/yapboz-27.jpg", "img/seri/yapboz-28.jpg", "img/seri/yapboz-29.jpg", "img/seri/yapboz-30.jpg", "img/seri/yapboz-31.jpg", "img/seri/yapboz-32.jpg", "img/seri/yapboz-33.jpg", "img/seri/yapboz-34.jpg", "img/seri/yapboz-35.jpg", "img/seri/yapboz-36.jpg", "img/seri/yapboz-37.jpg"],
    agirlik: "Standart",
    aciklama: { tr: "Seri üretim, birbirine geçen yapboz parçalardan oluşan peluş halı. Tek renk ve dama desenli, çok sayıda renk seçeneği.", en: "Series production plush rug made of interlocking puzzle pieces. Solid colours and checkerboard patterns in many colour options.", ar: "سجاد قطيفة من قطع بازل متداخلة، إنتاج متسلسل. ألوان سادة وتصاميم شطرنجية بخيارات ألوان كثيرة." } },

  // Saraylı Mercan bir kalitedir; gorseller bu kalitenin desenleridir. desenli: true olunca galeride
  // her fotoğraf "Desen 1, Desen 2..." diye görünür ve seçilen desen WhatsApp mesajına eklenir.
  // Kod geçici; gerçek kodla değiştirin.
  { kod: "AKS-001", ad: "Akik Saraylı Mercan", adEn: "Akik Palace Coral", adAr: "أكيك سارايلي مرجان", tur: "Makine Halısı", malzeme: "Polyester", renk: "",
    ebatlar: ["100x200", "100x300", "160x230", "200x290", "240x340", "300x400"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/gorsel-04.webp", "img/seri/gorsel-01.webp", "img/seri/gorsel-02.webp", "img/seri/gorsel-03.webp",
      "img/seri/gorsel-05.webp", "img/seri/gorsel-06.webp", "img/seri/gorsel-07.webp", "img/seri/gorsel-08.webp",
      "img/seri/gorsel-09.webp", "img/seri/gorsel-10.webp", "img/seri/gorsel-11.webp", "img/seri/gorsel-12.webp"],
    hav: "20 lanset", agirlik: "2.300 g/m²", siklik: "420.000 nokta/m²", iplik: "Polip, Floş Polyester, Çöken",
    aciklama: { tr: "Akik seri üretim koleksiyonu. Sık dokulu, saray motifli makine halısı.", en: "Akik series production. Densely woven machine-made rug with palace motifs.", ar: "إنتاج متسلسل من مجموعة أكيك. سجاد آلي كثيف النسج بزخارف القصور." } },

  { kod: "AKS-002", ad: "1000 Tarak", adEn: "1000 Reed", adAr: "1000 مشط", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["80x80", "80x150", "80x300", "100x200", "100x300", "160x230", "200x290", "300x400"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/tarak-08.jpg", "img/seri/tarak-01.jpg", "img/seri/tarak-02.jpg", "img/seri/tarak-03.jpg",
      "img/seri/tarak-04.jpg", "img/seri/tarak-05.jpg", "img/seri/tarak-06.jpg", "img/seri/tarak-07.jpg",
      "img/seri/tarak-09.jpg", "img/seri/tarak-10.jpg", "img/seri/tarak-11.jpg", "img/seri/tarak-12.jpg"],
    agirlik: "2.500 g/m²",
    aciklama: { tr: "Seri üretim. 1000 tarak sık dokulu, klasik İran desenli makine halısı.", en: "Series production. Densely woven 1000-reed machine-made rug with classic Persian designs.", ar: "إنتاج متسلسل. سجاد آلي كثيف النسج (1000 مشط) بتصاميم فارسية كلاسيكية." } },

  { kod: "AKS-003", ad: "Kampanyalık Polyester Seri", adEn: "Campaign Polyester Series", adAr: "بوليستر العروض – إنتاج متسلسل", tur: "Makine Halısı", malzeme: "Polyester", renk: "",
    ebatlar: ["200x280", "220x300"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/kampanya-03.jpg", "img/seri/kampanya-01.jpg", "img/seri/kampanya-02.jpg",
      "img/seri/kampanya-04.jpg", "img/seri/kampanya-05.jpg"],
    agirlik: "1.300 g/m²",
    aciklama: { tr: "Kampanyalı seri üretim. Kabartma dokulu, modern çerçeve desenli polyester halı.", en: "Series production on promotion. Polyester rug with embossed texture and modern border designs.", ar: "إنتاج متسلسل بسعر العروض. سجاد بوليستر بملمس بارز وتصاميم إطارات عصرية." } },

  { kod: "AKS-004", ad: "Dijital Baskı Kaymaz Taban", adEn: "Digital Print Non-Slip", adAr: "طباعة رقمية بقاعدة مانعة للانزلاق", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["İstenilen ebatta üretim"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/dijital-03.jpg", "img/seri/dijital-01.jpg", "img/seri/dijital-02.jpg",
      "img/seri/dijital-04.jpg", "img/seri/dijital-05.jpg"],
    agirlik: "İstenilen ağırlıkta üretim", taban: "Kaymaz taban",
    aciklama: { tr: "Dijital baskı, kaymaz tabanlı halı. İstenilen tüm ebatlarda, istenilen ağırlık ve kalitede üretim sağlanır.", en: "Digital print rug with non-slip backing. Produced in any size, weight and quality you need.", ar: "سجاد بطباعة رقمية وقاعدة مانعة للانزلاق. يُنتج بأي مقاس ووزن وجودة تحتاجها." } },

  { kod: "AKS-005", ad: "Cross Dokuma", adEn: "Cross Weave", adAr: "نسيج كروس", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["200x300"], etiket: "seri", desenli: true,
    gorseller: ["video/cross-1.mp4", "img/seri/cross-01.jpg", "img/seri/cross-02.jpg", "img/seri/cross-03.jpg",
      "video/cross-2.mp4"],
    agirlik: "2.000 g/m²",
    aciklama: { tr: "Seri üretim. Cross dokuma, eskitme görünümlü klasik desenli halı.", en: "Series production. Cross-woven rug with a distressed look and classic designs.", ar: "إنتاج متسلسل. سجاد بنسيج كروس بمظهر عتيق وتصاميم كلاسيكية." } },

  { kod: "AKS-006", ad: "Kaymaz Taban Rulo", adEn: "Non-Slip Roll Carpet", adAr: "سجاد رول بقاعدة مانعة للانزلاق", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["80 cm rulo", "100 cm rulo", "120 cm rulo", "150 cm rulo", "200 cm rulo", "250 cm rulo", "300 cm rulo"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/rulo-01.jpg", "img/seri/rulo-02.jpg", "img/seri/rulo-03.jpg", "img/seri/rulo-04.jpg", "img/seri/rulo-05.jpg", "img/seri/rulo-06.jpg", "img/seri/rulo-07.jpg", "img/seri/rulo-08.jpg", "img/seri/rulo-09.jpg", "img/seri/rulo-10.jpg", "img/seri/rulo-11.jpg", "img/seri/rulo-12.jpg", "img/seri/rulo-13.jpg", "img/seri/rulo-14.jpg", "img/seri/rulo-15.jpg", "img/seri/rulo-16.jpg", "img/seri/rulo-17.jpg", "img/seri/rulo-18.jpg"],
    agirlik: "950 / 1.100 / 1.200 / 1.500 g/m²", taban: "Kaymaz taban",
    aciklama: { tr: "Seri üretim, kaymaz tabanlı rulo halı. İstenilen ölçü ve ağırlıkta üretim sağlanır.", en: "Series production non-slip roll carpet. Produced in any size and weight you need.", ar: "سجاد رول بقاعدة مانعة للانزلاق، إنتاج متسلسل. يُنتج بأي مقاس ووزن تحتاجه." } },

  { kod: "AKS-007", ad: "Polyester Seri Üretim", adEn: "Polyester Series Production", adAr: "بوليستر إنتاج متسلسل", tur: "Makine Halısı", malzeme: "Polyester", renk: "",
    ebatlar: ["İstenilen ebatta üretim"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/polyester-01.jpg", "img/seri/polyester-02.jpg", "img/seri/polyester-03.jpg", "img/seri/polyester-04.jpg", "img/seri/polyester-05.jpg", "img/seri/polyester-06.jpg", "img/seri/polyester-07.jpg", "img/seri/polyester-08.jpg", "img/seri/polyester-09.jpg", "img/seri/polyester-10.jpg", "img/seri/polyester-11.jpg", "img/seri/polyester-12.jpg"],
    agirlik: "İstenilen ağırlıkta üretim",
    aciklama: { tr: "Seri üretim polyester halı. Modern ve klasik desenlerde, istenilen ebat ve ağırlıkta üretim sağlanır.", en: "Series production polyester rug in modern and classic designs. Produced in any size and weight you need.", ar: "سجاد بوليستر بإنتاج متسلسل بتصاميم عصرية وكلاسيكية. يُنتج بأي مقاس ووزن تحتاجه." } },

  { kod: "AKS-008", ad: "Polyester Desen Kataloğu", adEn: "Polyester Design Catalogue", adAr: "كتالوج تصاميم البوليستر", tur: "Makine Halısı", malzeme: "Polyester", renk: "",
    ebatlar: ["İstenilen ebatta üretim"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/desen-01.jpg", "img/seri/desen-02.jpg", "img/seri/desen-03.jpg", "img/seri/desen-04.jpg", "img/seri/desen-05.jpg", "img/seri/desen-06.jpg", "img/seri/desen-07.jpg", "img/seri/desen-08.jpg", "img/seri/desen-09.jpg", "img/seri/desen-10.jpg", "img/seri/desen-11.jpg", "img/seri/desen-12.jpg", "img/seri/desen-13.jpg", "img/seri/desen-14.jpg", "img/seri/desen-15.jpg", "img/seri/desen-16.jpg", "img/seri/desen-17.jpg", "img/seri/desen-18.jpg", "img/seri/desen-19.jpg", "img/seri/desen-20.jpg"],
    agirlik: "2.000 g/m²",
    aciklama: { tr: "Seri üretim polyester halı. Bu desenlerden istenilen ebatta üretim sağlanır.", en: "Series production polyester rug. Any of these designs can be produced in the size you need.", ar: "سجاد بوليستر بإنتاج متسلسل. يمكن إنتاج أي من هذه التصاميم بالمقاس الذي تحتاجه." } },

  { kod: "AKS-009", ad: "İskandinav Sisal", adEn: "Scandinavian Sisal", adAr: "سيزال إسكندنافي", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["90x150", "80x300", "100x200", "100x300", "120x180", "160x230", "200x290"], etiket: "seri", desenli: true,
    gorseller: ["img/seri/iskandinav-01.jpg", "img/seri/iskandinav-02.jpg", "img/seri/iskandinav-03.jpg", "img/seri/iskandinav-04.jpg", "img/seri/iskandinav-05.jpg", "img/seri/iskandinav-06.jpg", "img/seri/iskandinav-07.jpg", "img/seri/iskandinav-08.jpg", "img/seri/iskandinav-09.jpg", "img/seri/iskandinav-10.jpg", "img/seri/iskandinav-11.jpg", "img/seri/iskandinav-12.jpg", "img/seri/iskandinav-13.jpg", "img/seri/iskandinav-14.jpg", "img/seri/iskandinav-15.jpg", "img/seri/iskandinav-16.jpg", "img/seri/iskandinav-17.jpg", "img/seri/iskandinav-18.jpg", "img/seri/iskandinav-19.jpg", "img/seri/iskandinav-20.jpg"],
    agirlik: "1.300 g/m²",
    aciklama: { tr: "Seri üretim, İskandinav tarzı kabartmalı sisal halı. İstenilen ebatta üretim sağlanır.", en: "Series production Scandinavian-style embossed sisal rug. Produced in any size you need.", ar: "سجاد سيزال بارز على الطراز الإسكندنافي، إنتاج متسلسل. يُنتج بأي مقاس تحتاجه." } },


  // SPOT HALI
  // Kod geçici; gerçek kodla değiştirin.
  { kod: "SPT-001", ad: "Klasik Tasarım Polyester", adEn: "Classic Design Polyester", adAr: "بوليستر بتصميم كلاسيكي", tur: "Makine Halısı", malzeme: "Polyester", renk: "",
    ebatlar: ["160x230", "200x290", "240x340"], etiket: "spot", desenli: true,
    gorseller: ["img/spot/klasik-03.webp", "img/spot/klasik-01.webp", "img/spot/klasik-02.webp",
      "img/spot/klasik-04.webp", "img/spot/klasik-05.webp", "img/spot/klasik-06.webp"],
    agirlik: "2.300 g/m²",
    aciklama: { tr: "Spot halı. Klasik ve modern desen seçenekleriyle polyester makine halısı.", en: "Stock rug. Polyester machine-made rug in classic and modern designs.", ar: "سجاد من المخزون. سجاد آلي من البوليستر بتصاميم كلاسيكية وعصرية." } },

  { kod: "SPT-002", ad: "Sisal", adEn: "Sisal", adAr: "سيزال", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["80x150", "80x300", "100x200", "120x180", "160x230", "200x290"], etiket: "spot", desenli: true,
    gorseller: ["img/spot/sisal-07.webp", "img/spot/sisal-01.webp", "img/spot/sisal-02.webp", "img/spot/sisal-03.webp",
      "img/spot/sisal-04.webp", "img/spot/sisal-05.webp", "img/spot/sisal-06.webp"],
    aciklama: { tr: "Spot halı. Hasır dokulu, modern ve geometrik desenli sisal görünümlü halı.", en: "Stock rug. Flat-woven sisal-look rug in modern and geometric designs.", ar: "سجاد من المخزون. سجاد مسطح النسج بمظهر السيزال وتصاميم عصرية وهندسية." } },

  { kod: "SPT-003", ad: "Kampanyalık Polyester", adEn: "Campaign Polyester", adAr: "بوليستر العروض", tur: "Makine Halısı", malzeme: "Polyester", renk: "",
    ebatlar: ["200x270"], etiket: "spot", desenli: true,
    gorseller: ["img/spot/kampanya-07.webp", "img/spot/kampanya-08.webp", "img/spot/kampanya-01.webp"],
    agirlik: "1.700 g/m²",
    aciklama: { tr: "Kampanyalı spot halı. Kabartma dokulu, modern desenli polyester halı.", en: "Stock rug on promotion. Polyester rug with embossed texture and modern designs.", ar: "سجاد من المخزون بسعر العروض. سجاد بوليستر بملمس بارز وتصاميم عصرية." } },

  { kod: "SPT-004", ad: "Loop Sisal", adEn: "Loop Sisal", adAr: "سيزال لوب", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["160x230", "200x290"], etiket: "spot", desenli: true,
    gorseller: ["img/spot/loop-04.jpg", "img/spot/loop-01.jpg", "img/spot/loop-02.jpg",
      "img/spot/loop-03.jpg", "img/spot/loop-05.jpg", "img/spot/loop-06.jpg"],
    aciklama: { tr: "Spot halı. İlmekli (loop) dokulu, kabartma desenli sisal görünümlü halı.", en: "Stock rug. Loop-woven sisal-look rug with embossed patterns.", ar: "سجاد من المخزون. سجاد بنسيج لوب بمظهر السيزال ونقوش بارزة." } },

  { kod: "SPT-005", ad: "Vintage Dizayn Cross Dokuma", adEn: "Vintage Design Cross Weave", adAr: "نسيج كروس بتصميم عتيق", tur: "Makine Halısı", malzeme: "", renk: "",
    ebatlar: ["160x230", "200x290"], etiket: "spot", desenli: true,
    gorseller: ["img/spot/vintage-03.jpg", "img/spot/vintage-01.jpg", "img/spot/vintage-02.jpg", "img/spot/vintage-04.jpg",
      "img/spot/vintage-05.jpg", "img/spot/vintage-06.jpg", "img/spot/vintage-07.jpg"],
    agirlik: "2.000 g/m²",
    aciklama: { tr: "Cross dokuma, vintage ve modern desenli, eskitme görünümlü halı.", en: "Cross-woven rug with a distressed look in vintage and modern designs.", ar: "سجاد بنسيج كروس بمظهر عتيق وتصاميم كلاسيكية وعصرية." } }
];
