document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();
    e.stopPropagation();

    const name = document.getElementById('user-name-main').value.trim();
    const email = document.getElementById('user-email-main').value.trim();
    const message = document.getElementById('user-message-main').value.trim();

    // EmailJS sending
    emailjs.send("service_m6xi1so", "template_6wzitzb", {
        name: name,
        email: email,
        message: message,
        subject: "Exciting Career Opportunity!!! Let's Connect!!!"
    })
    .then(() => {

        document.getElementById("successMsg")
        .style.display = "block";

        })
        .catch((err) => {
            console.error(err);
            alert("Failed to send email. Please try again.");
        });


    this.reset();
});

document.querySelectorAll('.dynamic-year').forEach(el => {
    const currentYear = new Date().getFullYear();
    const startYear = parseInt(el.getAttribute('data-start-year'));
    const duration = currentYear - startYear;
        
        // Updates the text content to "X+ years"
    el.textContent = `${duration}+ years`;
});

document.querySelectorAll(".job-item").forEach(header => {
    header.addEventListener("click", () => {
        const details = header.nextElementSibling;
        details.style.display = details.style.display === "block" ? "none" : "block";
    });
});

document.getElementById('downloadResume').addEventListener('click', async function(e) {
    e.preventDefault();

    const resumeFile = 'Hendry_Kurnia_Resume.pdf'
    const response = await fetch('https://download-hendry.s3.us-west-1.amazonaws.com/' + resumeFile);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = resumeFile;
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url); // cleanup
});