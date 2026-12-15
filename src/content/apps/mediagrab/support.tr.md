---
appSlug: mediagrab
docType: support
lang: tr
title: MediaGrab — Destek ve Sorun Giderme
description: MediaGrab arşiv durumu, iletişim kanalları, başlarken rehberi, eski Microsoft Store sürümü yedekleme notları ve sorun giderme adımları.
lastUpdated: "2026-12-15"
---

## Bize ulaşın

Bu açık kaynak sürümün aktif geliştirmesi ve Microsoft Store dağıtımı 15 Aralık 2026’da sona erdi; GitHub deposu salt okunur arşiv durumundadır (yeni sorun kaydı açılamaz). Mevcut `v2.5.5` Windows kurulum dosyası (`MediaGrabSetup.exe`) ve Docker imajı [GitHub Releases](https://github.com/umitkrkmz/mediagrab/releases/tag/v2.5.5) üzerinden ücretsiz kullanılabilir. Uygulama içindeki *Ayarlar → Geri Bildirim → Yardım ve Destek* düğmesi ve *Hakkında* sayfası [GitHub destek sayfasına (`SUPPORT.md`)](https://github.com/umitkrkmz/mediagrab/blob/master/SUPPORT.md) bağlanır.

| Konu | Kanal |
|---|---|
| İletişim | E-posta: [zeynelumitkorkmaz@gmail.com](mailto:zeynelumitkorkmaz@gmail.com?subject=MediaGrab) |
| Önceki sorun bildirimleri | [GitHub sorun arşivi](https://github.com/umitkrkmz/mediagrab/issues) (salt okunur) |
| Güvenlik açığı | Herkese açık kayıt açmadan doğrudan e-posta ile bildirin |

Yazarken *Ayarlar → Geri Bildirim → **Tanılama bilgisini kopyala*** çıktısını (MediaGrab, `yt-dlp` ve Windows sürümleri ile kurulum türü; dosya yolu, IP adresi veya çerez içermez), ne yaptığınızı, varsa ekran görüntüsünü ve sorun tek bir videodaysa bağlantısını eklemeniz çözümü hızlandırır. **Çerez dosyanızı (`cookies.txt`) asla göndermeyin;** hesabınıza erişim sağlar.

## Başlarken ve indirme

* **Açmak:** MediaGrab’ı Başlat menüsünden açın; ayrı bir pencere yerine varsayılan tarayıcınızda `http://127.0.0.1:8420` adresinde açılır.
* **Bildirim alanı:** Çalışırken saatin yanında mavi **M** simgesi durur (Windows 11’de `^` altında olabilir). Tıklamak sayfayı yeniden açar; sağ tık → **MediaGrab’ı kapat** uygulamayı kapatır. Tarayıcı sekmesini kapatmak uygulamayı kapatmaz.
* **İndirme ve dosyalar:** Ana sayfadaki kutuya bağlantıyı yapıştırın (1700’den fazla site desteklenir); **En İyi Ses** / **En İyi Video** veya belirli bir kalite, altyazı ve transkript seçin. Dosyalar varsayılan olarak `İndirilenler\MediaGrab` altında kanal klasörlerine kaydedilir (*Ayarlar → İndirme Ayarları*’ndan değiştirilebilir).
* **Telefondan kullanım:** *Ayarlar → Uzaktan Erişim* bölümünden bir şifre belirleyip yerel ağ erişimini açın ve aynı Wi-Fi ağındaki telefonunuzla QR kodu okutun. Bağlantı düz HTTP’dir; yalnızca güvendiğiniz ev veya ofis ağında kullanın.

## Microsoft Store sürümü

Microsoft Store dağıtımı sona erdi. Bu sürüm hâlâ kuruluysa kaldırmadan önce *Ayarlar → Yedekle* bölümünden ayarlarınızı ve kanal takip listenizi dışa aktarın. Kaldırınca bu veriler silinir; **indirdiğiniz dosyalar seçtiğiniz klasörde kalır.** Yedeği [GitHub sürümüne (`v2.5.5`)](https://github.com/umitkrkmz/mediagrab/releases/tag/v2.5.5) aynı menüden aktarabilirsiniz.

## Sorun giderme

* **MediaGrab açılmıyor ya da sayfa gelmiyor:** Bildirim alanında mavi **M** simgesi varsa tıklayın veya tarayıcıda `http://127.0.0.1:8420` adresini açın. Simge yoksa Başlat menüsünden yeniden başlatın.
* **Bir video inmiyor ya da yarıda kalıyor:** Siteler zaman zaman değişir ve indirme motorunun güncellenmesi gerekir. GitHub ve Docker sürümlerinde *Ayarlar → Sürüm Kontrolleri* bölümünden `yt-dlp` güncellemesini kontrol edin (kaynak kurulumunda `pip install -U "yt-dlp[default,deno]"` komutu da kullanılabilir).
* **Yaş sınırlı, üyelere özel veya giriş gerektiren videolar:** Hata mesajının altındaki *Ayarlar → Çerezler* bağlantısından çerez kaynağınızı tanımlayın.
* **“DRM” hatası:** Kopya korumalı (DRM) ücretli film ve dizi akışları yasal olarak indirilemez; MediaGrab bu korumayı aşmaz.
* **Kalite adları sitedekinden farklı (ör. `1020p`):** MediaGrab her formatı videonun gerçek yüksekliğiyle gösterir; standart dışı boyutlu videolarda listenin altında kısa bir not görünür.
* **Telefon bağlanamıyor:** İki cihazın aynı ağda olduğunu ve *Uzaktan Erişim*’in açık olduğunu kontrol edin. `mediagrab.local` bazı telefonlarda (özellikle Android’de) çalışmaz; paneldeki **IP adresini** veya QR kodu kullanın. Telefonda pano yapıştırma düğmesi yerine alana uzun basıp **Yapıştır**’ı seçin.
* **Uzaktan erişim şifremi unuttum:** Şifre sıfırlama adımları [kılavuzun Uzaktan Erişim bölümünde](https://github.com/umitkrkmz/mediagrab/blob/master/docs/README.tr.md#uzaktan-eri%C5%9Fim-yerel-a%C4%9Fdan) yer alır.
