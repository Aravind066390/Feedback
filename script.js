document.addEventListener('DOMContentLoaded', function() {
    // =========================================================================
    // CONFIG: Edit ONLY the values in this block, then save
    // =========================================================================
    const CONFIG = {
        publicKey: "NZVzL0pTrEdtxCor-",
        serviceId: "service_2zqbwko",
        templateId: "template_zlsg7xj",
        toEmail: "markusfeedbacks@gmail.com"
    };
    // =========================================================================

    if (typeof emailjs !== 'undefined') {
        emailjs.init({
            publicKey: CONFIG.publicKey
        });
    }

    const form = document.getElementById('feedbackForm');
    const submitBtn = document.getElementById('submitBtn');
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.classList.add('toast', type);
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode === toastContainer) {
                    toastContainer.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showToast('Please fill in all fields', 'error');
            return;
        }

        if (
            !CONFIG.publicKey || CONFIG.publicKey.startsWith("PASTE_") ||
            !CONFIG.serviceId || CONFIG.serviceId.startsWith("PASTE_") ||
            !CONFIG.templateId || CONFIG.templateId.startsWith("PASTE_")
        ) {
            showToast('Set publicKey, serviceId, and templateId in CONFIG first.', 'error');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        emailjs.send(
            CONFIG.serviceId,
            CONFIG.templateId,
            {
                from_name: name,
                from_email: email,
                to_email: CONFIG.toEmail,
                message: message
            },
            {
                publicKey: CONFIG.publicKey
            }
        ).then(
            function() {
                showToast('Feedback submitted successfully!');
                form.reset();
            },
            function(error) {
                const detail = error?.text || error?.message || JSON.stringify(error);
                console.error('EmailJS Error:', error);
                showToast(`Failed: ${detail}`, 'error');
            }
        ).finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Feedback';
        });
    });
});
