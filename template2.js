window.addEventListener("DOMContentLoaded", () => {
    const storedData = JSON.parse(localStorage.getItem("resumeData"));
    
    if (storedData) {
        document.querySelector(".editable-name").textContent = storedData.name || "OLIVIA SCHUMACHER";
        document.querySelector(".editable-name-mobile").textContent = storedData.name || "OLIVIA SCHUMACHER";
        document.querySelector(".editable-title").textContent = storedData.title || "Marketing Manager";
        document.querySelector(".editable-title-mobile").textContent = storedData.title || "Marketing Manager";

        document.querySelector(".editable-contact-phone").innerHTML = `<i class="fas fa-phone-alt"></i> ${storedData.phone || '+123-456-7890'}`;
        document.querySelector(".editable-contact-email").innerHTML = `<i class="fas fa-envelope"></i> ${storedData.email || 'hello@reallygreatsite.co'}`;
        document.querySelector(".editable-contact-website").innerHTML = `<i class="fas fa-globe"></i> ${storedData.website || 'www.reallygreatsite.co'}`;
        document.querySelector(".editable-contact-address").innerHTML = `<i class="fas fa-map-marker-alt"></i> ${storedData.address || '123 Anywhere St, Any City ST 12345'}`;

        document.querySelector(".editable-about-summary").textContent = storedData.summary || "Lorem ipsum dolor sit amet...";
    }

    document.querySelectorAll('[class*="editable-"], .job-description li, .degree-title, .school-dates, .company, .dates, .job-title, .ref-name, .ref-company, .ref-contact, .section-title').forEach(el => {
        el.setAttribute("contenteditable", "true");
    });

    document.querySelector(".resume-container").addEventListener('input', saveResumeData);
});


function saveResumeData() {
    const resumeData = {
        name: document.querySelector(".editable-name").textContent.trim(),
        title: document.querySelector(".editable-title").textContent.trim(),

        phone: document.querySelector(".editable-contact-phone").textContent.replace('+123-456-7890', '').trim(), 
        email: document.querySelector(".editable-contact-email").textContent.replace('hello@reallygreatsite.co', '').trim(),
        website: document.querySelector(".editable-contact-website").textContent.replace('www.reallygreatsite.co', '').trim(),
        address: document.querySelector(".editable-contact-address").textContent.replace('123 Anywhere St, Any City ST 12345', '').trim(),

        summary: document.querySelector(".editable-about-summary").textContent.trim(),
    };

    localStorage.setItem("resumeData", JSON.stringify(resumeData));
}