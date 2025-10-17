# 🚀 Luxerram - Hızlı Deployment Rehberi

## ✅ Hazır Durumda!

**Build Durumu:** ✅ Başarılı  
**Deployment Dosyası:** `luxerram-deployment.zip` (134MB)  
**Hedef Platform:** Plesk veya CPanel

---

## 📦 Paket İçeriği

```
luxerram-deployment.zip
├── .next/              # Build dosyaları (ÖNEMLİ!)
├── public/             # Logo, robots.txt
├── package.json        # NPM dependencies
├── next.config.js      # Next.js config
├── server.js           # Startup script
└── PLESK_DEPLOYMENT.md # Detaylı rehber
```

---

## 🎯 Plesk - Hızlı Kurulum (5 Adım)

### 1. **Domain Ekle**
   - Websites & Domains → Add Domain
   - Domain: `yourdomain.com`

### 2. **Node.js Aktif Et**
   - Node.js → Enable Node.js
   - Version: **18.x** veya **20.x**
   - Application Startup File: `server.js`

### 3. **Dosyaları Yükle**
   - File Manager → `/httpdocs`
   - Upload → `luxerram-deployment.zip`
   - Extract

### 4. **Dependencies Kur**
   - SSH Terminal veya Plesk Terminal:
   ```bash
   cd /var/www/vhosts/yourdomain.com/httpdocs
   npm install --production
   ```

### 5. **SSL & Başlat**
   - SSL/TLS → Let's Encrypt → Install
   - Node.js → Restart App
   - ✅ `https://yourdomain.com` → Hazır!

---

## 🎯 CPanel - Hızlı Kurulum (5 Adım)

### 1. **Node.js Selector**
   - Software → Setup Node.js App
   - Version: **18.x** veya **20.x**
   - Application Root: `/public_html/luxerram`

### 2. **Dosyaları Yükle**
   - File Manager → `/public_html/luxerram`
   - Upload → `luxerram-deployment.zip`
   - Extract

### 3. **Dependencies Kur**
   - Terminal:
   ```bash
   cd ~/public_html/luxerram
   npm install --production
   ```

### 4. **Environment Variables**
   ```env
   NODE_ENV=production
   NEXTAUTH_URL=https://yourdomain.com
   PORT=3000
   ```

### 5. **Start**
   - Node.js App → Start/Restart
   - ✅ `https://yourdomain.com` → Hazır!

---

## 🔐 Giriş Bilgileri

### Admin Panel
- **URL:** `https://yourdomain.com/admin`
- **Şifre:** `17074099052Eb`

### Çalışan Paneli
- **URL:** `https://yourdomain.com/employee`
- **Giriş:** Email + şifre (admin panelden eklenecek)

### Müşteri Paneli
- **URL:** `https://yourdomain.com/customer`
- **Giriş:** Şifre (admin panelden eklenecek)

---

## 📱 Test Edilecekler

### ✅ Ana Sayfa
- [ ] Splash ekranı
- [ ] Hero, About, Services, Contact
- [ ] Mobil responsive

### ✅ WhatsApp Entegrasyonu
- [ ] Firma Analizi → WhatsApp (05411632505)
- [ ] İletişim formu → WhatsApp
- [ ] Hizmetler "Teklif İsteyin" → WhatsApp

### ✅ Paneller
- [ ] Admin paneli çalışıyor
- [ ] Çalışan paneli çalışıyor
- [ ] Müşteri paneli çalışıyor

### ✅ SSL & HTTPS
- [ ] HTTPS aktif
- [ ] SSL sertifikası geçerli
- [ ] HTTP → HTTPS redirect

---

## 🚨 Sorun Çözümleri

### Uygulama Başlamıyor
```bash
# Dependencies kontrol
npm install --production

# Manuel başlatma
npm start

# Logs kontrol
tail -f /var/www/vhosts/yourdomain.com/logs/error_log
```

### 502 Bad Gateway
- Node.js çalışıyor mu?
- Port 3000 açık mı?
- `server.js` dosyası var mı?

### Dosyalar Bulunamıyor (404)
- `.next` klasörü doğru yerde mi?
- Document Root doğru mu?
- Nginx/Apache config doğru mu?

---

## 📞 Hızlı Komutlar

### Plesk:
```bash
# Restart
plesk ext nodejs restart --domain yourdomain.com

# Status
plesk ext nodejs status --domain yourdomain.com

# Logs
tail -f /var/www/vhosts/yourdomain.com/logs/error_log
```

### CPanel:
```bash
# Restart
cd ~/public_html/luxerram && npm start

# Logs
tail -f ~/public_html/luxerram/logs/error.log
```

---

## 📚 Detaylı Rehberler

- **Plesk:** `PLESK_DEPLOYMENT.md` (Detaylı, adım adım)
- **CPanel:** `CPANEL_DEPLOYMENT.md` (Detaylı, adım adım)

---

## 🎉 Deployment Tamamlandı!

**Şimdi yapabilecekleriniz:**
1. ✅ Admin paneline giriş yapın
2. ✅ Firmalarınızı ekleyin
3. ✅ Çalışanlarınızı ekleyin
4. ✅ Müşterilerinizi ekleyin
5. ✅ İçerik takvimini kullanın

**İyi çalışmalar! 🚀✨**
