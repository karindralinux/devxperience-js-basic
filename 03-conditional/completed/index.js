// ============================================
// STATEMENT CONDITIONAL DI JAVASCRIPT
// ============================================

// 1. STATEMENT IF
console.log("=== STATEMENT IF ===");

const umur = 20;

if (umur >= 18) {
  console.log("Anda sudah dewasa");
}

// 2. STATEMENT IF-ELSE
console.log("\n=== STATEMENT IF-ELSE ===");

const suhu = 25;

if (suhu > 30) {
  console.log("Cuaca panas");
} else {
  console.log("Cuaca tidak terlalu panas");
}

// 3. STATEMENT IF-ELSE IF-ELSE
console.log("\n=== STATEMENT IF-ELSE IF-ELSE ===");

const nilai = 85;

if (nilai >= 90) {
  console.log("Nilai: A");
} else if (nilai >= 80) {
  console.log("Nilai: B");
} else if (nilai >= 70) {
  console.log("Nilai: C");
} else if (nilai >= 60) {
  console.log("Nilai: D");
} else {
  console.log("Nilai: E");
}

// 4. NESTED IF (IF BERSARANG)
console.log("\n=== NESTED IF ===");

const umurUser = 25;
const punyaSIM = true;

if (umurUser >= 18) {
  if (punyaSIM) {
    console.log("Anda boleh mengemudi");
  } else {
    console.log("Anda perlu SIM untuk mengemudi");
  }
} else {
  console.log("Anda terlalu muda untuk mengemudi");
}

// 5. SWITCH STATEMENT
console.log("\n=== SWITCH STATEMENT ===");

const hari = "Senin";

switch (hari) {
  case "Senin":
    console.log("Awal minggu kerja");
    break;
  case "Selasa":
  case "Rabu":
  case "Kamis":
    console.log("Pertengahan minggu kerja");
    break;
  case "Jumat":
    console.log("Akhir minggu kerja");
    break;
  case "Sabtu":
  case "Minggu":
    console.log("Akhir pekan!");
    break;
  default:
    console.log("Hari tidak valid");
}

// Switch dengan angka
const bulan = 3;
let musim;

switch (bulan) {
  case 12:
  case 1:
  case 2:
    musim = "Musim Hujan Berat";
    break;
  case 3:
  case 4:
  case 5:
    musim = "Musim Kemarau";
    break;
  case 6:
  case 7:
  case 8:
    musim = "Musim Kemarau Puncak";
    break;
  case 9:
  case 10:
  case 11:
    musim = "Musim Hujan";
    break;
  default:
    musim = "Bulan tidak valid";
}

console.log(`Bulan ${bulan} adalah ${musim}`);

// 6. TERNARY OPERATOR (? :)
console.log("\n=== TERNARY OPERATOR ===");

const nilaiUser = 75;
const hasil = nilaiUser >= 60 ? "Lulus" : "Tidak Lulus";
console.log(`Hasil: ${hasil}`);

// Nested ternary (gunakan dengan hati-hati, bisa sulit dibaca)
const poin = 85;
const grade = poin >= 90 ? "A" : poin >= 80 ? "B" : poin >= 70 ? "C" : "D";
console.log(`Grade: ${grade}`);

// Ternary dalam string template
const statusOnline = true;
console.log(`User sedang ${statusOnline ? "online" : "offline"}`);

// 7. NILAI TRUTHY DAN FALSY
console.log("\n=== NILAI TRUTHY DAN FALSY ===");

// Nilai Falsy: false, 0, "", null, undefined, NaN
console.log("Nilai Falsy:");
console.log("false:", Boolean(false));
console.log("0:", Boolean(0));
console.log('"":', Boolean(""));
console.log("null:", Boolean(null));
console.log("undefined:", Boolean(undefined));
console.log("NaN:", Boolean(NaN));

// Nilai Truthy: semua selain falsy
console.log("\nNilai Truthy:");
console.log("true:", Boolean(true));
console.log("1:", Boolean(1));
console.log('"halo":', Boolean("halo"));
console.log("[]:", Boolean([]));
console.log("{}:", Boolean({}));

// Menggunakan truthy/falsy dalam conditional
const username = "Budi";

if (username) {
  console.log(`Selamat datang, ${username}!`);
} else {
  console.log("Silakan masukkan username");
}

// 8. OPERATOR LOGIKA
console.log("\n=== OPERATOR LOGIKA ===");

// AND (&&) - Kedua kondisi harus true
const punyaAkun = true;
const terverifikasi = true;

if (punyaAkun && terverifikasi) {
  console.log("Akses diberikan");
}

// OR (||) - Setidaknya satu kondisi harus true
const isAdmin = false;
const isModerator = true;

