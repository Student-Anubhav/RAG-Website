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
    const keyPrefix = "catrineZivResume_";

    // 1. Simple Top-Level Fields (Name, Title, Profile Summary, Section Headings)
    document.querySelectorAll('.editable-name, .editable-title, .editable-profile-summary, .section-heading, .section-title').forEach(el => {
        const key = el.classList[0].replace('editable-', '') || el.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        resumeData[key] = el.textContent.trim();
    });
    
    // 2. Footer Contact Information (Phone, Email, Website)
    document.querySelectorAll('.contact-footer span').forEach(el => {
        // Use a regex to extract text content, cleaning up the icon part
        const textContent = el.textContent.replace(/\s\s+/g, ' ').trim(); 
        const key = el.classList[0].replace('editable-contact-', '');
        resumeData[key] = textContent;
    });

    // 3. Skills List Items
    document.querySelectorAll('.editable-skills li').forEach((el, index) => {
        resumeData[`skill-${index + 1}`] = el.textContent.trim();
    });

    // 4. Awards List Items
    document.querySelectorAll('.editable-awards li').forEach((el, index) => {
        resumeData[`award-${index + 1}`] = el.textContent.trim();
    });
    
    // 5. Experience Entries
    document.querySelectorAll('.section.work-experience .job').forEach((job, index) => {
        const jobKey = `job-${index + 1}`;
        resumeData[`${jobKey}-title`] = job.querySelector('.job-title') ? job.querySelector('.job-title').textContent.trim() : '';
        resumeData[`${jobKey}-dates`] = job.querySelector('.company-dates') ? job.querySelector('.company-dates').textContent.trim() : '';
        
        // Job Description (List Items)
        job.querySelectorAll('.job-description li').forEach((li, liIndex) => {
            resumeData[`${jobKey}-desc-${liIndex + 1}`] = li.textContent.trim();
        });
    });

    // 6. Education Entries
    document.querySelectorAll('.section.education .degree').forEach((degree, index) => {
        const degreeKey = `degree-${index + 1}`;
        resumeData[`${degreeKey}-school`] = degree.querySelector('.school') ? degree.querySelector('.school').textContent.trim() : '';
        resumeData[`${degreeKey}-title`] = degree.querySelector('.degree-title') ? degree.querySelector('.degree-title').textContent.trim() : '';
        
        // Degree Details (List Items)
        degree.querySelectorAll('.degree-details li').forEach((li, liIndex) => {
            resumeData[`${degreeKey}-detail-${liIndex + 1}`] = li.textContent.trim();
        });
    });


    localStorage.setItem(keyPrefix, JSON.stringify(resumeData));
}

// Function to load data from Local Storage
function loadResumeData() {
    const keyPrefix = "catrineZivResume_";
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
    
    // 2. Footer Contact Information (Special handling for icons)
    const phoneEl = document.querySelector('.editable-contact-phone');
    if (phoneEl && storedData['phone']) {
        phoneEl.innerHTML = `<i class="fas fa-phone-alt"></i> ${storedData['phone']}`;
    }
    const emailEl = document.querySelector('.editable-contact-email');
    if (emailEl && storedData['email']) {
        emailEl.innerHTML = `<i class="fas fa-envelope"></i> ${storedData['email']}`;
    }
    const websiteEl = document.querySelector('.editable-contact-website');
    if (websiteEl && storedData['website']) {
        websiteEl.innerHTML = `<i class="fas fa-globe"></i> ${storedData['website']}`;
    }

    // 3. Skills List Items
    document.querySelectorAll('.editable-skills li').forEach((el, index) => {
        const key = `skill-${index + 1}`;
        if (storedData[key]) { el.textContent = storedData[key]; }
    });

    // 4. Awards List Items
    document.querySelectorAll('.editable-awards li').forEach((el, index) => {
        const key = `award-${index + 1}`;
        if (storedData[key]) { el.textContent = storedData[key]; }
    });
    
    // 5. Experience Entries
    document.querySelectorAll('.section.work-experience .job').forEach((job, index) => {
        const jobKey = `job-${index + 1}`;
        if (storedData[`${jobKey}-title`]) { job.querySelector('.job-title').textContent = storedData[`${jobKey}-title`]; }
        if (storedData[`${jobKey}-dates`]) { job.querySelector('.company-dates').textContent = storedData[`${jobKey}-dates`]; }
        
        // Job Description (List Items)
        job.querySelectorAll('.job-description li').forEach((li, liIndex) => {
            const descKey = `${jobKey}-desc-${liIndex + 1}`;
            if (storedData[descKey]) { li.textContent = storedData[descKey]; }
        });
    });

    // 6. Education Entries
    document.querySelectorAll('.section.education .degree').forEach((degree, index) => {
        const degreeKey = `degree-${index + 1}`;
        if (storedData[`${degreeKey}-school`]) { degree.querySelector('.school').textContent = storedData[`${degreeKey}-school`]; }
        if (storedData[`${degreeKey}-title`]) { degree.querySelector('.degree-title').textContent = storedData[`${degreeKey}-title`]; }
        
        // Degree Details (List Items)
        degree.querySelectorAll('.degree-details li').forEach((li, liIndex) => {
            const detailKey = `${degreeKey}-detail-${liIndex + 1}`;
            if (storedData[detailKey]) { li.textContent = storedData[detailKey]; }
        });
    });
}