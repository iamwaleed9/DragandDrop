const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const errorMsg = document.getElementById("error");
const progressBar = document.getElementById("progressBar");

// Load saved image from localStorage
const savedImg = localStorage.getItem("uploadedImage");
if (savedImg) {
  preview.src = savedImg;
  preview.style.display = "block";
}

// FUNCTIONS
function handleFile(file) {
  errorMsg.textContent = "";

  const validTypes = ["image/jpeg", "image/png", "image/gif"];
  if (!validTypes.includes(file.type)) {
    errorMsg.textContent = "Only JPG, PNG, or GIF files are allowed.";
    return;
  }

  simulateUpload(file);
}

function simulateUpload(file) {
  progressBar.style.width = "0%";

  let progress = 0;
  const interval = setInterval(() => {
    progress += 10;
    progressBar.style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
      showPreview(file);
    }
  }, 100);
}

function showPreview(file) {
  const reader = new FileReader();
  reader.onload = function (e) {
    preview.src = e.target.result;
    preview.style.display = "block";

    // Save to localStorage
    localStorage.setItem("uploadedImage", e.target.result);
  };
  reader.readAsDataURL(file);
}

// EVENT HANDLERS
dropArea.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", function () {
  const file = this.files[0];
  handleFile(file);
});

dropArea.addEventListener("dragover", function (e) {
  e.preventDefault();
  dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", function () {
  dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", function (e) {
  e.preventDefault();
  dropArea.classList.remove("dragover");

  const file = e.dataTransfer.files[0];
  handleFile(file);
});
