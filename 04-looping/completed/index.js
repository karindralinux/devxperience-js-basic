// ============================================
// LOOPING DI JAVASCRIPT
// ============================================

// 1. FOR LOOP
console.log("=== FOR LOOP ===");

// For loop dasar
for (let i = 0; i < 5; i++) {
  console.log("Iterasi:", i);
}

// Loop melalui array dengan for
const buahBuahan = ["apel", "pisang", "jeruk", "mangga"];
console.log("\nLoop melalui buah:");
for (let i = 0; i < buahBuahan.length; i++) {
  console.log(`${i}: ${buahBuahan[i]}`);
}

// Hitung mundur
console.log("\nHitung mundur:");
for (let i = 5; i > 0; i--) {
  console.log(i);
}

// Langkah 2
console.log("\nHitung dengan kelipatan 2:");
for (let i = 0; i <= 10; i += 2) {
  console.log(i);
}

// 2. WHILE LOOP
console.log("\n=== WHILE LOOP ===");

let penghitung = 0;
while (penghitung < 5) {
  console.log("Penghitung:", penghitung);
  penghitung++;
}

// While loop dengan array
console.log("\nWhile loop dengan array:");
let indeks = 0;
const warna = ["merah", "hijau", "biru"];
while (indeks < warna.length) {
  console.log(warna[indeks]);
  indeks++;
}

// 3. DO-WHILE LOOP
console.log("\n=== DO-WHILE LOOP ===");

let angka = 0;
do {
  console.log("Angka:", angka);
  angka++;
} while (angka < 5);

// Do-while dijalankan minimal sekali
console.log("\nDo-while dengan kondisi false:");
let x = 10;
do {
  console.log("Ini akan dicetak sekali meskipun kondisi false");
} while (x < 5);

// 4. FOR...OF LOOP (untuk array dan iterable)
console.log("\n=== FOR...OF LOOP ===");

const hewan = ["anjing", "kucing", "burung", "ikan"];
console.log("Loop melalui hewan:");
for (const hewanItem of hewan) {
  console.log(hewanItem);
}

// For...of dengan string
console.log("\nLoop melalui string:");
const kata = "Halo";
for (const karakter of kata) {
  console.log(karakter);
}

// 5. FOR...IN LOOP (untuk properti objek)
console.log("\n=== FOR...IN LOOP ===");

const orang = {
  nama: "Budi",
  umur: 30,
  kota: "Jakarta",
  negara: "Indonesia"
};

console.log("Loop melalui objek:");
for (const key in orang) {
  console.log(`${key}: ${orang[key]}`);
}

// For...in dengan array (tidak direkomendasikan, gunakan for...of)
console.log("\nFor...in dengan array:");
const angkaAngka = [10, 20, 30];
for (const indeksArray in angkaAngka) {
  console.log(`Indeks ${indeksArray}: ${angkaAngka[indeksArray]}`);
}

// 6. FOREACH METHOD
console.log("\n=== FOREACH METHOD ===");

const sayuran = ["wortel", "kentang", "tomat"];
console.log("ForEach dengan sayuran:");
sayuran.forEach((sayur) => {
  console.log(sayur);
});

// ForEach dengan indeks dan array
console.log("\nForEach dengan indeks:");
sayuran.forEach((sayur, idx, arr) => {
  console.log(`${idx}: ${sayur} (Panjang array: ${arr.length})`);
});

// 7. MAP METHOD (membuat array baru)
console.log("\n=== MAP METHOD ===");

const nums = [1, 2, 3, 4, 5];
const digandakan = nums.map((num) => num * 2);
console.log("Asli:", nums);
console.log("Digandakan:", digandakan);

// Map dengan objek
const pengguna = [
  { nama: "Budi", umur: 30 },
  { nama: "Siti", umur: 25 },
  { nama: "Andi", umur: 35 }
];

const namaNama = pengguna.map((user) => user.nama);
console.log("Nama pengguna:", namaNama);

// Map dengan indeks
const berindeks = nums.map((num, idx) => `${idx}: ${num}`);
console.log("Berindeks:", berindeks);

// 8. FILTER METHOD (membuat array baru dengan elemen yang difilter)
console.log("\n=== FILTER METHOD ===");

const umurUmur = [15, 22, 18, 30, 16, 25];
const dewasa = umurUmur.filter((umur) => umur >= 18);
console.log("Semua umur:", umurUmur);
console.log("Dewasa (>= 18):", dewasa);

// Filter dengan objek
const produk = [
  { nama: "Laptop", harga: 10000000 },
  { nama: "Mouse", harga: 250000 },
  { nama: "Keyboard", harga: 750000 },
  { nama: "Monitor", harga: 3000000 }
];

const terjangkau = produk.filter((item) => item.harga < 1000000);
console.log("Produk terjangkau:");
console.log(terjangkau);

// 9. REDUCE METHOD (mereduksi array menjadi satu nilai)
console.log("\n=== REDUCE METHOD ===");

