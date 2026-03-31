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
    const keyPrefix = "donnaStroupeResume_";

    // 1. Simple Top-Level Fields (Name, Title, Profile Summary, Section Headings)
    document.querySelectorAll('.editable-name, .editable-title, .editable-profile-summary').forEach(el => {
        const key = el.classList[0].replace('editable-', '');
        resumeData[key] = el.textContent.trim();
    });
    
    // Save all main section headings (if you want to allow them to be edited)
    document.querySelectorAll('.main-area .section-heading').forEach(el => {
        const key = el.parentElement.classList[1] + '-heading'; // e.g., education-heading
        // Clean up the text by removing the icon content
        resumeData[key] = el.textContent.replace('▶', '').trim();
    });
    
    // Save sidebar section titles
    document.querySelectorAll('.sidebar .section-title').forEach(el => {
        const key = el.parentElement.classList[1] + '-title';
        resumeData[key] = el.textContent.trim();
    });

    // 2. Contact Information (List Items)
    document.querySelectorAll('.section.contact-me li').forEach(el => {
        const key = el.classList[0].replace('editable-contact-', '');
        // Clean up the text by removing the icon content
        const textContent = el.textContent.replace(/(\s*\+\d+-\d+-\d+)|(\s*hello@reallygreatsite.com)|(\s*\d+ Anywhere St., Any City, ST \d+)/, '').trim(); 
        resumeData[key] = textContent;
    });

    // 3. Education Entries
    document.querySelectorAll('.section.education .item').forEach((item, index) => {
        const entryKey = `degree-${index + 1}`;
        resumeData[`${entryKey}-school`] = item.querySelector('.school') ? item.querySelector('.school').textContent.trim() : '';
        resumeData[`${entryKey}-details`] = item.querySelector('.details') ? item.querySelector('.details').textContent.trim() : '';
        resumeData[`${entryKey}-dates`] = item.querySelector('.dates') ? item.querySelector('.dates').textContent.trim() : '';
    });
    
    // 4. Language List Items
    document.querySelectorAll('.editable-language li').forEach((el, index) => {
        resumeData[`language-${index + 1}`] = el.textContent.trim();
    });

    // 5. Computer Skills List Items
    document.querySelectorAll('.editable-computer-skills li').forEach((el, index) => {
        resumeData[`computer-skill-${index + 1}`] = el.textContent.trim();
    });
    
    // 6. Volunteer Experience
    document.querySelectorAll('.section.volunteer-experience .item').forEach((item, index) => {
        const entryKey = `volunteer-${index + 1}`;
        resumeData[`${entryKey}-school`] = item.querySelector('.school') ? item.querySelector('.school').textContent.trim() : '';
        resumeData[`${entryKey}-details`] = item.querySelector('.details') ? item.querySelector('.details').textContent.trim() : '';
    });


    localStorage.setItem(keyPrefix, JSON.stringify(resumeData));
}

// Function to load data from Local Storage
function loadResumeData() {
    const keyPrefix = "donnaStroupeResume_";
    const storedData = JSON.parse(localStorage.getItem(keyPrefix));

    if (!storedData) return;

    // 1. Simple Top-Level Fields
    for (const key of ['name', 'title', 'profile-summary']) {
        const selector = `.editable-${key}`;
        const el = document.querySelector(selector);
        if (el && storedData[key]) {
            el.textContent = storedData[key];
        }
    }
    
    // Restore sidebar section titles
    document.querySelectorAll('.sidebar .section-title').forEach(el => {
        const key = el.parentElement.classList[1] + '-title';
        if (storedData[key]) {
            el.textContent = storedData[key];
        }
    });
    
    // Restore main section headings (needs special handling for icons)
    document.querySelectorAll('.main-area .section-heading').forEach(el => {
        const key = el.parentElement.classList[1] + '-heading';
        if (storedData[key]) {
             el.innerHTML = `<i class="fas fa-angle-right"></i> ${storedData[key]}`;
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
            el.innerHTML = `<i class="${icon}"></i> ${storedData[key]}`;
        }
    });


    // 3. Education Entries
    document.querySelectorAll('.section.education .item').forEach((item, index) => {
        const entryKey = `degree-${index + 1}`;
        if (storedData[`${entryKey}-school`]) { item.querySelector('.school').textContent = storedData[`${entryKey}-school`]; }
        if (storedData[`${entryKey}-details`]) { item.querySelector('.details').textContent = storedData[`${entryKey}-details`]; }
        if (storedData[`${entryKey}-dates`]) { 
             const datesEl = item.querySelector('.dates');
             if (datesEl) datesEl.textContent = storedData[`${entryKey}-dates`];
        }
    });
    
    // 4. Language List Items
    document.querySelectorAll('.editable-language li').forEach((el, index) => {
        const key = `language-${index + 1}`;
        if (storedData[key]) { el.textContent = storedData[key]; }
    });

    // 5. Computer Skills List Items
    document.querySelectorAll('.editable-computer-skills li').forEach((el, index) => {
        const key = `computer-skill-${index + 1}`;
        if (storedData[key]) { el.textContent = storedData[key]; }
    });
    
    // 6. Volunteer Experience
    document.querySelectorAll('.section.volunteer-experience .item').forEach((item, index) => {
        const entryKey = `volunteer-${index + 1}`;
        if (storedData[`${entryKey}-school`]) { item.querySelector('.school').textContent = storedData[`${entryKey}-school`]; }
        if (storedData[`${entryKey}-details`]) { item.querySelector('.details').textContent = storedData[`${entryKey}-details`]; }
    });
}