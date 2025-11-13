import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC5lZKCH-v18ZEmc-_j1ttYqtZFPgEw0Oc",
  authDomain: "fir-enkripsi.firebaseapp.com",
  projectId: "fir-enkripsi",
  storageBucket: "fir-enkripsi.firebasestorage.app",
  messagingSenderId: "226878421448",
  appId: "1:226878421448:web:c3db951efdf8d38eaa28fd"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
let kunciRahasia = "";

// Set Kunci
function setKunci() {
  const inputKey = document.getElementById("keyInput").value.trim();
  const status = document.getElementById("keyStatus");

  if (inputKey.length < 5) {
    status.innerHTML = "<span style='color:#ff8080'>⚠️ Kunci minimal 5 karakter!</span>";
    return;
  }

  kunciRahasia = inputKey;
  status.innerHTML = "<span style='color:#80ff80'>✅ Kunci aktif dan siap digunakan.</span>";
  document.getElementById("keyInput").value = "";
  tampilNotif("Kunci rahasia berhasil diset!");
}

// Notifikasi gaya lama
function tampilNotif(pesan, tipe = "sukses") {
  const notif = document.getElementById("notif");
  notif.textContent = pesan;
  notif.className = tipe === "error" ? "error" : "sukses";
  notif.style.display = "block";
  setTimeout(() => notif.style.opacity = "1", 10);
  setTimeout(() => notif.style.opacity = "0", 2500);
  setTimeout(() => notif.style.display = "none", 3000);
}

//Simpan Data
async function simpanData() {
  const nama = document.getElementById("nama").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  if (!kunciRahasia) return tampilNotif("Masukkan kunci rahasia dulu!", "error");
  if (!nama || !pesan) return tampilNotif("Isi semua kolom!", "error");

  const encrypted = CryptoJS.AES.encrypt(pesan, kunciRahasia).toString();

  try {
    await addDoc(collection(db, "pesanAman"), {
      nama, pesan: encrypted, waktu: new Date().toISOString()
    });
    tampilNotif("Data terenkripsi dan tersimpan!");
    document.getElementById("nama").value = "";
    document.getElementById("pesan").value = "";
  } catch {
    tampilNotif("Gagal menyimpan data!", "error");
  }
}

//Lihat / Tutup Data
async function lihatData() {
  const hasilDiv = document.getElementById("hasil");
  const btnLihat = document.getElementById("btnLihat");
  const btnTutup = document.getElementById("btnTutup");

  if (!kunciRahasia) return tampilNotif("Masukkan kunci rahasia dulu!", "error");

  hasilDiv.innerHTML = "⏳ Memuat data...";
  hasilDiv.classList.add("show");
  hasilDiv.style.display = "block";

  const q = query(collection(db, "pesanAman"), orderBy("waktu", "desc"));
  const querySnapshot = await getDocs(q);

  let hasil = "";
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const decrypted = CryptoJS.AES.decrypt(data.pesan, kunciRahasia).toString(CryptoJS.enc.Utf8);
    hasil += `
      <p>
        <strong>${data.nama}</strong><br>
        <small>${new Date(data.waktu).toLocaleString()}</small><br>
        ${decrypted || "<i>[Kunci salah, gagal dekripsi]</i>"}
      </p>
    `;
  });

  hasilDiv.innerHTML = hasil || "<i>Belum ada data tersimpan.</i>";
  btnLihat.style.display = "none";
  btnTutup.style.display = "inline-block";
}

function tutupData() {
  const hasilDiv = document.getElementById("hasil");
  hasilDiv.classList.add("hide");
  setTimeout(() => {
    hasilDiv.style.display = "none";
    hasilDiv.classList.remove("show", "hide");
  }, 400);
  document.getElementById("btnLihat").style.display = "inline-block";
  document.getElementById("btnTutup").style.display = "none";
}

//Show / Hide Password
function togglePassword() {
  const input = document.getElementById("keyInput");
  const eye = document.getElementById("toggleKey");
  input.type = input.type === "password" ? "text" : "password";
  eye.textContent = input.type === "password" ? "👁️" : "🙈";
}


//Event
document.getElementById("btnSetKey").addEventListener("click", setKunci);
document.getElementById("btnSimpan").addEventListener("click", simpanData);
document.getElementById("btnLihat").addEventListener("click", lihatData);
document.getElementById("btnTutup").addEventListener("click", tutupData);
document.getElementById("toggleKey").addEventListener("click", togglePassword);
