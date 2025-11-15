// TODO: Ambil elemen DOM berdasarkan ID nya
// - firstNameInput (id: "firstName")
// - lastNameInput (id: "lastName")
// - greetingInput (id: "greeting")
// - concatenateBtn (id: "concatenateBtn")
// - clearBtn (id: "clearBtn")
// - resultDiv (id: "result")
// - resultText (id: "resultText")


// TODO: Buat fungsi concatenateStrings yang:
// 1. Mengambil nilai dari firstNameInput, lastNameInput, dan greetingInput
// 2. Trim whitespace dari semua input
// 3. Validasi bahwa firstName dan lastName tidak kosong (tampilkan alert jika kosong)
// 4. Gabungkan firstName dan lastName dengan spasi
// 5. Buat pesan akhir: "[greeting], [fullName]!" atau "Halo, [fullName]!" jika tidak ada greeting
// 6. Tampilkan hasil di resultText
// 7. Tampilkan resultDiv dengan menghapus class "hidden"


// TODO: Buat fungsi clearInputs yang:
// 1. Mengosongkan ketiga field input
// 2. Menyembunyikan resultDiv dengan menambahkan class "hidden"
// 3. Mengosongkan resultText
// 4. Fokus ke firstNameInput


// TODO: Tambahkan event listener click ke concatenateBtn yang memanggil concatenateStrings


// TODO: Tambahkan event listener click ke clearBtn yang memanggil clearInputs


// TODO: Buat fungsi handleKeyPress yang:
// 1. Mengecek apakah tombol yang ditekan adalah "Enter"
// 2. Jika ya, panggil concatenateStrings


// TODO: Tambahkan event listener keypress ke ketiga input (firstName, lastName, greeting)
// Setiap input harus memanggil handleKeyPress


// TODO: Fokuskan firstNameInput ketika halaman dimuat
