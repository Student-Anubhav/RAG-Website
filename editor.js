// --- Template load ---
const params = new URLSearchParams(window.location.search);
const template = params.get("template");

// --- Get iframe ---
const frame = document.getElementById("resumeFrame");
frame.src = `TEMPLATE/${template}/${template}.html`;

// --- When iframe loads ---
frame.onload = async function () {
    const innerDoc = frame.contentDocument || frame.contentWindow.document;

    // --- CSS inject ---
    try {
        const response = await fetch(`TEMPLATE/${template}/${template}.css`);
        const cssText = await response.text();
        const styleTag = innerDoc.createElement("style");
        styleTag.textContent = cssText;
        innerDoc.head.appendChild(styleTag);

        console.log("✅ CSS loaded successfully");
    } catch (err) {
        console.error("❌ CSS load error:", err);
    }

    // --- Editable text fields setup ---
    const editableElements = innerDoc.querySelectorAll("[contenteditable='true']");
    editableElements.forEach(el => {
        // NOTE: Inline outline style ko remove kiya hai.
        // Blue outline ab CSS file ke :focus selector se aayegi.
        el.style.cursor = "text"; 
        
        // Ensure the editable-field class is added for the print styles to work
        if (!el.classList.contains('editable-field')) {
            el.classList.add('editable-field');
        }
    });

    // --- IMAGE REAL-TIME EDIT ---
    const img = innerDoc.getElementById("profile-photo");
    if (img) {
        img.style.cursor = "pointer";
        img.title = "Click to change photo";

        img.addEventListener("click", () => {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";

            input.onchange = () => {
                const file = input.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = e => {
                        img.src = e.target.result; // real-time change
                    };
                    reader.readAsDataURL(file);
                }
            };

            input.click();
        });
    }
};

// --- DOWNLOAD ---
document.getElementById("downloadBtn").addEventListener("click", async () => {
    const iframe = document.getElementById("resumeFrame");
    const innerDoc = iframe.contentWindow.document;

    // --- Inline CSS for download ---
    let cssText = "";
    try {
        const response = await fetch(`TEMPLATE/${template}/${template}.css`);
        cssText = await response.text();
        
        // **IMPORTANT:** resume_styles.css (containing @media print) ko bhi include karo 
        // agar woh template-specific CSS mein nahi hai.
        // Yahaan hum sirf template-specific CSS use kar rahe hain.
        
    } catch (err) {
        console.error("CSS fetch for download failed:", err);
    }

    const styleTag = `<style>${cssText}</style>`;

    // --- Full HTML with head + body ---
    const fullHTML = `
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Resume - ${template}</title>
                ${styleTag}
            </head>
            <body>
                ${innerDoc.body.innerHTML}
            </body>
        </html>
    `;

    // --- Download blob ---
    const blob = new Blob([fullHTML], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${template}.html`;
    link.click();
});
