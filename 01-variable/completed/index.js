// ============================================
// VARIABEL DI JAVASCRIPT
// ============================================

// 1. CONST - Tidak bisa diubah nilainya
const PI = 3.14159;
const namaSistem = "Belajar JavaScript";

console.log("Contoh const:");
console.log("PI:", PI);
console.log("Nama Sistem:", namaSistem);

// Hapus komentar untuk melihat error:
// PI = 3.14; // TypeError: Assignment to constant variable

// 2. LET - Bisa diubah nilainya, block-scoped
let penghitung = 0;
let namaUser = "Budi";

console.log("\nContoh let:");
console.log("Penghitung:", penghitung);
penghitung = 10;
console.log("Penghitung setelah diubah:", penghitung);

// Contoh block scope
if (true) {
  let variabelDalamBlock = "Saya di dalam block";
  console.log("Di dalam block:", variabelDalamBlock);
}
// console.log(variabelDalamBlock); // ReferenceError: variabelDalamBlock is not defined

// 3. VAR - Bisa diubah nilainya, function-scoped (cara lama, tidak direkomendasikan)
var caraLama = "Ini adalah var";
console.log("\nContoh var:", caraLama);

// ============================================
// ARRAY (KUMPULAN DATA)
// ============================================

console.log("\n=== ARRAY ===");

// Membuat array
const buahBuahan = ["apel", "pisang", "jeruk"];
const angkaAngka = [1, 2, 3, 4, 5];
const campur = [1, "halo", true, null, { nama: "objek" }];

console.log("Buah-buahan:", buahBuahan);
console.log("Angka-angka:", angkaAngka);
console.log("Array campur:", campur);

// Method-method array
console.log("\nMethod Array:");

// 1. push() - Menambah ke akhir
buahBuahan.push("mangga");
console.log("Setelah push:", buahBuahan);

// 2. pop() - Menghapus dari akhir
const buahTerakhir = buahBuahan.pop();
console.log("Buah yang dihapus:", buahTerakhir);
console.log("Setelah pop:", buahBuahan);

// 3. unshift() - Menambah ke awal
buahBuahan.unshift("stroberi");
console.log("Setelah unshift:", buahBuahan);

// 4. shift() - Menghapus dari awal
const buahPertama = buahBuahan.shift();
console.log("Buah yang digeser:", buahPertama);
console.log("Setelah shift:", buahBuahan);

// 5. length - Mendapatkan panjang array
console.log("Panjang array:", buahBuahan.length);

// 6. indexOf() - Mencari indeks elemen
console.log("Indeks 'pisang':", buahBuahan.indexOf("pisang"));

// 7. includes() - Cek apakah elemen ada
console.log("Termasuk 'apel':", buahBuahan.includes("apel"));

// 8. slice() - Mengambil bagian array (tidak mengubah aslinya)
const dipotong = buahBuahan.slice(0, 2);
console.log("Dipotong (0, 2):", dipotong);
console.log("Buah asli:", buahBuahan);

// 9. splice() - Tambah/hapus elemen (mengubah aslinya)
const warna = ["merah", "hijau", "biru", "kuning"];
warna.splice(2, 1, "ungu", "pink"); // Hapus 1 di indeks 2, tambah "ungu" dan "pink"
console.log("Setelah splice:", warna);

// 10. reverse() - Membalik array
const dibalik = [1, 2, 3, 4, 5].reverse();
console.log("Dibalik:", dibalik);

// 11. sort() - Mengurutkan array
const tidakUrut = [3, 1, 4, 1, 5, 9, 2, 6];
console.log("Diurutkan:", tidakUrut.sort((a, b) => a - b));

// 12. join() - Mengubah array ke string
const digabung = buahBuahan.join(", ");
console.log("Digabung dengan koma:", digabung);

// ============================================
// STRING (TEKS)
// ============================================

console.log("\n=== STRING ===");

// Membuat string
const namaDepan = "Budi";
const namaBelakang = "Santoso";
const salam = 'Halo, Dunia!';
const multiline = `Ini adalah
string multi baris`;

console.log("Nama depan:", namaDepan);
console.log("Nama belakang:", namaBelakang);
console.log("Salam:", salam);

// Penggabungan string
const namaLengkap = namaDepan + " " + namaBelakang;
console.log("Nama lengkap (penggabungan):", namaLengkap);

// Template literal (direkomendasikan)
const pesan = `Halo, nama saya ${namaDepan} ${namaBelakang}`;
console.log("Template literal:", pesan);

// Method-method string
console.log("\nMethod String:");

// 1. length - Mendapatkan panjang string
console.log("Panjang namaDepan:", namaDepan.length);

// 2. toUpperCase() - Mengubah ke huruf besar
console.log("Huruf besar:", namaDepan.toUpperCase());

// 3. toLowerCase() - Mengubah ke huruf kecil
console.log("Huruf kecil:", namaDepan.toLowerCase());

// 4. charAt() - Mendapatkan karakter di indeks tertentu
console.log("Karakter di indeks 0:", namaDepan.charAt(0));

// 5. indexOf() - Mencari indeks substring
console.log("Indeks 'u' di Budi:", namaDepan.indexOf("u"));

// 6. includes() - Cek apakah substring ada
console.log("Termasuk 'ud':", namaDepan.includes("ud"));

// 7. slice() - Mengambil bagian string
console.log("Slice (0, 2):", namaDepan.slice(0, 2));

// 8. substring() - Mirip dengan slice
console.log("Substring (1, 3):", namaDepan.substring(1, 3));

// 9. split() - Memisah string jadi array
const kalimat = "Belajar JavaScript itu menyenangkan";
const kataKata = kalimat.split(" ");
console.log("Kalimat dipisah:", kataKata);

// 10. replace() - Mengganti substring
const diganti = salam.replace("Dunia", "JavaScript");
console.log("Diganti:", diganti);

// 11. trim() - Menghapus spasi di awal dan akhir
const denganSpasi = "  halo  ";
console.log("Asli:", `"${denganSpasi}"`);
console.log("Setelah trim:", `"${denganSpasi.trim()}"`);

// 12. startsWith() - Cek apakah string dimulai dengan substring
console.log("Dimulai dengan 'Bud':", namaDepan.startsWith("Bud"));

// 13. endsWith() - Cek apakah string diakhiri dengan substring
console.log("Diakhiri dengan 'di':", namaDepan.endsWith("di"));

// 14. repeat() - Mengulang string
console.log("Ulang 3 kali:", "Ha".repeat(3));

// 15. padStart() - Menambah karakter di awal
const angka = "5";
console.log("Padded start:", angka.padStart(3, "0")); // "005"

// 16. padEnd() - Menambah karakter di akhir
console.log("Padded end:", angka.padEnd(3, "0")); // "500"

// Perbandingan string
console.log("\nPerbandingan String:");
console.log("'apel' === 'apel':", "apel" === "apel");
console.log("'apel' === 'Apel':", "apel" === "Apel");
console.log("'apel' < 'pisang':", "apel" < "pisang"); // Perbandingan leksikografis

console.log("\n✅ Selesai! Lihat semua output di atas.");
