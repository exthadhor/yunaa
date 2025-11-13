# Penyimpanan Data Aman - Enkripsi End-to-End

Proyek ini merupakan implementasi **Firebase Firestore** dengan **enkripsi AES (CryptoJS)** untuk menyimpan data rahasia secara aman.

## Fitur
- Enkripsi & dekripsi end-to-end menggunakan AES.
- Simpan & baca data dari Firestore.
- Antarmuka gelap elegan (glassy UI, animasi halus).
- Notifikasi responsif untuk status aksi pengguna.

## Teknologi
- HTML, CSS, JavaScript
- Firebase Firestore
- CryptoJS

## Konfigurasi
1. Buat proyek baru di [Firebase Console](https://console.firebase.google.com/).
2. Aktifkan **Firestore Database**.
3. Salin konfigurasi Firebase ke dalam file `config.js`.
4. Pastikan aturan Firestore (Rules) sementara:
   ```js
   allow read, write: if true;
