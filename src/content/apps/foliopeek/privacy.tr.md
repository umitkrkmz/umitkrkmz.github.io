---
appSlug: foliopeek
docType: privacy
lang: tr
title: FolioPeek — Gizlilik Politikası
description: FolioPeek tamamen çevrimdışı çalışır; ağ izni, hesap, reklam veya telemetri içermez.
lastUpdated: "2026-12-09"
---

## Kısaca

* Hesap veya oturum açma gerekmez.
* Reklam, izleme, analiz veya telemetri yoktur.
* Geliştiricinin işlettiği hiçbir sunucu yoktur.
* FolioPeek **internete hiç çıkmaz**; uygulama paketinde ağ erişim yetkisi (`internetClient`) bulunmaz.

## Belgeleriniz

* Açtığınız PDF’ler yalnızca bilgisayarınızda, Windows’un kendi PDF ve yazı tanıma bileşenleriyle ve uygulamanın içindeki kütüphanelerle işlenir. FolioPeek belgelerinizi sunucuya yüklemez.
* Siz kaydetmedikçe açık dosyada değişiklik yapılmaz. Kaydettiğiniz ya da dışa aktardığınız dosyalar yalnızca sizin seçtiğiniz yere yazılır. Kayıt sırasında veri kaybını önlemek için önce geçici bir dosya yazılır, doğrulandıktan sonra hedef dosyayla değiştirilir.
* **İmza ve isteğe bağlı imza kasası:** Varsayılan olarak oluşturduğunuz imza diske kaydedilmez; yalnızca uygulama açıkken bellekte tutulur (*Son imzayı kullan*) ve uygulamayı kapatınca silinir. İsterseniz imza penceresindeki *"Bu bilgisayarda sakla (şifreli)"* kutusunu işaretleyerek imzalarınızı yalnızca bu bilgisayarda Windows Veri Koruma API’si (DPAPI) ile şifreli olarak saklayabilirsiniz (`signatures.dat`). Kayıtlı imzaları dilediğiniz zaman İmza penceresinden veya *Ayarlar → Notlar* bölümünden tek tıkla silebilirsiniz. İmza, siz bir belgeye yerleştirip kaydettiğinizde o belgenin parçası olur.
* **Not yazarı:** Ayarlar’a bir ad yazarsanız, eklediğiniz notlara ve PDF yorumlarına yazar olarak bu ad yazılır ve kaydettiğiniz belgeyle birlikte gider. Boş bırakabilirsiniz.
* **Kalem çizimleri:** PDF’yi kaydettiğinizde o dosyaya düzenlenebilir açıklamalar olarak yazılır.
* **PDF yorumları ve düzeltme önerileri:** Kaydettiğiniz PDF’nin içine yazılır. Belgeyi paylaştığınızda bu açıklamalar da belgeyle birlikte gider.
* **Belge ve sayfa ekleri:** Sayfaya veya belgeye (`/EmbeddedFiles`) iliştirdiğiniz dosyalar kaydettiğiniz PDF’ye gömülür. Bir ekin kopyası yalnızca **Farklı kaydet** ile seçtiğiniz konuma yazılır.
* **Çevrimdışı dijital imza doğrulama:** Gömülü PAdES imzaları ve aynı klasördeki harici `.pdf.p7s` imza dosyaları tamamen bu bilgisayarda doğrulanır; sertifika iptal listesi (CRL/OCSP) için internete bağlanılmaz. İsteğinizle Windows’un yerel sertifika penceresi açılabilir.
* **İç bağlantı canlı önizleme:** Yalnızca aynı PDF içindeki dahili bağlantıların (`/GoTo`, `/Dest`) hedef sayfası yerel olarak önizlenir; web bağlantılarında önizleme veya ağ isteği asla yapılmaz. Bu özellik *Ayarlar → Okuma* altından kapatılabilir.
* **Masaüstüne sayfa çekme:** Sol panelden bir veya daha fazla sayfayı FolioPeek dışındaki bir uygulamaya veya klasöre sürüklediğinizde yalnızca hedef uygulama dosyayı istediğinde Windows geçici klasöründe (`%TEMP%\FolioPeek-DragOut`) geçici bir PDF oluşturulur ve uygulama kapanırken (veya en geç 1 saat sonra sonraki açılışta) temizlenir.
* **Belge özellikleri:** Başlık, yazar gibi bilgiler belgenin kendisinden okunur. Pro ile düzenlediğiniz ya da temizlediğiniz bilgiler yalnızca sizin kaydettiğiniz yeni dosyaya yazılır.
* **Pano:** *Kopyala* dediğinizde seçili metin ya da alan yalnızca Windows panosuna yazılır.
* **Yazı tanıma:** Bilgisayarınızda, Windows’ta yüklü dil paketleriyle çalışır. Görsellerden PDF oluştururken yazı tanımayı açtığınızda veya taranmış bir PDF’yi aranabilir yaptığınızda, tanınan yazı seçtiğiniz çıktı dosyasına görünmez bir metin katmanı olarak eklenir. Yüklü dilleri FolioPeek ayarlarından kontrol edebilir ve eksik dilleri Windows ayarlarından ekleyebilirsiniz.
* **Seçili alanda tanınan metin:** Uygulamadaki sonuç penceresinde gösterilir. Metni Windows panosuna kopyalayabilir veya bu bilgisayardaki Notlarım’a kaydedebilirsiniz.
* **Sesli okuma:** Sayfa metnini veya seçtiğiniz metni Windows’ta yüklü seslerle bu bilgisayarda işler. Metin ve üretilen ses oynatma için bellekte tutulur.
* **PDF sıkıştırma ve hedef MB bölme:** Sonuç boyut karşılaştırması için bellekte hazırlanır. **Kopyayı kaydet…** veya hedef MB’ye göre bölme seçildiğinde çıktı yalnızca seçtiğiniz konuma yeni dosya(lar) olarak yazılır; bölme sırasında kullanılan geçici sıkıştırma dosyası işlem sonunda silinir.
* **Birleştirme tuvali projeleri (`.folioboard`):** Kaydettiğiniz `.folioboard` proje dosyaları yalnızca seçtiğiniz konuma yazılır; kaynak PDF yollarını, deste düzenini ve döndürmeleri içerir, belge parolalarını asla kaydetmez.
* **PDF içinde ve klasörde arama:** `Ctrl + F` (açık PDF’ler) ve `Ctrl + Shift + F` (seçili klasör ve alt klasörlerdeki PDF metin ve yorumları) tamamen bu bilgisayarda, salt okunur ve çevrimdışı çalışır; arama metinleri ve sonuçlar yalnızca oturum boyunca bellekte tutulur.
* **Web’de ara:** Seçili metne sağ tıklayıp *Bing / Google / DuckDuckGo ile ara*’yı seçtiğinizde, seçili metnin başı (en fazla 200 karakter) arama adresine yazılıp varsayılan tarayıcınızda açılır. Aramayı yalnızca siz tıkladığınızda tarayıcınız ve seçtiğiniz arama motoru yapar; FolioPeek’in kendisi yine internete bağlanmaz.
* **Notlarım:** *Notlarıma kaydet* ile kaydettiğiniz alıntılar, dosya yolu, sayfa numarası ve yorumlarınız yalnızca bu bilgisayarda tutulur. Dışa aktardığınızda yalnızca sizin seçtiğiniz dosyaya yazılır.

