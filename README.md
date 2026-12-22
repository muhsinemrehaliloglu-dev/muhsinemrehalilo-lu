# Muhsin Emre Haliloğlu — kişisel marka sitesi

Next.js App Router ile hazırlanmış minimal ve responsive kişisel marka sitesi başlangıç projesi.

## Gereksinimler
- Node.js 20.9 veya üzeri
- npm

## Yerelde çalıştırma
```bash
npm install
npm run dev
```
Ardından http://localhost:3000 adresini açın.

## Yayına almadan önce tamamlanacaklar
1. `app/page.tsx` içindeki sosyal medya hesap adları ve `href` değerlerini gerçek bağlantılarla değiştirin.
2. Portre alanına profesyonel fotoğraf ekleyin.
3. İletişim bölümüne kullanılacak e-posta adresini ekleyin.
4. Podcast/Spotify bağlantısını ve bölüm kapaklarını ekleyin.
5. Medya kiti PDF dosyasını `public/` klasörüne ekleyip indirme bağlantısını tanımlayın.

## GitHub'a gönderme
GitHub'da boş bir repository oluşturun. Proje klasöründe:
```bash
git init
git add .
git commit -m "Initial Muhsin Emre personal website"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/REPO_ADI.git
git push -u origin main
```

## Vercel ile yayınlama
Vercel'de Add New → Project ile GitHub repository'sini içe aktarın ve Deploy edin. Ardından Project Settings → Domains bölümünden `muhsinemre.com` alan adını ekleyin; Vercel'in verdiği DNS kayıtlarını alan adı sağlayıcınızda tanımlayın.

Not: Bu başlangıç paketi henüz GitHub'a gönderilmedi ve canlıya alınmadı.
