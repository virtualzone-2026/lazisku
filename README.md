This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Status pembayaran dan keamanan

- Pakasir berhenti beroperasi pada 25 November 2026. Checkout dan callback lama dinonaktifkan; halaman pembayaran lama tidak menampilkan QR atau bukti sukses. Data dan saldo historis tidak diubah. Jangan mengganti tujuan pembayaran dengan QRIS lembaga lain. Pengurus perlu mengonfirmasi rekening/QRIS resmi LAZIS Khoiro Ummah sebelum mengaktifkan pembayaran pengganti.
- Lima referensi token Sanity literal sebelumnya telah dihapus dari sumber. Token yang terpapar di riwayat repositori harus **dicabut dan diganti** oleh administrator Sanity, lalu perbarui `SANITY_API_WRITE_TOKEN` server-only di Vercel. Jangan menggunakan literal lama, menulis kredensial ke Git, atau menggunakan `NEXT_PUBLIC_` untuk token. Konten publik dibaca tanpa token pada project LAZIS Khoiro Ummah, dataset yang dikonfigurasi; hindari penggunaan token tulis untuk rendering.
- Callback fundraiser lama tidak terautentikasi; notifikasi otomatis dihentikan sementara. Pendaftaran fundraiser tetap tersedia jika token tulis pengganti berfungsi. Riwayat dan saldo fundraiser tidak boleh dibuka hanya berdasarkan nomor telepon; statistik pribadi dinonaktifkan sampai tersedia autentikasi yang memadai. Pemeriksaan oleh pengurus melalui Sanity Studio. Pengurus juga perlu meninjau akses dataset historis dan rekonsiliasi penerimaan pada sumber resmi, bukan menyimpulkan pembayaran dari callback lama.
- Preview yang menunjuk ke dataset production tidak boleh membuat pendaftaran. Jalankan `npm run test:audit`, `npx tsc --noEmit`, `npm run lint`, dan `npm run build`; pengujian mutasi harus memakai data fiktif/mock dan tidak melakukan pembayaran nyata atau pengiriman WhatsApp.
