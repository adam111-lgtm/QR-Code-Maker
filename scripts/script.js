const input = document.getElementById("qrText");
const qrCode = document.getElementById("qrCode");
const btn = document.getElementById("crea");
const image = document.getElementById("imag");
const upload_imag = document.querySelector(".upload_imag");
const reset = document.querySelector(".reset");

reset.onclick = function () {
  window.location.reload();
};
input.onblur = function () {
  if (input.value !== "") {
    image.disabled = true;
  }
};
image.onblur = function () {
  if (image.value !== "") {
    input.disabled = true;
  }
};
input.onchange = function () {
  if (input.value === "") {
    image.disabled = false;
  }
};
btn.onclick = function () {
  if (image.value !== "") {
    QRCode.toDataURL(
      image.files[0] ? URL.createObjectURL(image.files[0]) : "",
    ).then((dataurl) => {
      qrCode.src = dataurl;
    });
  } else if (input.value !== "") {
    QRCode.toDataURL(input.value).then((dataurl) => {
      qrCode.src = dataurl;
    });
  } else if (input.value === "" && image.value === "") {
    alert("Please enter text or upload an image to generate QR code.");
    return;
  }
};

image.onchange = function () {
  if (image.files && image.files[0]) {
    upload_imag.src = URL.createObjectURL(image.files[0]);
    upload_imag.style.display = "block";
  } else {
    upload_imag.src = "";
    upload_imag.style.display = "none";
  }
};
