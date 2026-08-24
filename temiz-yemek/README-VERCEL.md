# Temiz Yemek — Vercel Dağıtımı

Bu paket, Vercel için hazırlanmış statik Vite sürümüdür. Fotoğraflar `client/public/images/` klasörüne dahil edilmiştir; uygulama artık Manus depolama yollarını kullanmaz.

## Vercel ayarları

GitHub’da paket içeriğini deponuzdaki mevcut `temiz-yemek/` klasörünün yerine koyun. Vercel proje ayarlarında **Root Directory** değerini `temiz-yemek` olarak ayarlayın. Bu paketteki `vercel.json`, Vite framework, `dist/public` çıktı klasörü ve SPA yönlendirmesi için gereken diğer ayarları içerir.

`main` dalına commit ettikten sonra Vercel otomatik dağıtım başlatır. Dağıtım sonuçlanınca ana sayfada hero, mutfak, menü ve sofra görsellerinin görünür olduğunu kontrol edin.

