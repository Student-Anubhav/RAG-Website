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
    const keyPrefix = "lornaAlvaradoResume_"; // Use a unique prefix

    // 1. Simple Top-Level Fields
    document.querySelectorAll('.editable-name, .editable-title, .editable-about-summary, .section-title, .editable-contact-phone, .editable-contact-email, .editable-contact-address').forEach(el => {
        const key = el.classList[0].replace('editable-', '');
        resumeData[key] = el.textContent.trim();
    });

    // 2. Skills (List Items)
    document.querySelectorAll('.editable-skills li').forEach((el, index) => {
        resumeData[`skill-${index}`] = el.textContent.trim();
    });

    // 3. Education Entries
    document.querySelectorAll('.section.education .entry').forEach((entry, index) => {
        const entryKey = `degree-${index + 1}`;
        resumeData[`${entryKey}-title`] = entry.querySelector('.degree-title') ? entry.querySelector('.degree-title').textContent.trim() : '';
        resumeData[`${entryKey}-dates`] = entry.querySelector('.school-dates') ? entry.querySelector('.school-dates').textContent.trim() : '';
        resumeData[`${entryKey}-details`] = entry.querySelector('.details') ? entry.querySelector('.details').textContent.trim() : '';
    });

    // 4. Experience Entries
    document.querySelectorAll('.section.experience .entry').forEach((entry, index) => {
        const entryKey = `job-${index + 1}`;
        resumeData[`${entryKey}-title`] = entry.querySelector('.job-title') ? entry.querySelector('.job-title').textContent.trim() : '';
        resumeData[`${entryKey}-dates`] = entry.querySelector('.company-dates') ? entry.querySelector('.company-dates').textContent.trim() : '';
        resumeData[`${entryKey}-details`] = entry.querySelector('.details') ? entry.querySelector('.details').textContent.trim() : '';
    });
    
    // 5. Reference Entries
    document.querySelectorAll('.section.references .reference-item').forEach((ref, index) => {
        const refKey = `ref-${index + 1}`;
        resumeData[`${refKey}-name`] = ref.querySelector('.ref-name') ? ref.querySelector('.ref-name').textContent.trim() : '';
        resumeData[`${refKey}-company`] = ref.querySelector('.ref-company') ? ref.querySelector('.ref-company').textContent.trim() : '';
        resumeData[`${refKey}-phone`] = ref.querySelector('.ref-phone') ? ref.querySelector('.ref-phone').textContent.trim() : '';
        resumeData[`${refKey}-email`] = ref.querySelector('.ref-email') ? ref.querySelector('.ref-email').textContent.trim() : '';
    });


    localStorage.setItem(keyPrefix, JSON.stringify(resumeData));
}

// Function to load data from Local Storage
function loadResumeData() {
    const keyPrefix = "lornaAlvaradoResume_";
    const storedData = JSON.parse(localStorage.getItem(keyPrefix));

    if (!storedData) return;

    // 1. Simple Top-Level Fields
    for (const key of ['name', 'title', 'about-summary', 'contact-phone', 'contact-email', 'contact-address']) {
        const selector = `.editable-${key}`;
        const el = document.querySelector(selector);
        if (el && storedData[key]) {
            el.textContent = storedData[key];
        }
    }
    
    // 2. Skills (List Items)
    document.querySelectorAll('.editable-skills li').forEach((el, index) => {
        const key = `skill-${index}`;
        if (storedData[key]) {
            el.textContent = storedData[key];
        }
    });

    // 3. Education Entries
    document.querySelectorAll('.section.education .entry').forEach((entry, index) => {
        const entryKey = `degree-${index + 1}`;
        if (storedData[`${entryKey}-title`]) { entry.querySelector('.degree-title').textContent = storedData[`${entryKey}-title`]; }
        if (storedData[`${entryKey}-dates`]) { entry.querySelector('.school-dates').textContent = storedData[`${entryKey}-dates`]; }
        if (storedData[`${entryKey}-details`]) { entry.querySelector('.details').textContent = storedData[`${entryKey}-details`]; }
    });

    // 4. Experience Entries
    document.querySelectorAll('.section.experience .entry').forEach((entry, index) => {
        const entryKey = `job-${index + 1}`;
        if (storedData[`${entryKey}-title`]) { entry.querySelector('.job-title').textContent = storedData[`${entryKey}-title`]; }
        if (storedData[`${entryKey}-dates`]) { entry.querySelector('.company-dates').textContent = storedData[`${entryKey}-dates`]; }
        if (storedData[`${entryKey}-details`]) { 
             const detailsEl = entry.querySelector('.details');
             if (detailsEl) detailsEl.textContent = storedData[`${entryKey}-details`];
        }
    });
    
    // 5. Reference Entries
    document.querySelectorAll('.section.references .reference-item').forEach((ref, index) => {
        const refKey = `ref-${index + 1}`;
        if (storedData[`${refKey}-name`]) { ref.querySelector('.ref-name').textContent = storedData[`${refKey}-name`]; }
        if (storedData[`${refKey}-company`]) { ref.querySelector('.ref-company').textContent = storedData[`${refKey}-company`]; }
        if (storedData[`${refKey}-phone`]) { ref.querySelector('.ref-phone').textContent = storedData[`${refKey}-phone`]; }
        if (storedData[`${refKey}-email`]) { ref.querySelector('.ref-email').textContent = storedData[`${refKey}-email`]; }
    });
}