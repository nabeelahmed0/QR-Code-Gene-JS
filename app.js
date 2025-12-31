let qrText = document.querySelector("#qrText");
let qrSize = document.querySelector("#qrSize");
let generateBtn = document.querySelector("#generateBtn");
let downloadBtn = document.querySelector("#downloadBtn");
let qrBox = document.querySelector("#qrBox");

let size = qrSize.value;

generateBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (qrText.value.trim() === "") {
    alert("Please enter some text");
    return;
  }

  qrGenerator();
});
qrSize.addEventListener("change", function (e) {
  size = e.target.value;
  qrGenerator();
});

function qrGenerator() {
  qrBox.innerHTML = "";

  new QRCode(qrBox, {
    text: qrText.value,
    width: size,
    height: size,
    colorDark: "#000000",
    colorLight: "#ffffff",
  });
}
