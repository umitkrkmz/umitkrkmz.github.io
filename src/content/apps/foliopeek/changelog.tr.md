---
appSlug: foliopeek
docType: changelog
lang: tr
title: FolioPeek — Sürüm Notları
description: FolioPeek sürümlerindeki yenilikler ve iyileştirmeler.
lastUpdated: "2026-12-15"
---

## v2.1.0 — 2026-12-15

* **Çoklu Pencere & Sekme Koparma (`Ctrl + N`, ücretsiz):** Bir sekmeyi başlık çubuğundan aşağı sürükleyip bırakarak ikinci ekranınızda bağımsız bir pencerede açabilir (tüm kaydedilmemiş notlar, formlar, yakınlaştırma ve sayfa konumuyla), başka bir FolioPeek penceresinin sekme çubuğuna sürükleyip geri birleştirebilirsiniz. Sekme sağ tık menüsü (*Yeni pencerede aç · Diğer pencereye taşı · Diğer sekmeleri kapat · Sağdaki sekmeleri kapat · Dosya konumunu aç*), `Ctrl + N` ile yeni pencere ve çoklu pencere oturum geri yükleme eklendi.
* **Görsel İçerik Düzenleme Paketi (ücretsiz):** *Not ve yorum* menüsüne üç pratik araç eklendi: **Üzerini Kapat ve Yeniden Yaz** (*Whiteout & Replace* — sayfa arka plan rengini otomatik algılayarak hatalı tarih, tutar veya yazım hatalarını kapatıp uyumlu yazı tipiyle düzeltme), **Görsel / Kaşe Ekle** (şeffaf PNG kaşe, logo veya fotoğraf yerleştirme, 90° döndürme ve EXIF yön düzeltme/temizliği) ve **Tıklanabilir Bağlantı (`/Link`)** ekleme-kaldırma (`https://`, `http://`, `mailto:` ve belge içi sayfa atlamaları).
* **Yazıcı Tercihleri (ücretsiz):** Yazdırma penceresinde (`Ctrl + P`) seçili yazıcı sürücüsünün yerel Windows gelişmiş tercihler ekranını (*kağıt tepsisi, kenarlıksız baskı, toner tasarrufu vb.*) doğrudan açan **Yazıcı tercihleri…** düğmesi eklendi; sürücü ayarları yazdırma işine doğrudan aktarılır ve desteklemeyen sanal sürücülerde nazik bilgilendirmeye düşer.
* **Pro — Kurumsal Teslim Paketi Profilleri & Özel Kapak PDF/Görseli:** Birleştirme Tuvali’ndeki Teslim Paketi’ne birden fazla isimli kurumsal profil kaydetme ve ekip paylaşımı için `.json` dışa/içe aktarma, 3 yerleşik şablona ek olarak kurumun kendi **1 sayfalık özel PDF kapağını veya arka plan görselini (PNG/JPEG)** doğrudan ya da dinamik başlık/meta bindirmeli kullanma, yazı tipi ailesi, logo konumu ve isteğe bağlı *Belge No / Revizyon* satırları eklendi (mevcut Pro sahiplerine ücretsiz).
* **Pro — PDF Diff Kararlı Sürüm & Kalıcı Karartma/OCR Hizalaması:** Kalıcı karartma sonrası sayfa `CropBox` korunumu ve OCR metin katmanı satır/taban çizgisi hizalaması iyileştirildi; Soğan Zarı kenar temizliği, `%0 alan` gürültü filtresi ve madde işareti normalizasyonuyla **Sürüm Karşılaştırma (PDF Diff)** Beta’dan çıkarıldı.

## v2.0.0 — 2026-12-14

