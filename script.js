function generarQR() {
    const url = document.getElementById("urlInput").value.trim();
    const container = document.getElementById("qrContainer");

    container.innerHTML = "";

    if (!url) {
        alert("Por favor ingresa un enlace válido.");
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "qr-wrapper";

    const qrDiv = document.createElement("div");
    wrapper.appendChild(qrDiv);
    container.appendChild(wrapper);

    new QRCode(qrDiv, {
        text: url,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}
