# CPanel Deployment Rehberi - Luxerram

## 🚀 Build Başarılı - Deployment Hazır!

### ✅ Tamamlanan İşlemler:
- [x] TypeScript hataları düzeltildi
- [x] Production build oluşturuldu
- [x] Tüm dosyalar optimize edildi
- [x] Static sayfalar hazırlandı

## 📋 CPanel Deployment Adımları

### 1. Dosya Yükleme
```bash
# Bu dosyaları CPanel File Manager'a yükleyin:
.next/
public/
package.json
next.config.js
node_modules/ (veya npm install çalıştırın)
```

### 2. Node.js Ayarları (CPanel)
1. **Node.js Selector** → Yeni uygulama oluştur
2. **Node.js Version** → 18.x veya 20.x seç
3. **Application Root** → `/public_html/luxerram`
4. **Application URL** → `https://yourdomain.com/luxerram`

### 3. Environment Variables
CPanel'de şu değişkenleri ekleyin:
```env
NODE_ENV=production
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=https://yourdomain.com
MONGODB_URI=mongodb://localhost:27017/luxerram
```

### 4. Package.json Scripts
```json
{
  "scripts": {
    "start": "next start -p 3000",
    "build": "next build",
    "dev": "next dev"
  }
}
```

### 5. CPanel Terminal Komutları
```bash
# 1. Dependencies yükle
npm install

# 2. Build (zaten yapıldı)
npm run build

# 3. Start
npm start
```

### 6. Domain Ayarları
- **A Record** → Server IP
- **CNAME** → www.yourdomain.com
- **SSL Certificate** → Let's Encrypt (ücretsiz)

## 🔧 Gerekli Dosyalar

### Ana Klasör Yapısı:
```
public_html/luxerram/
├── .next/              # Build dosyaları (ÖNEMLİ!)
├── public/             # Statik dosyalar
├── package.json        # Dependencies
├── next.config.js      # Next.js konfigürasyonu
├── node_modules/       # NPM paketleri
└── server.js           # Startup script (opsiyonel)
```

### Startup Script (server.js):
```javascript
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = process.env.PORT || 3000

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  }).listen(port, (err) => {
    if (err) throw err
    console.log(`> Ready on http://${hostname}:${port}`)
  })
})
```

## 📱 Test Edilecek Özellikler

### ✅ Ana Sayfa
- [ ] Splash ekranı
- [ ] Hero bölümü
- [ ] About, Services, Contact
- [ ] Mobil responsive

### ✅ Formlar
- [ ] Firma Analizi formu → WhatsApp
- [ ] İletişim formu → WhatsApp
- [ ] Hizmetler "Teklif İsteyin" → WhatsApp

### ✅ Paneller
- [ ] Admin paneli (şifre: 17074099052Eb)
- [ ] Çalışan paneli
- [ ] Müşteri paneli

### ✅ WhatsApp Entegrasyonu
- [ ] Tüm linkler 05411632505'e yönlendiriyor
- [ ] Form verileri doğru formatlanıyor

## 🚨 Önemli Notlar

1. **MongoDB**: CPanel'de MongoDB yoksa SQLite kullanın
2. **SSL**: Let's Encrypt ile ücretsiz SSL
3. **Cache**: Browser cache temizleyin
4. **Error Logs**: CPanel Error Logs'u kontrol edin

## 📞 Destek

Sorun yaşarsanız:
1. CPanel Error Logs kontrol edin
2. Node.js uygulaması çalışıyor mu?
3. Environment variables doğru mu?
4. Port 3000 açık mı?

---

## 🎯 Deployment Durumu: ✅ HAZIR!

**Build başarılı, tüm dosyalar hazır. CPanel'e yükleyebilirsiniz!**