const nilaiNilai = [1, 2, 3, 4, 5];
const jumlah = nilaiNilai.reduce((akumulator, sekarang) => akumulator + sekarang, 0);
console.log("Nilai:", nilaiNilai);
console.log("Jumlah:", jumlah);

// Reduce untuk perkalian
const hasil = nilaiNilai.reduce((acc, curr) => acc * curr, 1);
console.log("Hasil perkalian:", hasil);

// Reduce untuk mencari nilai maksimum
const nilaiMaks = nilaiNilai.reduce((maks, sekarang) => sekarang > maks ? sekarang : maks, nilaiNilai[0]);
console.log("Nilai maksimum:", nilaiMaks);

// Reduce dengan objek
const keranjang = [
  { nama: "Apel", harga: 20000 },
  { nama: "Pisang", harga: 10000 },
  { nama: "Jeruk", harga: 30000 }
];

const total = keranjang.reduce((jml, item) => jml + item.harga, 0);
console.log("Total keranjang:", total);

// 10. FIND METHOD (mengembalikan elemen pertama yang cocok)
console.log("\n=== FIND METHOD ===");

const orangOrang = [
  { id: 1, nama: "Budi", umur: 30 },
  { id: 2, nama: "Siti", umur: 25 },
  { id: 3, nama: "Andi", umur: 35 }
];

const ditemukan = orangOrang.find((person) => person.id === 2);
console.log("Orang ditemukan:", ditemukan);

const lebih30 = orangOrang.find((person) => person.umur > 30);
console.log("Orang lebih dari 30:", lebih30);

// 11. FINDINDEX METHOD (mengembalikan indeks elemen pertama yang cocok)
console.log("\n=== FINDINDEX METHOD ===");

const item = ["apel", "pisang", "jeruk", "mangga"];
const indeksPisang = item.findIndex((barang) => barang === "pisang");
console.log("Indeks pisang:", indeksPisang);

// 12. SOME METHOD (mengecek apakah setidaknya satu elemen lolos tes)
console.log("\n=== SOME METHOD ===");

const umurTes = [15, 16, 17, 22];
const adaDewasa = umurTes.some((umur) => umur >= 18);
console.log("Ada setidaknya satu dewasa:", adaDewasa);

// 13. EVERY METHOD (mengecek apakah semua elemen lolos tes)
console.log("\n=== EVERY METHOD ===");

const semuaUmur = [20, 25, 30, 35];
const semuaDewasa = semuaUmur.every((umur) => umur >= 18);
console.log("Semua adalah dewasa:", semuaDewasa);

// 14. BREAK DAN CONTINUE
console.log("\n=== BREAK DAN CONTINUE ===");

// Break - keluar dari loop
console.log("Menggunakan break:");
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    console.log("Break di 5");
    break;
  }
  console.log(i);
}

// Continue - melewati iterasi saat ini
console.log("\nMenggunakan continue:");
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    continue; // Lewati angka genap
  }
  console.log(i); // Hanya angka ganjil
}

// 15. NESTED LOOPS (LOOP BERSARANG)
console.log("\n=== NESTED LOOPS ===");

console.log("Tabel perkalian:");
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
  console.log("---");
}

// 16. CONTOH PRAKTIS
console.log("\n=== CONTOH PRAKTIS ===");

// Menjumlahkan array
const jumlahkanArray = (arr) => {
  let totalJumlah = 0;
  for (const num of arr) {
    totalJumlah += num;
  }
  return totalJumlah;
};

console.log("Jumlah dari [1, 2, 3, 4, 5]:", jumlahkanArray([1, 2, 3, 4, 5]));

// Mencari angka genap
const cariGenap = (arr) => {
  return arr.filter((num) => num % 2 === 0);
};

console.log("Angka genap dari [1, 2, 3, 4, 5, 6]:", cariGenap([1, 2, 3, 4, 5, 6]));

// Transform dan filter
const prosesNilai = (nilaiArray) => {
  return nilaiArray
    .filter((nilai) => nilai >= 60)
    .map((nilai) => nilai * 1.1)
    .map((nilai) => Math.round(nilai));
};

const nilaiNilaiSekolah = [50, 70, 80, 45, 90];
console.log("Nilai asli:", nilaiNilaiSekolah);
console.log("Nilai diproses (>= 60, +10%):", prosesNilai(nilaiNilaiSekolah));

// Kelompokkan berdasarkan properti
const kelompokkanBerdasarkanUmur = (orangList) => {
  return orangList.reduce((kelompok, person) => {
    const umurPerson = person.umur;
    if (!kelompok[umurPerson]) {
      kelompok[umurPerson] = [];
    }
    kelompok[umurPerson].push(person);
    return kelompok;
  }, {});
};

const daftarOrang = [
  { nama: "Budi", umur: 30 },
  { nama: "Siti", umur: 25 },
  { nama: "Andi", umur: 30 },
  { nama: "Rina", umur: 25 }
];

console.log("Dikelompokkan berdasarkan umur:");
console.log(kelompokkanBerdasarkanUmur(daftarOrang));

console.log("\n✅ Selesai! Lihat semua output di atas.");
