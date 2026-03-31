window.addEventListener("DOMContentLoaded", () => {
    loadResumeData();

    document.querySelectorAll('[contenteditable="true"]').forEach(el => {
        el.setAttribute("contenteditable", "true");
    });

    document.querySelector(".resume-container").addEventListener('input', saveResumeData);
});

function saveResumeData() {
    const resumeData = {};

    document.querySelectorAll('.editable-name, .editable-title, .editable-contact-phone, .editable-contact-email, .editable-contact-address, .editable-about-summary, .entry-dates, .entry-title, .entry-subtitle, .editable-skills li, .editable-languages li, .job-title, .job-dates, .company-name, .job-description li, .ref-name, .ref-company, .ref-contact-phone, .ref-contact-email').forEach((el, index) => {
        let key = el.classList[0] || el.tagName.toLowerCase();

        if (el.parentNode.classList.contains('editable-skills') || el.parentNode.classList.contains('job-description') || el.parentNode.classList.contains('editable-languages')) {
            key = `${el.parentNode.classList[0].replace('editable-', '')}-${index}`;
        } else if (el.classList.contains('job-title') || el.classList.contains('company-name') || el.classList.contains('job-dates')) {
            const parentJob = el.closest('.job') || el.closest('.entry');
            const parentKey = parentJob.classList[1];
            key = `${parentKey}-${el.classList[0].replace('editable-', '')}`;
        } else if (el.classList.contains('ref-name') || el.classList.contains('ref-company') || el.classList.contains('ref-contact-phone') || el.classList.contains('ref-contact-email')) {
            const parentRef = el.closest('.reference-item');
            const parentKey = parentRef.classList[1];
            key = `${parentKey}-${el.classList[0].replace('editable-', '')}`;
        } else {
            key = el.classList[0].replace('editable-', '');
        }

        resumeData[key] = el.textContent.trim();
    });

    localStorage.setItem("donnaStroupeResume", JSON.stringify(resumeData));
}

function loadResumeData() {
    const storedData = JSON.parse(localStorage.getItem("donnaStroupeResume"));

    if (storedData) {
        for (const key in storedData) {
            let el = document.querySelector(`.${key}`);

            if (key.startsWith('skills-') || key.startsWith('languages-') || key.startsWith('job-description-')) {
                const parentClass = key.includes('skills') ? '.editable-skills' : key.includes('languages') ? '.editable-languages' : '.job-description';
                const index = parseInt(key.split('-').pop());
                el = document.querySelector(parentClass).children[index];
            } else if (key.startsWith('editable-job') || key.startsWith('editable-degree') || key.startsWith('editable-reference')) {
                const [parentKey, subKey] = key.split('-');
                el = document.querySelector(`.${parentKey} .${subKey}`);
                if (!el) {
                     el = document.querySelector(`.${parentKey} .${subKey.replace('contact', 'contact-')}`);
                }
            } else {
                el = document.querySelector(`.${key}`);
            }

            if (el) {
                el.textContent = storedData[key];
            }
        }
    }
}