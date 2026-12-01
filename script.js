document.addEventListener('DOMContentLoaded', function() {
    const PUBLIC_KEY = "3iDRLwwn_yUQ-WlTf";

    // Supports both EmailJS v4 (object) and v3 (string)
    if (typeof emailjs !== 'undefined') {
        try {
            emailjs.init({ publicKey: PUBLIC_KEY });
        } catch (_) {
            emailjs.init(PUBLIC_KEY);
        }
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

        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        emailjs.send(
            'service_2zqbwko',
            'template_5gl88ss',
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