* **Özellik ve Komut Arama (`Ctrl + K` / `Alt + Q`, ücretsiz):** Menü çubuğundaki ince arama kutusundan her araca, sayfa numarasına, açık PDF’in içindekiler (bookmark) başlıklarına, açık sekmelere, son belgelere ve *Ayarlar* sayfalarına anında ulaşın. Aksansız Türkçe ve eş anlamlı arama, son kullanılan eylemler (anlık durum tikiyle) ve bağlama göre öneriler sunar.
* **Kişisel Dijital İmza / Bütünlük Mührü (PAdES) & Harici `.p7s` / `.p7m` / `.imz` / `.eyp` Doğrulama (ücretsiz):** *İmzala → Dijital imza / Bütünlük mührü…* ile yeni kişisel `.pfx` dijital kimliği oluşturun (2048-bit RSA + SHA-256), mevcut `.pfx`/`.p12` dosyanızı seçin veya Windows Kişisel Sertifika Deponuzu kullanın; görünmez veya görünür imza kutusuyla yeni imzalı kopya kaydedin (parola asla saklanmaz; kişisel bütünlük mührüdür, 5070 sayılı Kanun kapsamındaki resmi NES yerine geçmez). Farklı klasördeki harici `.p7s`/`.imz`/`.p7m` imzalarını doğrulayın; zarf `.p7m`/`.imz` dosyalarını ve kamu/EBYS **`.eyp`** paketlerini (ekler, seri imzalar ve gömülü RFC 3161 zaman damgası dâhil) sürükle-bırakla veya *Dosya* menüsünden çevrimdışı açıp doğrulayın.
* **3 Adımlı İlk Kullanım Turu & Yerleşik Çevrimdışı Kullanım Kılavuzu (`F1`, ücretsiz):** Yeni kurulumlarda rahatsız etmeyen 3 adımlı görsel tur (*Yardım* ve *Ayarlar → Genel*’den her zaman yeniden başlatılabilir) ve 6 kategorili, canlı aramalı çevrimdışı Kullanım Kılavuzu (`F1`) eklendi.
* **Pro — Sürüm Karşılaştırma (*PDF Diff · Beta*):** İki PDF sürümünü akıllı sayfa eşleştirmeyle (araya eklenen/silinen sayfaları hizalayarak) **Yan Yana** veya **Soğan Zarı** görünümünde karşılaştırın; kelime ve görsel farkları tüm belge ya da yalnızca bulunduğunuz sayfa bazında inceleyin (mevcut Pro sahiplerine ücretsiz).
* **Pro — Toplu İşlem (*Batch Workflow*):** Onlarca PDF’ye tek kuyrukta üstveri temizleme, filigran, kesintisiz sürekli Bates numaralandırma, AES parola koruması, sıkıştırma, vektör düzleştirme veya OCR uygulayın; asıl dosyalar asla değiştirilmez.
* **Pro — Teslim Paketi Özelleştirme & Eko Baskı:** Birleştirme Tuvali’ndeki Teslim Paketi’ne 3 kapak şablonu, kurum logosu, özel üst etiket ve vurgu rengi (`#RRGGBB`), tıklayınca büyütülebilen canlı kapak önizlemesi, kaynak belgelerin 1. düzey yer imlerini içeren tıklanabilir İçindekiler, `.folioboard` proje hatırlaması ve mürekkep tasarruflu **Eko Baskı** modu eklendi.
* **Arayüz, Karartma ve Güvenlik İyileştirmeleri:** Genişliği sürüklenerek ayarlanabilir sol kenar çubuğu, yer imi paneli kırpılma düzeltmesi, karartma sonrası OCR metin hizalaması ve tek-örnek IPC / dış bağlantı / `.eyp` / PDF `/ByteRange` güvenlik sertleştirmeleri yapıldı.

## v1.9.0 — 2026-12-10

