# Laptop satış öncesi kontrol aracı

İkinci el laptop satacak veya alacak kişiler için Türkçe, çevrimdışı kontrol listesi. 12 kontrol, dört farklı durum, isteğe bağlı pil kapasitesi oranı, kişisel kimlik alanı içermeyen JSON çıktı ve yazdırma. Donanım testlerini kullanıcı gerçekleştirir; araç otomatik teşhis koymaz.

## Kullanım

`index.html` ve `checklist.js` aynı klasördeyken HTML dosyasını tarayıcıda açın. Kurulum, ağ bağlantısı veya hesap gerekmez. Pil değerleri için Windows'ta `powercfg /batteryreport` kullanılabilir. İki değer aynı pil ve aynı birimde olmalıdır. Ham pil raporunu paylaşmayın.

## Test

Node.js 18+ ile `node test.js`. İş mantığı 12 test içerir. Microsoft Edge ilk açılış testi tamamlandı; ayrıntılı etkileşim ve yazdırma testleri ayrıca yapılmalıdır.

## Gizlilik ve sınırlamalar

Sunucu, takip kodu, analitik, otomatik cihaz bilgisi okuma, kişisel veri alanı ve ağ üzerinden veri gönderme yoktur. Kontrol raporu kullanıcı beyanıdır; fiyat tahmini, garanti veya profesyonel inceleme değildir. Harici kaynaklara yalnızca kullanıcı bağlantıya tıklarsa gidilir.

Kaynak: [Microsoft Windows pil raporu](https://support.microsoft.com/tr-tr/windows/experience/power-battery/caring-for-your-battery-in-windows). [Kapasite oranı örneği](https://support.microsoft.com/en-us/surface/battery/how-to-check-your-surface-battery-capacity).

Yayıncı: [LaptopSatmak.com](https://laptopsatmak.com/) — ticari ikinci el laptop alımı işletmesi. Bu proje yayıncı tarafından hazırlanmış ücretsiz yardımcı araçtır, bağımsız editoryal tavsiye değildir. Özgün yazılım kodu [MIT lisansı](LICENSE) ile yayımlanır. Üçüncü taraf belgeleri ve ticari markalar bu lisans kapsamında değildir.
