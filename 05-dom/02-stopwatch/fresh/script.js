// TODO: Ambil elemen DOM berdasarkan ID nya
// - display (id: "display")
// - millisecondsDisplay (id: "milliseconds")
// - startBtn (id: "startBtn")
// - stopBtn (id: "stopBtn")
// - resetBtn (id: "resetBtn")
// - lapBtn (id: "lapBtn")
// - lapsContainer (id: "laps")


// TODO: Buat variabel timer
// - startTime = 0 (timestamp saat timer dimulai)
// - elapsedTime = 0 (total waktu yang telah berlalu)
// - timerInterval = null (referensi interval)
// - isRunning = false (status timer)
// - lapCount = 0 (jumlah lap yang direkam)


// TODO: Buat fungsi formatTime yang menerima milliseconds dan mengembalikan waktu terformat
// 1. Hitung total detik: Math.floor(milliseconds / 1000)
// 2. Hitung jam: Math.floor(totalSeconds / 3600)
// 3. Hitung menit: Math.floor((totalSeconds % 3600) / 60)
// 4. Hitung detik: totalSeconds % 60
// 5. Hitung milidetik display: Math.floor((milliseconds % 1000) / 10)
// 6. Format sebagai string dengan padStart(2, "0") untuk jam, menit, detik
// 7. Return objek dengan timeString (HH:MM:SS) dan msString (MS0)


// TODO: Buat fungsi updateDisplay yang:
// 1. Mendapatkan waktu sekarang dengan Date.now()
// 2. Menghitung elapsedTime = currentTime - startTime
// 3. Memanggil formatTime dengan elapsedTime
// 4. Update display.textContent dengan timeString
// 5. Update millisecondsDisplay.textContent dengan msString


// TODO: Buat fungsi startTimer yang:
// 1. Mengecek apakah timer tidak sedang berjalan
// 2. Set startTime = Date.now() - elapsedTime
// 3. Buat interval yang memanggil updateDisplay setiap 10ms
// 4. Set isRunning = true
// 5. Update status tombol (disable start, enable stop dan lap)


// TODO: Buat fungsi stopTimer yang:
// 1. Mengecek apakah timer sedang berjalan
// 2. Clear interval
// 3. Set isRunning = false
// 4. Update status tombol (enable start, disable stop dan lap)


// TODO: Buat fungsi resetTimer yang:
// 1. Clear interval
// 2. Reset semua variabel ke kondisi awal
// 3. Set display ke "00:00:00"
// 4. Set display milidetik ke "000"
// 5. Kosongkan innerHTML lapsContainer
// 6. Update status tombol


// TODO: Buat fungsi recordLap yang:
// 1. Mengecek apakah timer sedang berjalan
// 2. Increment lapCount
// 3. Dapatkan waktu terformat sekarang
// 4. Buat elemen div baru dengan info lap
// 5. Tambahkan class Tailwind yang sesuai
// 6. Set innerHTML dengan nomor lap dan waktu
// 7. Insert di awal lapsContainer


// TODO: Tambahkan event listener click
// - startBtn memanggil startTimer
// - stopBtn memanggil stopTimer
// - resetBtn memanggil resetTimer
// - lapBtn memanggil recordLap


// TODO: Tambahkan shortcut keyboard menggunakan event keydown
// - Space: toggle start/stop
// - KeyR: reset
// - KeyL: rekam lap (hanya saat berjalan)


// TODO: Inisialisasi status tombol
// - Tambahkan class opacity-50 dan cursor-not-allowed ke stopBtn dan lapBtn
