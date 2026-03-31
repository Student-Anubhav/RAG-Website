window.addEventListener("DOMContentLoaded", () => {
    // 1. Load Data on Startup
    loadResumeData();

    // 2. Set up Auto-Save on Input
    document.querySelector(".resume-container").addEventListener('input', saveResumeData);
});

// Function to save data to Local Storage
function saveResumeData() {
    const resumeData = {};
    const keyPrefix = "oliviaWilsonResume_";

    // 1. Simple Top-Level Fields
    document.querySelectorAll('.editable-name, .editable-title, .editable-profile-summary, .editable-contact-phone, .editable-contact-email, .editable-contact-website').forEach(el => {
        const key = el.classList[0].replace('editable-', '');
        // Clean up text content by removing the font-awesome icon text/HTML
        const cleanText = el.textContent.replace(/(\+\d+-\d+-\d+)|(hello@reallygreatsite.com)|(www.reallygreatsite.com)/, '').trim();
        resumeData[key] = cleanText;
    });

    // 2. Expertise List Items
    document.querySelectorAll('.editable-expertise li').forEach((el, index) => {
        resumeData[`expertise-${index + 1}`] = el.textContent.trim();
    });
    
    // 3. Language List Items
    document.querySelectorAll('.editable-language li').forEach((el, index) => {
        resumeData[`language-${index + 1}`] = el.textContent.trim();
    });

    // 4. Education Entries
    document.querySelectorAll('.section.education .entry').forEach((entry, index) => {
        const entryKey = `degree-${index + 1}`;
        resumeData[`${entryKey}-school`] = entry.querySelector('.school') ? entry.querySelector('.school').textContent.trim() : '';
        resumeData[`${entryKey}-details`] = entry.querySelector('.details') ? entry.querySelector('.details').textContent.trim() : '';
        resumeData[`${entryKey}-dates`] = entry.querySelector('.dates') ? entry.querySelector('.dates').textContent.trim() : '';
    });

    // 5. Experience Entries
    document.querySelectorAll('.section.work-experience .job').forEach((job, index) => {
        const jobKey = `job-${index + 1}`;
        resumeData[`${jobKey}-company`] = job.querySelector('.company') ? job.querySelector('.company').textContent.trim() : '';
        resumeData[`${jobKey}-dates`] = job.querySelector('.dates') ? job.querySelector('.dates').textContent.trim() : '';
        resumeData[`${jobKey}-title`] = job.querySelector('.job-title') ? job.querySelector('.job-title').textContent.trim() : '';
        
        // Job Description (List Items) - Only save if the list exists
        job.querySelectorAll('.job-description li').forEach((li, liIndex) => {
            resumeData[`${jobKey}-desc-${liIndex + 1}`] = li.textContent.trim();
        });
    });
    
    // 6. Reference Entries
    document.querySelectorAll('.section.references .reference-item').forEach((ref, index) => {
        const refKey = `ref-${index + 1}`;
        resumeData[`${refKey}-name`] = ref.querySelector('.ref-name') ? ref.querySelector('.ref-name').textContent.trim() : '';
        resumeData[`${refKey}-company`] = ref.querySelector('.ref-company') ? ref.querySelector('.ref-company').textContent.trim() : '';
        // Note: The original HTML used .ref-contact for both phone and email. 
        // We'll target them by index for simplicity.
        const contacts = ref.querySelectorAll('.ref-contact');
        if (contacts.length > 0) resumeData[`${refKey}-phone`] = contacts[0].textContent.trim();
        if (contacts.length > 1) resumeData[`${refKey}-email`] = contacts[1].textContent.trim();
    });


    localStorage.setItem(keyPrefix, JSON.stringify(resumeData));
}

// Function to load data from Local Storage
function loadResumeData() {
    const keyPrefix = "oliviaWilsonResume_";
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
    
    // Restore Contact Info (needs special handling for icons)
    const phoneEl = document.querySelector('.editable-contact-phone');
    if (phoneEl && storedData['contact-phone']) {
        phoneEl.innerHTML = `<i class="fas fa-phone-alt"></i> ${storedData['contact-phone']}`;
    }
    const emailEl = document.querySelector('.editable-contact-email');
    if (emailEl && storedData['contact-email']) {
        emailEl.innerHTML = `<i class="fas fa-envelope"></i> ${storedData['contact-email']}`;
    }
    const websiteEl = document.querySelector('.editable-contact-website');
    if (websiteEl && storedData['contact-website']) {
        websiteEl.innerHTML = `<i class="fas fa-globe"></i> ${storedData['contact-website']}`;
    }

    // 2. Expertise List Items
    document.querySelectorAll('.editable-expertise li').forEach((el, index) => {
        const key = `expertise-${index + 1}`;
        if (storedData[key]) { el.textContent = storedData[key]; }
    });

    // 3. Language List Items
    document.querySelectorAll('.editable-language li').forEach((el, index) => {
        const key = `language-${index + 1}`;
        if (storedData[key]) { el.textContent = storedData[key]; }
    });
    
    // 4. Education Entries
    document.querySelectorAll('.section.education .entry').forEach((entry, index) => {
        const entryKey = `degree-${index + 1}`;
        if (storedData[`${entryKey}-school`]) { entry.querySelector('.school').textContent = storedData[`${entryKey}-school`]; }
        if (storedData[`${entryKey}-details`]) { entry.querySelector('.details').textContent = storedData[`${entryKey}-details`]; }
        if (storedData[`${entryKey}-dates`]) { entry.querySelector('.dates').textContent = storedData[`${entryKey}-dates`]; }
    });

    // 5. Experience Entries
    document.querySelectorAll('.section.work-experience .job').forEach((job, index) => {
        const jobKey = `job-${index + 1}`;
        if (storedData[`${jobKey}-company`]) { job.querySelector('.company').textContent = storedData[`${jobKey}-company`]; }
        if (storedData[`${jobKey}-dates`]) { job.querySelector('.dates').textContent = storedData[`${jobKey}-dates`]; }
        if (storedData[`${jobKey}-title`]) { job.querySelector('.job-title').textContent = storedData[`${jobKey}-title`]; }
        
        // Job Description (List Items)
        job.querySelectorAll('.job-description li').forEach((li, liIndex) => {
            const descKey = `${jobKey}-desc-${liIndex + 1}`;
            if (storedData[descKey]) { li.textContent = storedData[descKey]; }
        });
    });
    
    // 6. Reference Entries
    document.querySelectorAll('.section.references .reference-item').forEach((ref, index) => {
        const refKey = `ref-${index + 1}`;
        if (storedData[`${refKey}-name`]) { ref.querySelector('.ref-name').textContent = storedData[`${refKey}-name`]; }
        if (storedData[`${refKey}-company`]) { ref.querySelector('.ref-company').textContent = storedData[`${refKey}-company`]; }
        
        const contacts = ref.querySelectorAll('.ref-contact');
        if (contacts.length > 0 && storedData[`${refKey}-phone`]) { 
            contacts[0].textContent = storedData[`${refKey}-phone`]; 
        }
        if (contacts.length > 1 && storedData[`${refKey}-email`]) { 
            contacts[1].textContent = storedData[`${refKey}-email`]; 
        }
    });
}