* **İnceleme şekilleri, belirtme kutusu (callout), damgalar ve biçimlendirilebilir metin notları:** Dikdörtgen (`/Square`), daire (`/Circle`), çizgi ve ok (`/Line`), belirtme çizgili metin (`/FreeTextCallout`) ve hazır/dinamik tarihli damgalar (`/Stamp` — *Onaylandı, Taslak, Gizli, İncelendi, Kopya*; bağımsız tarih/saat/yazar anahtarları ve özel alt satır düzenleme) ekleyin. Metin notlarında yazı boyutu, metin rengi, dolgu (şeffaf dahil) ve çerçeve seçin; tüm öğeler **F6 Yorumlar** panelinde listelenir.
* **Paylaşım için vektör düzleştirme (*Flatten Copy*):** *Dosya → Paylaşım için düzleştir…* (veya *Sayfa* menüsü) ile form alanlarını, vurguları, çizimleri, şekilleri, metin notlarını ve damgaları metin aranabilirliğini, bağlantıları ve içindekileri koruyarak sayfa içeriğine vektör olarak gömüp salt okunur yeni bir PDF kopyası kaydedin (isteğe bağlı yapışkan yorum ve yanıt temizliğiyle; asıl dosya değişmez).
* **İçindekiler (Bookmark) düzenleyici (ücretsiz):** Sol kenar çubuğundan (yer imi olmayan PDF’lerde *Görünüm → İçindekiler* ile açarak) geçerli sayfaya yer imi ve alt başlık ekleyin, yeniden adlandırın, hedef sayfayı güncelleyin, yukarı/aşağı taşıyın, girintileyin/dışarı çıkarın veya silin (`Ctrl + Z / Y` destekli).
* **Pro — Gizlilik Röntgeni (*Privacy X-Ray* / Göndermeden Önce Kontrol):** PDF’yi paylaşmadan önce %100 çevrimdışı tarayarak **siyah kutu veya uygulanmamış `/Redact` altında kalmış seçilebilir gizli metinleri (sahte karartma riski)**, gömülü JavaScript/otomatik eylemleri, gizli meta veri/XMP/`/PieceInfo` kayıtlarını, belge ve sayfa eklerini, yapışkan yorumları ve düzenlenebilir form alanlarını görün; tek tıkla doğrulanmış **temiz teslim kopyası** oluşturun.
* **Pro — Bates numaralandırma:** *Filigran, sayfa numarası ve Bates* penceresinde önek, başlangıç numarası, sıfır doldurma (`4–8` basamak), sonek, 6 kenar konumu ve özel sayfa aralığıyla ardışık Bates damgaları ekleyin; büyütülebilir canlı önizlemeyle köşeleri netçe kontrol edin.

## v1.8.0 — 2026-12-09

* **Birleştirme tuvali projeleri (`.folioboard`):** Tuvaldeki kaynak PDF’leri, deste sırasını, seçili sayfaları ve döndürmeleri yerel proje dosyası olarak kaydedip daha sonra kaldığınız yerden devam edin (parolalar asla diske yazılmaz). Taşınan veya eksik kaynak dosyaları tek tıkla yeniden bağlayın (aynı klasördeki kardeş dosyalar otomatik eşleştirilir).
* **Boş sayfa ekleme, kayıpsız kırpma (`CropBox`) ve otomatik PDF bölme:** Geçerli sayfa boyutuna uyumlu veya A4/Letter (Dikey/Yatay) boş sayfalar ekleyin (`Ctrl + Z / Y` destekli). 8 tutamaçlı görsel önizleme ve mm girişiyle sayfaları kayıpsız kırpın, dilediğiniz zaman tek tıkla sıfırlayın. Belgeyi her *N* sayfada bir, üst düzey içindekiler (bookmark) başlıklarına göre veya özel sayfa aralıklarıyla (`1-3; 4-8; 9-`) otomatik çoklu PDF’lere bölün.
* **Klasörde çevrimdışı PDF arama (`Ctrl + Shift + F`) ve sekme sürükle-sıralama:** Seçtiğiniz klasör ve alt klasörlerdeki PDF metinleri ile yorum/yanıtlarında çevrimdışı arayın; bir sonuca tıkladığınızda ilgili PDF sekmede açılıp eşleşen metin parlatılır. Açık PDF sekmelerini tarayıcılardaki gibi tutup sağa/sola sürükleyerek sıralayın.
* **Pro — Teslim paketi (Birleştirme Tuvali 2.0):** Tuvaldeki bağlı belgeleri isteğe bağlı kapak sayfası, 20+ bölümde otomatik sayfalanan tıklanabilir `/GoTo` içindekiler tablosu, kaynak yer imlerini koruyan hiyerarşik PDF yer imleri ve isteğe bağlı bölüm ayırıcı/sayfa numaralarıyla tek teslim PDF’sine dönüştürün.
* **Pro — Portal boyutuna sığdır (hedef MB sıkıştırma ve maks. MB bölme):** `1 / 2 / 5 / 10 MB` veya özel hedef boyut belirleyin; isteğinize göre uyarlanabilir (en yüksek okunabilir kalite + PowerPoint/Word `/ICCBased` görsel desteği) veya **yalnızca kayıpsız** modu seçin. Tek dosya hedefe sığmazsa tek tıkla her parçası hedefin altında olacak şekilde otomatik bölün.

