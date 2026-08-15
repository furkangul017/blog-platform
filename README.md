# Blog Platform

JSONPlaceholder API'den veri çeken, React Router ile sayfalar arası yönlendirme yapan, Tailwind CSS ile tasarlanmış bir blog okuma platformu.

## Teknolojiler

- Vite + React
- Tailwind CSS
- React Router DOM
- Axios
- date-fns

## Özellikler

- Anasayfa: Tüm makaleleri kart görünümünde listeler
- Makale Detay Sayfası: Makale içeriği, yorumları ve yazar bilgisini gösterir
- Yazar Profil Sayfası: Yazarın adı, kullanıcı adı, e-postası ve şirket bilgilerini gösterir

## Kurulum

\`\`\`bash
npm install
npm run dev
\`\`\`

## Ortam Değişkenleri

Proje kökünde bir `.env` dosyası oluşturup şunu ekleyin:

\`\`\`
VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
\`\`\`