## Bilgisayarınızda tutulanlar

Hepsi `%LOCALAPPDATA%\FolioPeek` klasöründe, yalnızca bu bilgisayardadır:

* **`settings.json` — ayarlar:** Dil, tema ve vurgu rengi, okuma modu, yakınlaştırma, iç bağlantı önizleme tercihi, not renkleri, not yazarı adı, arama motoru tercihi, kalem rengi, kalınlığı ve ucu ile silgi modu ve boyutu bu dosyada tutulur. Sesli okuma için seçtiğiniz Windows sesi, okuma hızı ve ses yüksekliği de burada saklanır. Son açılan belgelerin yolları, açılma zamanları ve uygulama kapanırken açık olan sekmelerin dosya yolları da burada saklanır; sekmeleri yeniden açmayı ve kaldığınız sayfanın hatırlanmasını Ayarlar’dan yönetebilirsiniz. Mağaza değerlendirmesinin bir kez sorulabilmesi için başarılı işlem sayısını ve sorulup sorulmadığını tutan küçük bir sayaç vardır.
* **`license.dat` — Pro lisans önbelleği:** Pro eklentisini satın aldıysanız, uygulamanın çevrimdışı da Pro olarak açılabilmesi için lisans durumu Windows Veri Koruma API’si (DPAPI) ile şifrelenerek saklanır.
* **`signatures.dat` — isteğe bağlı kayıtlı imzalar (varsayılan olarak yoktur):** Yalnızca imza penceresinde *"Bu bilgisayarda sakla (şifreli)"* seçeneğini işaretlerseniz oluşturulur; kayıtlı imza ve paraflarınız yalnızca mevcut Windows kullanıcınız için DPAPI ile şifrelenerek saklanır. İmza penceresinden veya *Ayarlar → Notlar* bölümünden tek tıkla sildiğinizde dosya kaldırılır.
* **`notebook.json` — Notlarım:** Kaydettiğiniz alıntılar, yorumlarınız, alıntının geldiği dosyanın yolu ve sayfası. Notlarım penceresinden tek tek silebilirsiniz.
* **`error.log` — hata günlüğü:** Beklenmeyen hataların teknik ayrıntılarını tutar ve belge içeriğini kaydetmez. Günlüğü *Ayarlar → Genel* bölümünden açabilirsiniz.

