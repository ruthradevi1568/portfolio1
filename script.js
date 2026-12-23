
function openCertificate(imagePath) {
    const modal = document.getElementById("certificateModal");
    const certificate = document.getElementById("certificateImage");

    certificate.src = imagePath;
    modal.style.display = "flex";
}

function closeCertificate(event) {
    const modal = document.getElementById("certificateModal");

    if (
        event.target === modal ||
        event.target.classList.contains("close-btn")
    ) {
        modal.style.display = "none";
        document.getElementById("certificateImage").src = "";
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        document.getElementById("certificateModal").style.display = "none";
        document.getElementById("certificateImage").src = "";
    }
});
