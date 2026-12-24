# 🛒 বাজার দর (BazarDor)

বাংলাদেশের নিত্যপ্রয়োজনীয় পণ্যের আজকের দাম এক জায়গায় দেখার ওয়েব অ্যাপ। চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম, দামের ওঠানামা এবং বাজারভিত্তিক তুলনা দেখা যায়।

## ✨ ফিচার

- **লাইভ প্রাইস টিকার:** সব পণ্যের দাম ও পরিবর্তন স্ক্রল করে দেখায়।
- **আজ দাম বেড়েছে ও কমেছে:** সবচেয়ে বেশি পরিবর্তন হওয়া ৬টি করে পণ্য।
- **ক্যাটাগরি ও সাজানো:** ক্যাটাগরি অনুযায়ী পণ্য, দাম কম বা বেশি অনুসারে সাজানো।
- **পণ্যের বিস্তারিত:** সর্বনিম্ন, সর্বাধিক, গড় দাম এবং বাজারভিত্তিক তালিকা (লগইন প্রয়োজন)।
- **অথেনটিকেশন:** ইমেইল/পাসওয়ার্ড, Google ও GitHub লগইন।
- **প্রোফাইল:** প্রোফাইল দেখা ও নাম আপডেট।
- **রেসপন্সিভ ডিজাইন:** মোবাইল, ট্যাবলেট ও ডেস্কটপে ব্যবহারযোগ্য।

## 🛠️ টেকনোলজি

- Next.js (App Router)
- Tailwind CSS
- Better Auth
- MongoDB Atlas
- react-hot-toast
- lucide-react

## 🚀 লোকালে চালানোর নিয়ম

```bash
npm install
npm run dev
```

প্রজেক্টের রুটে `.env.local` ফাইলে এই ভ্যারিয়েবলগুলো দিন:

```env
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

তারপর ব্রাউজারে `http://localhost:3000` খুলুন।

## 🔗 লিংক

- **Live:** https://market-price-today.vercel.app
- **Repository:** https://github.com/Ashik756/bazar-dor.git