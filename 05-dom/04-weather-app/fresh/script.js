// ============================================
// WEATHER APP - BELAJAR FETCH API
// Simple version dengan Open-Meteo (Gratis, No API Key!)
// ============================================

// TODO: Ambil elemen DOM
// - cityButtons = document.querySelectorAll(".city-btn")
// - loadingState (id: "loadingState")
// - errorState (id: "errorState")
// - errorMessage (id: "errorMessage")
// - weatherDisplay (id: "weatherDisplay")
// - cityName (id: "cityName")
// - temperature (id: "temperature")
// - description (id: "description")
// - humidity (id: "humidity")
// - windSpeed (id: "windSpeed")
// - updateTime (id: "updateTime")


// TODO: Buat konstanta API_BASE_URL
// API_BASE_URL = "https://api.open-meteo.com/v1/forecast"


// ============================================
// FUNGSI HELPER
// ============================================

// TODO: Buat fungsi showLoading() yang:
// - Menampilkan loadingState (hapus class "hidden")
// - Menyembunyikan errorState (tambah class "hidden")
// - Menyembunyikan weatherDisplay (tambah class "hidden")


// TODO: Buat fungsi showError(message) yang:
// - Menyembunyikan loadingState
// - Menampilkan errorState
// - Menyembunyikan weatherDisplay
// - Set errorMessage.textContent = message


// TODO: Buat fungsi showWeather() yang:
// - Menyembunyikan loadingState
// - Menyembunyikan errorState
// - Menampilkan weatherDisplay


// TODO: Buat fungsi getCurrentTime() yang:
// - Buat objek Date
// - Ambil hours dan minutes
// - Format dengan padStart(2, "0")
// - Return string "HH:MM"


// TODO: Buat fungsi getWeatherDescription(temp) yang:
// - Jika temp >= 30: return "☀️ Panas"
// - Jika temp >= 25: return "🌤️ Cerah Hangat"
// - Jika temp >= 20: return "⛅ Sejuk"
// - Lainnya: return "🌥️ Dingin"


// ============================================
// FUNGSI FETCH API - INI YANG PENTING!
// ============================================

// TODO: Buat fungsi async fetchWeatherData(latitude, longitude) yang:
// 1. Gunakan try-catch
// 2. Di dalam try:
//    a. Buat URL:
//       `${API_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
//    b. Console.log URL
//    c. Panggil: const response = await fetch(url)
//    d. Console.log response.status
//    e. Cek if (!response.ok), throw Error
//    f. Parse: const data = await response.json()
//    g. Console.log data
//    h. Return data
// 3. Di catch:
//    - Console.error error
//    - Throw error (re-throw)


// ============================================
// FUNGSI DISPLAY
// ============================================

// TODO: Buat fungsi displayWeather(city, data) yang:
// 1. Ambil data dari response:
//    - temp = Math.round(data.current.temperature_2m)
//    - humid = data.current.relative_humidity_2m
//    - wind = data.current.wind_speed_10m
//
// 2. Update DOM:
//    - cityName.textContent = city
//    - temperature.textContent = temp
//    - description.textContent = getWeatherDescription(temp)
//    - humidity.textContent = humid + "%"
//    - windSpeed.textContent = wind + " km/h"
//    - updateTime.textContent = getCurrentTime()
//
// 3. Panggil showWeather()


// ============================================
// FUNGSI UTAMA
// ============================================

// TODO: Buat fungsi async getWeather(cityName, latitude, longitude) yang:
// 1. Gunakan try-catch
// 2. Di try:
//    - Panggil showLoading()
//    - Await fetchWeatherData(latitude, longitude)
//    - Panggil displayWeather(cityName, data)
// 3. Di catch:
//    - Panggil showError("Gagal mengambil data cuaca. Coba lagi!")


// ============================================
// EVENT LISTENERS
// ============================================

// TODO: Loop melalui cityButtons dengan forEach
// Untuk setiap button:
// 1. Tambahkan event listener "click"
// 2. Di dalam listener:
//    - Ambil city dari button.dataset.city
//    - Ambil lat dari button.dataset.lat
//    - Ambil lon dari button.dataset.lon
//    - Panggil getWeather(city, lat, lon)


// ============================================
// INISIALISASI
// ============================================

// TODO: Gunakan setTimeout untuk auto-load Jakarta
// Delay 500ms, lalu panggil getWeather("Jakarta", "-6.2088", "106.8456")


// ============================================
// 📚 CATATAN BELAJAR FETCH API
// ============================================

/*
APA ITU FETCH API?
==================
Fetch API adalah cara modern untuk melakukan HTTP request di JavaScript.

SINTAKS DASAR:
=============
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

DENGAN ASYNC/AWAIT:
==================
const response = await fetch(url);
const data = await response.json();

3 LANGKAH PENTING:
==================
1. fetch(url) → Panggil API, return Promise<Response>
2. response.json() → Parse JSON, return Promise<data>
3. await → Tunggu Promise selesai

RESPONSE OBJECT:
===============
- response.ok → boolean (true = sukses)
- response.status → number (200, 404, 500, dll)
- response.json() → parse body sebagai JSON
- response.text() → parse body sebagai text

ERROR HANDLING:
==============
try {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Error');
  const data = await response.json();
} catch (error) {
  console.error(error);
}

TIPS:
=====
1. Selalu gunakan try-catch
2. Cek response.ok
3. Console.log untuk debugging
4. Handle error dengan jelas
*/
