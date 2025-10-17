# Plesk Deployment Rehberi - Luxerram

## 🚀 Plesk ile Deployment - Adım Adım

### ✅ Build Hazır - Deployment Dosyası: `luxerram-deployment.zip` (134MB)

---

## 📋 Plesk Deployment Adımları

### 1. Plesk Panel'e Giriş
1. `https://your-server-ip:8443` veya `https://panel.yourdomain.com`
2. Admin hesabınızla giriş yapın

### 2. Domain Ekleme
1. **Websites & Domains** → **Add Domain**
2. Domain adınızı girin (örn: `luxerram.com`)
3. **Document Root** → `/httpdocs` (varsayılan)
4. **Create** butonuna tıklayın

### 3. Node.js Kurulumu
1. **Websites & Domains** → Domain seçin
2. **Node.js** → **Enable Node.js**
3. **Node.js Version** → **18.x** veya **20.x** seçin
4. **Application Mode** → **Production**
5. **Document Root** → `/httpdocs`
6. **Application Startup File** → `server.js`

### 4. Dosya Yükleme
1. **File Manager** → `/httpdocs` klasörüne gidin
2. **Upload** → `luxerram-deployment.zip` yükleyin
3. **Extract** → Tüm dosyaları extract edin
4. Klasör yapısı:
   ```
   /httpdocs/
   ├── .next/
   ├── public/
   ├── package.json
   ├── next.config.js
   └── server.js
   ```

### 5. Environment Variables (Ortam Değişkenleri)
1. **Node.js** bölümüne gidin
2. **Environment Variables** → **Add Variable**
3. Şu değişkenleri ekleyin:
   ```env
   NODE_ENV=production
   NEXTAUTH_SECRET=your-random-secret-key-here
   NEXTAUTH_URL=https://yourdomain.com
   MONGODB_URI=mongodb://localhost:27017/luxerram
   PORT=3000
   ```

### 6. NPM Dependencies Kurulumu
1. **SSH Terminal Access** → **Open in Terminal**
2. Veya Plesk Panel'de **Scheduled Tasks** → **One-time Script**
3. Komutları çalıştırın:
   ```bash
   cd /var/www/vhosts/yourdomain.com/httpdocs
   npm install --production
   ```

### 7. Uygulama Başlatma
1. **Node.js** → **NPM Install** (otomatik)
2. **Node.js** → **Restart App** veya **Enable Node.js**
3. Uygulama otomatik olarak başlayacak

### 8. Proxy & Reverse Proxy Ayarları
Plesk otomatik olarak Nginx reverse proxy kurar:
- **Node.js Port:** 3000 (internal)
- **Public Port:** 80/443 (HTTPS)
- **Nginx** Node.js uygulamasını proxy eder

---

## 🔧 Alternatif: SSH ile Manuel Kurulum

### SSH Terminal'de:
```bash
# 1. Dosyaları yükle ve extract et
cd /var/www/vhosts/yourdomain.com/httpdocs
unzip luxerram-deployment.zip

# 2. Dependencies kur
npm install --production

# 3. Environment variables
cat > .env << EOF
NODE_ENV=production
NEXTAUTH_SECRET=$(openssl rand -base64 32)
NEXTAUTH_URL=https://yourdomain.com
MONGODB_URI=mongodb://localhost:27017/luxerram
PORT=3000
EOF

# 4. Uygulamayı başlat (Plesk Node.js kullanıyorsa otomatik)
npm start
```

---

## 🌐 SSL Certificate (HTTPS)

### Plesk Let's Encrypt (Ücretsiz):
1. **Websites & Domains** → Domain seçin
2. **SSL/TLS Certificates** → **Install**
3. **Let's Encrypt** → **Install** veya **Renew**
4. **Wildcard Certificate** (opsiyonel): `*.yourdomain.com`
5. **Redirect HTTP to HTTPS** → Aktif edin

---

## 📊 Plesk'te Monitoring & Logs

### Application Logs:
1. **Logs** → **Error Log** (Nginx errors)
2. **Node.js** → **Application Log**
3. SSH ile:
   ```bash
   cd /var/www/vhosts/yourdomain.com/httpdocs
   pm2 logs # (eğer PM2 kullanılıyorsa)
   journalctl -u plesk-node # (systemd logs)
   ```

### Resource Usage:
1. **Statistics** → **Resources**
2. CPU, RAM, Disk kullanımını görün

---

## 🔄 Uygulama Yönetimi

