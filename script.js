const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const qrContainer = document.getElementById('qrcode');

let qr;

generateBtn.addEventListener('click', () => {
  const text = document.getElementById('qrText').value.trim();
  if (!text) {
    alert("Please enter a URL or text.");
    return;
  }

  // Clear any previous QR code
  qrContainer.innerHTML = "";

  // Create a new QR code
  qr = new QRCode(qrContainer, {
    text: text,
    width: 200,
    height: 200,
    correctLevel: QRCode.CorrectLevel.H
  });

  // Show download button
  downloadBtn.style.display = "inline-block";
});

// Download the QR code as PNG
downloadBtn.addEventListener('click', () => {
  if (!qr) return;

  // Grab the generated <img> element inside the container
  const img = qrContainer.querySelector('img');
  if (img) {
    const link = document.createElement('a');
    link.href = img.src;
    link.download = 'qrcode.png';
    link.click();
  }
});