document.addEventListener("DOMContentLoaded", function () {

    const macElement = document.getElementById("mac");
    const ipElement = document.getElementById("ip");
    const statusElement = document.getElementById("status");


    const params = new URLSearchParams(window.location.search);


    const mac = params.get("client_mac");
    const ip = params.get("client_ip");


    if (mac && ip) {

        macElement.textContent = mac;
        ipElement.textContent = ip;
        statusElement.textContent = "Connected";

    } else {

        macElement.textContent = "Not detected";
        ipElement.textContent = "Not detected";
        statusElement.textContent = "Waiting for MikroTik";

    }

});