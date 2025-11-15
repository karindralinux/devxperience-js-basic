// ============================================
// WEATHER APP - BELAJAR FETCH API
// Simple version dengan Open-Meteo (Gratis, No API Key!)
// ============================================

// Ambil elemen DOM
const cityButtons = document.querySelectorAll(".city-btn");
const loadingState = document.getElementById("loadingState");
const errorState = document.getElementById("errorState");
const errorMessage = document.getElementById("errorMessage");
const weatherDisplay = document.getElementById("weatherDisplay");

// Elemen weather display
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const updateTime = document.getElementById("updateTime");

// API URL - Open-Meteo (Gratis, tidak perlu API key!)
const API_BASE_URL = "https://api.open-meteo.com/v1/forecast";

// ============================================
// FUNGSI HELPER
// ============================================

const showLoading = () => {
  loadingState.classList.remove("hidden");
  errorState.classList.add("hidden");
  weatherDisplay.classList.add("hidden");
};

const showError = (message) => {
  loadingState.classList.add("hidden");
  errorState.classList.remove("hidden");
  weatherDisplay.classList.add("hidden");
  errorMessage.textContent = message;
};

const showWeather = () => {
  loadingState.classList.add("hidden");
  errorState.classList.add("hidden");
  weatherDisplay.classList.remove("hidden");
};

const getCurrentTime = () => {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
};

// Fungsi untuk menentukan deskripsi cuaca berdasarkan suhu
const getWeatherDescription = (temp) => {
  if (temp >= 30) return "☀️ Panas";
  if (temp >= 25) return "🌤️ Cerah Hangat";
  if (temp >= 20) return "⛅ Sejuk";
  return "🌥️ Dingin";
};

// ============================================
// FUNGSI FETCH API - INI YANG PENTING!
// ============================================

const fetchWeatherData = async (latitude, longitude) => {
  try {
    // Membuat URL dengan query parameters
    // Open-Meteo parameter: latitude, longitude, current (data yang mau diambil)
    const url = `${API_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;
    
    console.log("🌐 Fetching dari:", url);
    
    // STEP 1: Panggil fetch()
    // fetch() mengembalikan Promise yang resolve ke Response object
    const response = await fetch(url);
    
    console.log("✅ Response status:", response.status);
    
    // STEP 2: Cek apakah response berhasil
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    
    // STEP 3: Parse response body sebagai JSON
    // .json() juga mengembalikan Promise
    const data = await response.json();
    
    console.log("📦 Data cuaca:", data);
    
    return data;
    
  } catch (error) {
    console.error("❌ Error saat fetch:", error);
    throw error;
  }
};

// ============================================
// FUNGSI DISPLAY
// ============================================

const displayWeather = (city, data) => {
  // Ambil data dari response
  const temp = Math.round(data.current.temperature_2m);
  const humid = data.current.relative_humidity_2m;
  const wind = data.current.wind_speed_10m;
  
  // Update DOM
  cityName.textContent = city;
  temperature.textContent = temp;
  description.textContent = getWeatherDescription(temp);
  humidity.textContent = `${humid}%`;
  windSpeed.textContent = `${wind} km/h`;
  updateTime.textContent = getCurrentTime();
  
  showWeather();
};

// ============================================
// FUNGSI UTAMA
// ============================================

const getWeather = async (cityName, latitude, longitude) => {
  try {
    showLoading();
    
    // Fetch data dari API
    const data = await fetchWeatherData(latitude, longitude);
    
    // Tampilkan data
    displayWeather(cityName, data);
    
  } catch (error) {
    showError("Gagal mengambil data cuaca. Coba lagi!");
  }
};

// ============================================
// EVENT LISTENERS
// ============================================

// Tambahkan event listener untuk setiap tombol kota
cityButtons.forEach(button => {
  button.addEventListener("click", () => {
    const city = button.dataset.city;
    const lat = button.dataset.lat;
    const lon = button.dataset.lon;
    
    getWeather(city, lat, lon);
  });
});

// ============================================
// INISIALISASI
// ============================================

// Load cuaca Jakarta secara otomatis saat pertama kali
setTimeout(() => {
  getWeather("Jakarta", "-6.2088", "106.8456");
}, 500);

// ============================================
// 📚 CATATAN BELAJAR FETCH API
// ============================================

/*
APA ITU FETCH API?
==================
Fetch API adalah cara modern untuk melakukan HTTP request di JavaScript.
Fetch menggantikan XMLHttpRequest (cara lama).

CARA KERJA FETCH:
=================
1. fetch(url) → Memanggil API dan return Promise<Response>
2. response.json() → Parse JSON dan return Promise<data>
3. Gunakan await untuk menunggu Promise selesai

CONTOH PALING SIMPLE:
=====================
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

DENGAN ASYNC/AWAIT (Lebih Readable):
====================================
async function getData() {
  const response = await fetch('https://api.example.com/data');
  const data = await response.json();
  console.log(data);
}

RESPONSE OBJECT:
===============
- response.ok → boolean (true jika status 200-299)
- response.status → number (200, 404, 500, dll)
- response.json() → parse body sebagai JSON
- response.text() → parse body sebagai text

ERROR HANDLING:
==============
- Network error → catch akan menangkap
- HTTP error (404, 500) → response.ok = false, perlu cek manual

TRY-CATCH:
=========
try {
  const response = await fetch(url);
  if (!response.ok) throw new Error('HTTP Error');
  const data = await response.json();
} catch (error) {
  console.error(error);
}

FETCH OPTIONS (untuk POST, PUT, DELETE):
========================================
fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ key: 'value' })
})

TIPS:
=====
1. Selalu gunakan try-catch dengan async/await
2. Cek response.ok sebelum parse
3. Console.log untuk debugging
4. Handle error dengan pesan yang jelas
*/

// ============================================
// CONTOH-CONTOH FETCH LAINNYA
// ============================================

// Contoh 1: Fetch data user dari JSONPlaceholder
const fetchUserExample = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const user = await response.json();
    console.log("User:", user);
  } catch (error) {
    console.error("Error:", error);
  }
};

// Contoh 2: Fetch list posts
const fetchPostsExample = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    console.log("Posts:", posts.slice(0, 5)); // Tampilkan 5 post pertama
  } catch (error) {
    console.error("Error:", error);
  }
};

// Contoh 3: POST request
const createPostExample = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'Judul Post Baru',
        body: 'Ini adalah isi post',
        userId: 1
      })
    });
    const newPost = await response.json();
    console.log("Post baru:", newPost);
  } catch (error) {
    console.error("Error:", error);
  }
};

// Hapus komentar untuk menjalankan contoh-contoh:
// fetchUserExample();
// fetchPostsExample();
// createPostExample();
