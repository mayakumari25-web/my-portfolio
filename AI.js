function sendSOS() {
    let phone = document.getElementById("phone").value;
    let status = document.getElementById("status");

    if (phone === "") {
        status.innerHTML = "❌ Please enter emergency number";
        status.style.color = "red";
        return;
    }

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(position) {
            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            let message = `🚨 SOS ALERT!
I am in danger. Please help me.
📍 Location: https://maps.google.com/?q=${lat},${lon}`;

            let url = `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, "_blank");

            status.innerHTML = "✅ SOS sent via WhatsApp";
            status.style.color = "green";
        });
    } else {
        status.innerHTML = "❌ Location not supported";
    }
}
