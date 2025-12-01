const form = document.getElementById('subscribeForm');
const emailInput = document.getElementById('emailInput');
const dialog = document.getElementById('successDialog');
const userEmail = document.getElementById('userEmail');
const closeDialog = document.getElementById('closeDialog');

const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const emailValue = emailInput.value.trim();

    if(emailRegex.test(emailValue)) {
        userEmail.textContent = emailValue;
        form.style.display = 'none';
        dialog.showModal();
    } else {
        alert('Будь ласка, введіть правильний email.');
    }
});

closeDialog.addEventListener('click', () => {
    dialog.close();
    form.style.display = 'block';
    emailInput.value = '';
});