## v1.7.0 — 2026-12-09

* **Belge ekleri paneli (`/Names/EmbeddedFiles`):** PDF kataloğuna gömülü dosyaları ve sayfa eklerini sol kenar çubuğundaki birleşik **Ekler** sekmesinde görün; tek tıkla farklı kaydedin, yeni belge eki ekleyin veya kaldırın.
* **Çevrimdışı dijital imza doğrulama (gömülü PAdES + harici `.pdf.p7s`):** E-imzalı PDF’lerde veya aynı klasörde eşlik eden ayrık `.pdf.p7s` (CAdES/PKCS#7) imza dosyalarında imzalayanı, sertifika vereni, imza tarihini ve belge bütünlüğünü internete bağlanmadan doğrulayın; tek tıkla Windows’un yerel sertifika penceresini açın.
* **Tam ekran, bölünmüş görünüm ve okuma konforu:** **Tam ekran (`F11`)**, **Sayfaya sığdır (`Ctrl + 9`)**, belgeyi değiştirmeden **geçici görünüm döndürme (`Ctrl + Shift + + / -`)** ve aynı belgede üst/alt ya da yan yana bağımsız kaydırılabilir **bölünmüş görünüm (Split View)**.
* **Form ve imza tamamlama:** Açılır liste (**ComboBox**) ve seçim listesi (**ListBox**) AcroForm alanları, **Paraf (Initials)**, hızlı Doldur & İmzala sembolleri (`✓ ✕ • ○`) ve isteğe bağlı (varsayılan kapalı) Windows DPAPI şifreli yerel imza kasası.
* **İç bağlantı canlı önizleme ve masaüstüne sayfa çekme:** Belge içi bağlantıların (`/GoTo`, `/Dest`) üzerine gelince hedef sayfanın ilgili bölümünü yerel olarak anında önizleyin (*Ayarlar → Okuma* altından kapatılabilir; web bağlantılarında çalışmaz). Sol kenar çubuğundan tek veya çoklu seçilen sayfaları doğrudan Masaüstüne, klasöre veya mesajlaşma/e-posta uygulamalarına sürükleyip bırakarak anında temiz PDF dosyası oluşturun.

## v1.6.0 — 2026-12-08

* **Vurgulara ve işaretlere bağlı yorumlar:** Adobe Acrobat Reader veya diğer PDF okuyucularda vurgu, altı çizili, üstü çizili, dalgalı çizgi, şekil, çizim veya damgalara eklenen yorumları okuyun ve düzenleyin; FolioPeek’teki vurgulara da yorum ekleyin.
* **Tüm Yorumlar paneli (`F6`):** Belgedeki tüm yorum, işaret, düzeltme önerisi ve ekleri sayfaya göre gruplanmış sağ yan panelde görün; arayın, filtreleyin, sıralayın, tek tıkla ilgili yere atlayıp parlatın veya çift tıkla açın.
* **Yorum yanıtları ve inceleme durumu:** Yorumlara yanıt yazın, mevcut yanıt zincirlerini okuyun ve **Tamamlandı**, **Kabul edildi**, **Reddedildi** ya da **İptal edildi** durumu atayın.
* **Altı çizili, üstü çizili ve hızlı seçim çubuğu:** Metin seçtiğinizde hemen üstte açılan mini araç çubuğuyla tek tıkla vurgulayın, altını/üstünü çizin, vurgulayarak yorum ekleyin veya kopyalayın.
* **Fareyle önizleme ve tek tıkla inceleme özeti:** Sayfadaki yorum, düzeltme işareti ve eklerin üzerine fareyle gelince içeriğini anında önizleyin. Panel başlığından tüm yorum, alıntı ve yanıtları temiz Markdown veya metin özeti olarak panoya kopyalayın ya da dışa aktarın.

## v1.5.1 — 2026-12-07

* **PDF yorumları:** Dosyaya gömülü simgeli yorumları tıklayarak okuyun. Yorum ekleyin, metnini düzenleyin, simgeyi aynı sayfada sürükleyin veya yorumu silin. Mevcut simge rengi korunur; **Görünüm** menüsünden rengi ve simgeyi seçebilirsiniz.
* **Metin notları ve düzeltme önerileri:** **Not ve yorum** menüsünden sayfaya görünür bir metin notu ekleyin; not kutusu metne göre boyutlanır. **Seçili metni değiştir** ve **Metin ekle** önerileri PDF açıklaması olarak kaydedilir; öneriyi silince ona bağlı işaret de kalkar ve sayfanın asıl metni korunur.
* **Sayfaya dosya ekleme:** Dosyayı PDF sayfasına iliştirin. Ek simgesine tıklayıp **Farklı kaydet** ile bir kopyasını alın veya eki sağ tık menüsünden PDF’den kaldırın.
* **Kaydedilmemiş değişiklikler:** FolioPeek’in temasıyla gösterilen uyarı, sekme kapatırken dosya adını ve uygulamadan çıkarken kaydedilmemiş belge sayısını gösterir.

## v1.5.0 — 2026-12-07

* **Sesli okuma (ücretsiz):** Geçerli sayfayı veya seçili metni Windows’un yüklü sesleriyle çevrimdışı dinleyin. Okunan kelimeyi ekranda takip edin, oynatmayı duraklatın ve hızı veya ses yüksekliğini ayarlayın.
* **Seçili alanda yazı tanıma (Pro):** PDF sayfasında bir alanı işaretleyin. Tanınan metni panoya kopyalayın veya **Notlarım**’a kaydedin.
* **PDF sıkıştırma (Pro):** **Kaliteyi koru**, **Dengeli** veya **En küçük dosya** ayarını seçin. Boyutları karşılaştırın ve dosya küçüldüyse sonucu ayrı bir kopya olarak kaydedin.

## v1.4.0 — 2026-12-04

* **Kalem ve silgi:** Kalem rengini, kalınlığını ve ucunu (yuvarlak veya düz) seçebilirsiniz. Silgi, FolioPeek çizgisinin tamamını ya da ayarladığınız boyuttaki alanı siler; PDF’yi kaydedip yeniden açtığınızda da çizimleri düzenleyebilirsiniz. Geri alınmış bir işlem varken çizim çubuğunda **Yinele** görünür.
* **Arama ve sonuçlara gitme:** Tek PDF açıkken sade arama kutusu, iki veya daha fazla PDF açıkken kapsam seçici görünür. Ok tuşlarıyla veya sonuç listesine tıklayarak eşleşen metne gidebilirsiniz; tüm belgelerde ararken tek PDF kalırsa arama metni korunur ve kalan belgede devam eder.
* **Yan yana okuma:** *Görünüm → Sayfa düzeni* menüsünde iki sayfayı yan yana açabilir ve kapağı tek gösterebilirsiniz. Otomatik düzen, sıraya sığan sayfa sayısını yakınlaştırmaya ve pencere genişliğine göre değiştirirken okuduğunuz sayfayı görünürde tutar.

## v1.3.0 — 2026-12-03

* **Açık PDF’lerde arama:** `Ctrl + F` veya büyüteçle aramayı açın; **Bu belge** ve **Açık olan tüm belgeler** seçenekleri arasında geçiş yapın. Sonuçlarda dosya adı, sayfa numarası ve kısa bir metin parçası görünür; bir sonucu seçtiğinizde ilgili sekmeye ve sayfaya gidilir.
* **Bağlantı onay penceresi:** Web bağlantılarında hedef alan adı kalın, tam adres kopyalanabilir olarak gösterilir; e-posta bağlantılarında varsayılan e-posta uygulamasında yeni bir ileti açılacağı belirtilir. Pencere açık ve koyu temaya uyar, varsayılan seçim **Vazgeç** olur.

## v1.2.1 — 2026-12-01

* **Görsellerden PDF:** Görseldeki yazıyı seçilebilir, kopyalanabilir ve aranabilir hâle getirebilirsiniz (Windows’ta yüklü bir yazı tanıma dili gerekir). Pro’da taranmış PDF’ye eklenen metin katmanı görünmez kalır ve görseldeki yazıyla hizalanır.
* **Birleştirme tuvali:** Desteleri satırlara dizer; **Çıktı sırası** panelinde dosya adına göre arayabilir, desteleri taşıyabilir ve çıktıdaki sayfa aralıklarını görebilirsiniz. Birleştirmeye eklenemeyen dosyalar listelenir ve okunabilenlerle devam edebilirsiniz.
* **Metin seçimi ve kalıcı karartma:** Seçim kısa sembollere daha hassas hizalanır, **Seçili metni karart** seçimdeki sayıları da kapsar ve karartılan alanın dışındaki bağlantılar tıklanabilir kalır.
* **Renk geçişli arka planlar:** Bazı PDF’lerde eksik görünen renk geçişli arka planlar düzeltildi.
* **Hata günlüğü:** Yerel hata günlüğü artık *Ayarlar → Genel* bölümünden doğrudan açılabiliyor.

## v1.2.0 — 2026-11-24

* **Notlarım (alıntı eklemek Pro’da):** Seçili metne veya bir vurguya sağ tıklayıp *Notlarıma kaydet* diyerek alıntıları dosya ve sayfa bilgisiyle tek bir yerel not defterinde toplayabilirsiniz (`Ctrl + Shift + N`, *Araçlar* menüsü veya giriş ekranı kartı). Belgeye göre gruplu, aranabilir, her alıntıya kendi yorumunuzu ekleyebilirsiniz; **Sayfaya git** belgeyi açıp alıntıyı birkaç saniye parlatır. Markdown (`.md`) / TXT (`.txt`) dışa aktarılır. Kaydedilmiş notları okumak, açmak, silmek ve dışa aktarmak her zaman ücretsizdir; veriler yalnızca bu bilgisayarda tutulur.
* **Web’de ara (ücretsiz):** Seçili metne sağ tık → *Bing ile ara: "…"* (arama motoru *Ayarlar → Okuma* bölümünden Bing, Google veya DuckDuckGo olarak seçilebilir). Aramayı tarayıcınız yapar; FolioPeek yine internete bağlanmaz.
* **Vurgu sağ tık menüsü:** Bir vurguya sağ tıklamak artık vurguyu hemen silmez; *Vurguyu sil* ve *Notlarıma kaydet* seçenekli menüyü açar.
* **Değerlendirme penceresi:** Birkaç işi başarıyla bitirdikten sonra Microsoft Store’un değerlendirme penceresi bir kez gösterilebilir; bir daha sorulmaz.

## v1.1.0 — 2026-11-24

### Yeni yazdırma penceresi (`Ctrl + P`, ücretsiz)

* **Canlı önizleme:** Önizlemede ne görüyorsanız kağıda o basılır; fare tekerleğiyle kaydırılabilir, yakınlaştırılabilir ve sığınca iki kağıt yan yana gösterilir.
* **Yazıcı durumu ve akıllı sayfa seçimi:** Yazıcının güncel durumu (*hazır*, *çevrimdışı*, *dikkat istiyor*) gösterilir; *bu sayfa* seçeneği önizlemede görüntülenen sayfayı izler.
* **Otomatik yön ve renk:** Her sayfa kendi yönüyle kağıda oturtulur; kopya, harmanlama ve renkli/siyah-beyaz seçenekleri doğrudan elinizin altındadır.
* **Kolay iki taraflı baskı:** *Kitap gibi* ya da *Takvim gibi* olarak seçilir; kağıdın hangi kenarından döneceğini FolioPeek otomatik belirler.
* **Daha fazla ayar:** Kağıt boyutu ve türü, baskı kalitesi, yaprak başına 1–2–4–6–9 sayfa, gerçek boyut / kağıda sığdır / özel ölçek, kenar boşluğu, notlar, ters sıra ve kağıda tarih/saat ekleme.
* **Yazıcı başına hatırlama:** Seçimleriniz her yazıcı için ayrı saklanır. Windows’un kendi yazdırma penceresi `Ctrl + Shift + P` ile hâlâ bir tık uzaktadır.

## v1.0.1 — 2026-11-23

* **Yardım ve destek bağlantısı:** *Yardım → Destek ve sorun bildirme* artık GitHub girişi gerektirmeden okunabilen [yardım ve destek sayfasını](https://github.com/umitkrkmz/FolioPeek/blob/main/SUPPORT.md) açar.
* **Uygulamayı değerlendir:** *Yardım* menüsüne ve *Ayarlar → Hakkında* bölümüne eklendi; Microsoft Store değerlendirme sayfasını açar (bağlanan Microsoft Store’dur, FolioPeek yine internete bağlanmaz).
* **FolioPeek Pro:** Microsoft Store’da tek seferlik satın alma olarak sunulur; başka bir bilgisayarda veya yeniden kurulumda *Satın alımı geri yükle* ile etkinleştirilir.

## v1.0.0 — 2026-11-20

Microsoft Store’daki ilk sürüm.

### Ücretsiz özellikler

* Sekmelerle hızlı okuma, içindekiler, `Ctrl + F` ile arama; **Özgün**, **Koyu** ve **Sepya** okuma modları.
* Vurgulama, serbest çizim ve metin notu (gerçek PDF notu olarak kaydedilir); her adım `Ctrl + Z` ile geri alınır.
* Form doldurma; çizilen, yazılan ya da görselden imza; bugünün tarihi ve kısa metin ekleme.
* İki birleştirme yolu: klasik liste ve sayfaları sürükleyip sırayı kablolarla kurduğunuz görsel birleştirme tuvali (içindekiler, bağlantılar, formlar ve notlar korunur).
* Sayfa düzenleme: döndürme, sıralama, silme, ayırma, başka PDF’lerden sayfa ekleme.
* Görsellerden PDF oluşturma ve PDF sayfalarını PNG / JPEG (150 veya 300 DPI) olarak kaydetme.
* Belge özellikleri (`Ctrl + D`), yazdırma, açık ve koyu tema, Türkçe ve İngilizce arayüz.

### Pro (tek seferlik)

* Denetlenen kalıcı karartma.
* Windows’un kendi yazı tanımasıyla çevrimdışı OCR ve aranabilir PDF oluşturma.
* Parola koruması (AES-128), gizli meta verileri temizleme ve düzenleme.
* Filigran, sayfa numarası, üst ve alt bilgi.

### Gizlilik

* İnternete hiç bağlanmaz; uygulama paketinde ağ erişim izni, hesap, reklam ve telemetri bulunmaz.
