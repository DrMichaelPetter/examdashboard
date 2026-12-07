const toiletControl = document.getElementById("toilet-control");
const toiletStatus = document.getElementById("toilet-status");

toiletControl.addEventListener("click", () => {
    const restricted = toiletControl.getAttribute("aria-pressed") !== "true";
    toiletControl.setAttribute("aria-pressed", String(restricted));
    toiletStatus.textContent = restricted ? "Restricted" : "Available";
});
