// ============================================
// METHOD CONSOLE DI JAVASCRIPT
// ============================================

// 1. console.log() - Method paling umum untuk output
console.log("=== console.log() ===");
console.log("Halo, Dunia!");
console.log("Beberapa", "argumen", "dipisahkan", "dengan", "koma");
console.log("Angka:", 42);
console.log("Boolean:", true);
console.log("Null:", null);
console.log("Undefined:", undefined);

// 2. console.error() - Menampilkan pesan error (merah di console browser)
console.log("\n=== console.error() ===");
console.error("Ini adalah pesan error");
console.error("Error:", "Terjadi kesalahan!");

// 3. console.warn() - Menampilkan pesan peringatan (kuning di console browser)
console.log("\n=== console.warn() ===");
console.warn("Ini adalah pesan peringatan");
console.warn("Peringatan:", "Tindakan ini sudah usang");

// 4. console.info() - Menampilkan pesan informasi
console.log("\n=== console.info() ===");
console.info("Ini adalah pesan informasi");
console.info("Info:", "Aplikasi berhasil dimulai");

// 5. console.table() - Menampilkan data dalam format tabel
console.log("\n=== console.table() ===");

const pengguna = [
  { id: 1, nama: "Budi", umur: 30 },
  { id: 2, nama: "Siti", umur: 25 },
  { id: 3, nama: "Andi", umur: 35 }
];
console.table(pengguna);

const buahBuahan = ["apel", "pisang", "jeruk"];
console.table(buahBuahan);

const orang = { nama: "Budi", umur: 30, kota: "Jakarta" };
console.table(orang);

// 6. console.group() dan console.groupEnd() - Mengelompokkan pesan terkait
console.log("\n=== console.group() ===");

console.group("Detail Pengguna");
console.log("Nama: Budi Santoso");
console.log("Umur: 30");
console.log("Email: budi@example.com");
console.groupEnd();

console.group("Keranjang Belanja");
console.log("Item 1: Laptop");
console.log("Item 2: Mouse");
console.log("Item 3: Keyboard");
console.groupEnd();

// 7. console.groupCollapsed() - Grup yang ditutup (berguna di browser)
console.log("\n=== console.groupCollapsed() ===");

console.groupCollapsed("Grup Tertutup");
console.log("Grup ini tertutup secara default");
console.log("Anda perlu membukanya untuk melihat pesan-pesan ini");
console.groupEnd();

// 8. Grup bertingkat
console.log("\n=== Grup Bertingkat ===");

console.group("Grup Luar");
console.log("Pesan luar");

console.group("Grup Dalam 1");
console.log("Pesan dalam 1");
console.groupEnd();

console.group("Grup Dalam 2");
console.log("Pesan dalam 2");
console.groupEnd();

console.groupEnd();

// 9. console.time() dan console.timeEnd() - Mengukur waktu eksekusi
console.log("\n=== console.time() ===");

console.time("Timer Loop");
let jumlah = 0;
for (let i = 0; i < 1000000; i++) {
  jumlah += i;
}
console.timeEnd("Timer Loop");

console.time("Operasi Array");
const angka = Array.from({ length: 1000 }, (_, i) => i);
const digandakan = angka.map(n => n * 2);
console.timeEnd("Operasi Array");

// 10. console.count() - Menghitung berapa kali dipanggil
console.log("\n=== console.count() ===");

console.count("Penghitung");
console.count("Penghitung");
console.count("Penghitung");
console.count("Penghitung Lain");
console.count("Penghitung");

// 11. console.countReset() - Reset penghitung
console.countReset("Penghitung");
console.count("Penghitung"); // Mulai dari 1 lagi

// 12. console.clear() - Membersihkan console
// Hapus komentar untuk membersihkan console:
// console.clear();

// 13. console.assert() - Mencetak pesan hanya jika assertion false
console.log("\n=== console.assert() ===");

const umur = 15;
console.assert(umur >= 18, "Pengguna harus berumur 18 tahun atau lebih");
console.assert(umur >= 10, "Pengguna harus berumur 10 tahun atau lebih"); // Tidak akan mencetak

// 14. console.dir() - Menampilkan properti objek (berguna untuk elemen DOM)
console.log("\n=== console.dir() ===");

const obj = {
  nama: "Budi",
  umur: 30,
  alamat: {
    kota: "Jakarta",
    negara: "Indonesia"
  }
};
console.dir(obj);

// 15. console.trace() - Menampilkan stack trace
console.log("\n=== console.trace() ===");

const fungsiA = () => {
  fungsiB();
};

const fungsiB = () => {
  fungsiC();
};

const fungsiC = () => {
  console.trace("Trace dari fungsiC");
};

fungsiA();

// 16. Lanjutan: Menggunakan format specifier
console.log("\n=== Format Specifier ===");

console.log("String: %s", "Halo");
console.log("Integer: %d", 42);
console.log("Float: %f", 3.14159);
console.log("Objek: %o", { nama: "Budi", umur: 30 });
console.log("Styled: %cIni adalah teks merah", "color: red; font-weight: bold;");

// 17. Multiple styles
console.log(
  "%cError: %cTerjadi kesalahan!",
  "color: red; font-weight: bold; font-size: 16px;",
  "color: orange; font-size: 14px;"
);

// 18. Contoh praktis
console.log("\n=== Contoh Praktis ===");

// Logging eksekusi fungsi
const hitung = (a, b) => {
  console.log(`Menghitung: ${a} + ${b}`);
  const hasil = a + b;
  console.log(`Hasil: ${hasil}`);
  return hasil;
};

hitung(5, 3);

// Debugging objek
const debugUser = {
  id: 123,
  nama: "Budi Santoso",
  email: "budi@example.com",
  role: ["admin", "user"]
};

console.log("Objek pengguna:", debugUser);
console.table(debugUser);

// Monitoring performa
console.time("Query Database");
// Simulasi operasi async
setTimeout(() => {
  console.timeEnd("Query Database");
}, 100);

console.log("\n✅ Selesai! Lihat semua output console di atas.");
