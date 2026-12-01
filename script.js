document.addEventListener('DOMContentLoaded', function() {
    // 1. PUBLIC KEY -> Found in EmailJS Dashboard: Account > API Keys
    const PUBLIC_KEY = "3iDRLwwn_yUQ-WlTf";

    emailjs.init({
        publicKey: 3iDRLwwn_yUQ-WlTf
    });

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

        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        emailjs.send(
            'YOUR_SERVICE_ID',    // 2. SERVICE ID -> Found in Dashboard: Email Services
            'YOUR_TEMPLATE_ID',   // 3. TEMPLATE ID -> Found in Dashboard: Email Templates
            {
                from_name: name,
                from_email: email,
                message: message
            }
        ).then(
            function(response) {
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