if (isAdmin || isModerator) {
  console.log("Anda memiliki hak moderasi");
}

// NOT (!) - Membalik nilai boolean
const sudahLogin = false;

if (!sudahLogin) {
  console.log("Silakan login");
}

// 9. OPERATOR PERBANDINGAN
console.log("\n=== OPERATOR PERBANDINGAN ===");

// Equal to (==) - Persamaan longgar (type coercion)
console.log("5 == '5':", 5 == "5"); // true

// Strict equal to (===) - Persamaan ketat (tanpa type coercion)
console.log("5 === '5':", 5 === "5"); // false
console.log("5 === 5:", 5 === 5); // true

// Not equal to (!=) - Ketidaksamaan longgar
console.log("5 != '5':", 5 != "5"); // false

// Strict not equal to (!==) - Ketidaksamaan ketat
console.log("5 !== '5':", 5 !== "5"); // true

// Greater than (>)
console.log("10 > 5:", 10 > 5); // true

// Less than (<)
console.log("5 < 10:", 5 < 10); // true

// Greater than or equal to (>=)
console.log("10 >= 10:", 10 >= 10); // true

// Less than or equal to (<=)
console.log("5 <= 10:", 5 <= 10); // true

// 10. SHORT-CIRCUIT EVALUATION
console.log("\n=== SHORT-CIRCUIT EVALUATION ===");

// AND (&&) short-circuit - Mengembalikan nilai falsy pertama atau nilai terakhir
console.log("true && 'halo':", true && "halo"); // "halo"
console.log("false && 'halo':", false && "halo"); // false
console.log("'halo' && 'dunia':", "halo" && "dunia"); // "dunia"

// OR (||) short-circuit - Mengembalikan nilai truthy pertama atau nilai terakhir
console.log("false || 'halo':", false || "halo"); // "halo"
console.log("'halo' || 'dunia':", "halo" || "dunia"); // "halo"
console.log("'' || 'default':", "" || "default"); // "default"

// Penggunaan praktis: nilai default
const userName1 = "";
const namaTampilan = userName1 || "Tamu";
console.log("Nama tampilan:", namaTampilan);

// 11. NULLISH COALESCING OPERATOR (??)
console.log("\n=== NULLISH COALESCING ===");

const nilai1 = null ?? "default";
console.log("null ?? 'default':", nilai1); // "default"

const nilai2 = undefined ?? "default";
console.log("undefined ?? 'default':", nilai2); // "default"

const nilai3 = 0 ?? "default";
console.log("0 ?? 'default':", nilai3); // 0 (berbeda dengan ||)

const nilai4 = "" ?? "default";
console.log("'' ?? 'default':", nilai4); // "" (berbeda dengan ||)

// 12. CONTOH PRAKTIS
console.log("\n=== CONTOH PRAKTIS ===");

// Cek autentikasi
const cekAkses = (umur, punyaIzin) => {
  if (umur < 18) {
    return "Akses ditolak: Terlalu muda";
  }
  
  if (!punyaIzin) {
    return "Akses ditolak: Tidak ada izin";
  }
  
  return "Akses diberikan";
};

console.log(cekAkses(20, true));
console.log(cekAkses(16, true));
console.log(cekAkses(20, false));

// Pemeriksa tipe hari
const getTipeHari = (hari) => {
  switch (hari.toLowerCase()) {
    case "sabtu":
    case "minggu":
      return "Akhir Pekan";
    case "senin":
    case "selasa":
    case "rabu":
    case "kamis":
    case "jumat":
      return "Hari Kerja";
    default:
      return "Hari tidak valid";
  }
};

console.log("Senin adalah:", getTipeHari("Senin"));
console.log("Sabtu adalah:", getTipeHari("Sabtu"));

// Klasifikasi angka
const klasifikasiAngka = (angka) => {
  if (angka > 0) {
    return "Positif";
  } else if (angka < 0) {
    return "Negatif";
  } else {
    return "Nol";
  }
};

console.log("10 adalah:", klasifikasiAngka(10));
console.log("-5 adalah:", klasifikasiAngka(-5));
console.log("0 adalah:", klasifikasiAngka(0));

// Kondisi majemuk
const bolehMemilih = (umur, kewarganegaraan) => {
  return umur >= 18 && kewarganegaraan === "Indonesia" ? "Boleh memilih" : "Tidak boleh memilih";
};

console.log(bolehMemilih(20, "Indonesia"));
console.log(bolehMemilih(16, "Indonesia"));
console.log(bolehMemilih(20, "Malaysia"));

console.log("\n✅ Selesai! Lihat semua output di atas.");
