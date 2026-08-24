# Tasarım Yenileme Takibi

- [x] Mevcut ana sayfadaki tekrar eden hareket ve görsel ritmi değerlendirmek.
- [x] Yapay zekâ şablonu hissini azaltacak özgün kompozisyon ve tipografi kararlarını uygulamak.
- [x] Hero, hizmet akışı, görsel alanlar ve iletişim bölümüne kontrollü hareket katmanları eklemek.
- [x] `prefers-reduced-motion` davranışını koruyarak masaüstü ve mobil animasyon deneyimini doğrulamak. Masaüstü ve 375 px mobil önizlemelerde hero görseli, akış bandı, servis rotası ve iletişim yerleşimi görünür ve okunaklı.
- [x] Üretim derlemesini çalıştırıp güncellenen sürümü kaydetmek. `pnpm run check` ve `pnpm run build` başarıyla tamamlandı.

## Vercel Dağıtım Hatası

- [x] GitHub deposunda `package.json` dosyasının bulunduğu kök dizini doğrulamak. Dosya depo kökünde değil, `temiz-yemek/` alt klasöründe yer alıyor.
- [x] Vercel için doğru Root Directory, kurulum ve derleme ayarlarını belirlemek. Root Directory `temiz-yemek`; kurulum `pnpm install --frozen-lockfile`; derleme `pnpm run build`; çıktı `dist/public` olmalı.
- [ ] Otomatik dağıtımı yeniden başlatmak üzere kullanıcıya net adımları iletmek.

## Vercel Statik Çıktı Düzeltmesi

- [x] Vercel’in başarılı Vite derlemesinden sonra yanlış framework/çıktı algısı ile giriş noktası aramasını düzeltmek. Vercel’de Framework Preset `Vite`, Build Command `pnpm exec vite build` ve Output Directory `dist/public` olarak sabitlenmeli.
- [x] Statik Vite dağıtımı için depoya yapılandırma dosyası eklemek. Uygulama kökü `temiz-yemek/vercel.json` dosyası; Vite framework, statik çıktı ve SPA rewrite ayarlarını içermeli.
- [ ] Güncel ayarlarla yeniden dağıtım adımlarını iletmek.

## Vercel Görsel Düzeltmesi

- [x] Manus depolama yolları nedeniyle Vercel’de görünmeyen görselleri doğrulamak. Mevcut `/manus-storage/...` yolları Vercel alan adında karşılığı olmayan göreli yollar.
- [x] Görsellerin GitHub deposunda `client/public/images/` altında tutulacağı yolu ve kod güncellemelerini belirlemek. Beş görsel için yükleme paketi ve bire bir yol eşlemesi hazırlandı.
- [ ] Görselleri içeren GitHub commit’i ve otomatik yeniden dağıtım adımlarını iletmek. Kullanıcının görselleri yükleyip `main` dalına commit etmesi gerekiyor.

## Doğrudan Vercel Paket Teslimi

- [ ] Projenin taşınabilir bir kopyasını görseller ve Vercel yapılandırmasıyla hazırlamak.
- [ ] Görsel yollarını yerel `public/images` yollarına çevirmek.
- [ ] Paketin üretim derlemesini çalıştırıp ZIP olarak teslim etmek.
