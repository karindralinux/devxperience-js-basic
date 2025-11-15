// Ambil elemen DOM
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const greetingInput = document.getElementById("greeting");
const concatenateBtn = document.getElementById("concatenateBtn");
const clearBtn = document.getElementById("clearBtn");
const resultDiv = document.getElementById("result");
const resultText = document.getElementById("resultText");

// Fungsi untuk menggabungkan string
const concatenateStrings = () => {
  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const greeting = greetingInput.value.trim();

  // Validasi input
  if (!firstName || !lastName) {
    alert("Silakan masukkan nama depan dan nama belakang");
    return;
  }

  // Gabungkan string
  const fullName = `${firstName} ${lastName}`;
  const finalMessage = greeting 
    ? `${greeting}, ${fullName}!` 
    : `Halo, ${fullName}!`;

  // Tampilkan hasil
  resultText.textContent = finalMessage;
  resultDiv.classList.remove("hidden");
};

// Fungsi untuk membersihkan input dan hasil
const clearInputs = () => {
  firstNameInput.value = "";
  lastNameInput.value = "";
  greetingInput.value = "";
  resultDiv.classList.add("hidden");
  resultText.textContent = "";
  firstNameInput.focus();
};

// Event listener
concatenateBtn.addEventListener("click", concatenateStrings);
clearBtn.addEventListener("click", clearInputs);

// Izinkan tombol Enter untuk trigger penggabungan
const handleKeyPress = (event) => {
  if (event.key === "Enter") {
    concatenateStrings();
  }
};

firstNameInput.addEventListener("keypress", handleKeyPress);
lastNameInput.addEventListener("keypress", handleKeyPress);
greetingInput.addEventListener("keypress", handleKeyPress);

// Fokus input pertama saat load
firstNameInput.focus();