### Restart:
1. **Node.js** → **Restart App**
2. SSH ile: `pm2 restart all` veya `plesk ext nodejs restart --domain yourdomain.com`

### Stop:
1. **Node.js** → **Disable Node.js**
2. SSH ile: `pm2 stop all`

### Update:
1. Yeni build dosyalarını yükle
2. **Node.js** → **Restart App**

---

## 📱 Test Checklist

### ✅ Ana Sayfa
- [ ] `https://yourdomain.com` → Splash ekranı
- [ ] Hero, About, Services, Contact bölümleri
- [ ] Mobil responsive test

### ✅ Formlar & WhatsApp
- [ ] Firma Analizi formu → WhatsApp redirect (05411632505)
- [ ] İletişim formu → WhatsApp redirect
- [ ] Hizmetler "Teklif İsteyin" → WhatsApp redirect

### ✅ Paneller
- [ ] `https://yourdomain.com/admin` → Admin paneli (şifre: 17074099052Eb)
- [ ] `https://yourdomain.com/employee` → Çalışan paneli
- [ ] `https://yourdomain.com/customer` → Müşteri paneli

### ✅ HTTPS & SSL
- [ ] HTTPS çalışıyor
- [ ] HTTP → HTTPS redirect aktif
- [ ] SSL sertifikası geçerli

---

## 🚨 Sorun Giderme

### 1. Uygulama Başlamıyor
**Kontrol:**
- **Node.js** → **Enable Node.js** aktif mi?
- **Application Startup File** → `server.js` doğru mu?
- **Error Log** → Hataları kontrol edin

**Çözüm:**
```bash
cd /var/www/vhosts/yourdomain.com/httpdocs
npm install
plesk ext nodejs restart --domain yourdomain.com
```

### 2. 502 Bad Gateway
**Neden:** Node.js uygulaması çalışmıyor

**Çözüm:**
- Port 3000 açık mı kontrol edin
- `server.js` dosyası var mı?
- Nginx reverse proxy ayarları doğru mu?

### 3. Dosyalar Bulunamıyor (404)
**Neden:** Document Root yanlış

**Çözüm:**
- **Document Root** → `/httpdocs` olmalı
- `.next` klasörü `/httpdocs/.next` konumunda olmalı

### 4. Environment Variables Çalışmıyor
**Çözüm:**
- **Node.js** → **Environment Variables** ekleyin
- Veya `.env` dosyası oluşturun
- Uygulama restart edin

---

## 🎯 Plesk vs CPanel - Farklar

| Özellik | Plesk | CPanel |
|---------|-------|--------|
| Node.js Desteği | ✅ Built-in | ⚠️ Extension gerekli |
| Kullanım | Daha modern UI | Klasik UI |
| SSL | Let's Encrypt otomatik | Manuel veya AutoSSL |
| SSH Terminal | Panel içinde | Ayrı terminal |
| Monitoring | Detaylı | Temel |

---

## 💡 Pro Tips

### 1. PM2 ile Process Management (Opsiyonel)
```bash
npm install -g pm2
pm2 start npm --name "luxerram" -- start
pm2 save
pm2 startup
```

### 2. Nginx Custom Config (İleri Seviye)
```nginx
location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
}
```

### 3. Database Backup
```bash
# MongoDB backup (eğer kullanılıyorsa)
mongodump --db luxerram --out /backup/luxerram-$(date +%Y%m%d)
```

---

## 🎉 Deployment Tamamlandı!

**Şimdi yapabilecekleriniz:**
1. ✅ Domain'i ziyaret edin: `https://yourdomain.com`
2. ✅ Admin paneline giriş yapın
3. ✅ Firma ekleyin, çalışan ekleyin
4. ✅ WhatsApp entegrasyonunu test edin

**Herhangi bir sorun yaşarsanız:**
- Plesk Error Logs kontrol edin
- Node.js Application Log'a bakın
- SSH ile `npm start` çalıştırıp hataları görün

---

## 📞 Hızlı Komutlar

```bash
# Uygulama durumunu kontrol et
plesk ext nodejs status --domain yourdomain.com

# Uygulamayı restart et
plesk ext nodejs restart --domain yourdomain.com

# Logs görüntüle
tail -f /var/www/vhosts/yourdomain.com/logs/error_log

# Dependencies güncelle
cd /var/www/vhosts/yourdomain.com/httpdocs && npm update
```

---

**🚀 Deployment Durumu: ✅ PLESK İÇİN HAZIR!**

Build dosyaları hazır (`luxerram-deployment.zip`), Plesk panel'e yükleyip yukarıdaki adımları takip edin!