Son açılanlar listesini Ayarlar’dan temizleyebilirsiniz. Microsoft Store sürümünde bu klasör uygulamaya özeldir ve uygulamayı kaldırdığınızda Windows tarafından silinir.

## Uygulama içi satın alma

Tek seferlik **Pro** eklentisinin satın alınması tamamen Microsoft Store üzerinden yapılır. Ödeme ve kart bilgileriniz geliştiriciyle paylaşılmaz. FolioPeek, Windows’un Store bileşeninden yalnızca Pro eklentisinin fiyatını ve sizde etkin olup olmadığını sorar.

## Bağlantılar

Birkaç işi başarıyla bitirdikten sonra FolioPeek, Microsoft Store’un kendi değerlendirme penceresini bir kez gösterebilir; bu pencereyi ve gönderdiğiniz puanı Microsoft Store yönetir. Uygulama içindeki gizlilik politikası ve hata bildirimi bağlantıları varsayılan tarayıcınızda, Windows ayarları bağlantıları Windows Ayarları’nda açılır. Bir PDF’in içindeki web bağlantısına tıkladığınızda (ayarınıza göre önce sorularak) tarayıcınızda açılır. Bir PDF’deki e-posta bağlantısını açarsanız bağlantı Windows’un varsayılan e-posta uygulamasına iletilir. Dış sayfalar ve hizmetler kendi gizlilik politikalarına tabidir.

## Paylaşım ve çocuklar

FolioPeek, geliştiriciye belge içeriği veya kişisel veri göndermez. Yukarıda açıklanan web araması, bağlantılar ve Mağaza işlemleri ilgili uygulama veya hizmet üzerinden gerçekleşir. 13 yaş altındaki çocuklar dâhil kimseden kişisel veri toplamaz.

## Değişiklikler ve iletişim

Bu politika, yeni bir yetki ya da veri işleme eklendiğinde güncellenir ve en üstteki tarih yenilenir. Sorularınız için [zeynelumitkorkmaz@gmail.com](mailto:zeynelumitkorkmaz@gmail.com?subject=FolioPeek) adresine e-posta gönderebilir ya da [GitHub Issues](https://github.com/umitkrkmz/FolioPeek/issues) sayfasını kullanabilirsiniz. Yardım ve sık sorulanlar: [Destek sayfası](/apps/foliopeek/support/).
