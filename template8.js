window.addEventListener("DOMContentLoaded", () => {
    // 1. Load Data on Startup
    loadResumeData();

    // 2. Set up Auto-Save on Input
    // Listen for any input event inside the main container to trigger a save
    document.querySelector(".resume-container").addEventListener('input', saveResumeData);
});

// Function to save data to Local Storage
function saveResumeData() {
    const resumeData = {};
    const keyPrefix = "claudiaAlvesResume_";

    // 1. Top-Level Fields
    document.querySelectorAll('.editable-name, .editable-title, .editable-about-summary').forEach(el => {
        const key = el.classList[0].replace('editable-', '');
        resumeData[key] = el.textContent.trim();
    });
    
    // Save all section headings
    document.querySelectorAll('.section-heading-zigzag h3').forEach(el => {
        const section = el.closest('.section').classList[1]; // e.g., about-me
        resumeData[`${section}-heading`] = el.textContent.trim();
    });

    // 2. Contact Information (List Items)
    document.querySelectorAll('.section.contact li').forEach(el => {
        const key = el.classList[0].replace('editable-contact-', '');
        // Clean up the text by removing the icon content (a complex task, so we focus on text)
        const textContent = el.textContent.replace(/\s\s+/g, ' ').trim(); 
        resumeData[key] = textContent;
    });

    // 3. Experience Entries
    document.querySelectorAll('.section.experience .job-item').forEach((job, index) => {
        const jobKey = `job-${index + 1}`;
        resumeData[`${jobKey}-company`] = job.querySelector('.company') ? job.querySelector('.company').textContent.trim() : '';
        resumeData[`${jobKey}-role`] = job.querySelector('.role') ? job.querySelector('.role').textContent.trim() : '';
        resumeData[`${jobKey}-dates`] = job.querySelector('.dates') ? job.querySelector('.dates').textContent.trim() : '';
    });

    // 4. Education Entries
    document.querySelectorAll('.section.education .edu-item').forEach((edu, index) => {
        const eduKey = `edu-${index + 1}`;
        resumeData[`${eduKey}-school`] = edu.querySelector('.school') ? edu.querySelector('.school').textContent.trim() : '';
        resumeData[`${eduKey}-dates`] = edu.querySelector('.dates') ? edu.querySelector('.dates').textContent.trim() : '';
    });
    
    // 5. Skills (Name, Percentage, and Bar Width)
    document.querySelectorAll('.section.skills .skill-bar-item').forEach((skill, index) => {
        const skillKey = `skill-${index + 1}`;
        const percentageText = skill.querySelector('.skill-percentage').textContent.trim().replace('%', '');
        const percentage = parseInt(percentageText, 10);
        
        resumeData[`${skillKey}-name`] = skill.querySelector('.skill-name') ? skill.querySelector('.skill-name').textContent.trim() : '';
        resumeData[`${skillKey}-percentage`] = percentageText;
        resumeData[`${skillKey}-level`] = isNaN(percentage) ? 0 : percentage;
    });

    localStorage.setItem(keyPrefix, JSON.stringify(resumeData));
}

// Function to load data from Local Storage
function loadResumeData() {
    const keyPrefix = "claudiaAlvesResume_";
    const storedData = JSON.parse(localStorage.getItem(keyPrefix));

    if (!storedData) return;

    // 1. Top-Level Fields
    for (const key of ['name', 'title', 'about-summary']) {
        const selector = `.editable-${key}`;
        const el = document.querySelector(selector);
        if (el && storedData[key]) {
            el.textContent = storedData[key];
        }
    }
    
    // Restore section headings
    document.querySelectorAll('.section-heading-zigzag h3').forEach(el => {
        const section = el.closest('.section').classList[1];
        const key = `${section}-heading`;
        if (storedData[key]) {
            el.textContent = storedData[key];
        }
    });

    // 2. Contact Information (Needs special handling for icons)
    const contacts = [
        { key: 'phone', selector: '.editable-contact-phone', icon: 'fas fa-phone-alt' },
        { key: 'email', selector: '.editable-contact-email', icon: 'fas fa-envelope' },
        { key: 'address', selector: '.editable-contact-address', icon: 'fas fa-map-marker-alt' }
    ];
    
    contacts.forEach(({ key, selector, icon }) => {
        const el = document.querySelector(selector);
        if (el && storedData[key]) {
            // Restore content and keep the icon
            el.innerHTML = `<i class="${icon}"></i> ${storedData[key]}`;
        }
    });

    // 3. Experience Entries
    document.querySelectorAll('.section.experience .job-item').forEach((job, index) => {
        const jobKey = `job-${index + 1}`;
        if (storedData[`${jobKey}-company`]) { job.querySelector('.company').textContent = storedData[`${jobKey}-company`]; }
        if (storedData[`${jobKey}-role`]) { job.querySelector('.role').textContent = storedData[`${jobKey}-role`]; }
        if (storedData[`${jobKey}-dates`]) { job.querySelector('.dates').textContent = storedData[`${jobKey}-dates`]; }
    });

    // 4. Education Entries
    document.querySelectorAll('.section.education .edu-item').forEach((edu, index) => {
        const eduKey = `edu-${index + 1}`;
        if (storedData[`${eduKey}-school`]) { edu.querySelector('.school').textContent = storedData[`${eduKey}-school`]; }
        if (storedData[`${eduKey}-dates`]) { edu.querySelector('.dates').textContent = storedData[`${eduKey}-dates`]; }
    });
    
    // 5. Skills (Name, Percentage, and Bar Width)
    document.querySelectorAll('.section.skills .skill-bar-item').forEach((skill, index) => {
        const skillKey = `skill-${index + 1}`;
        const barElement = skill.querySelector('.skill-bar-level');
        
        if (storedData[`${skillKey}-name`]) {
            skill.querySelector('.skill-name').textContent = storedData[`${skillKey}-name`];
        }
        
        if (storedData[`${skillKey}-percentage`]) {
            skill.querySelector('.skill-percentage').textContent = storedData[`${skillKey}-percentage`];
        }

        if (storedData[`${skillKey}-level`] && barElement) {
            const level = storedData[`${skillKey}-level`];
            // Update CSS width and data-level attribute for the bar visualization
            barElement.style.width = `${level}%`;
            barElement.setAttribute('data-level', level);
        }
    });
}