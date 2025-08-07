function validateForm() {
    let valid = true;

    // Validate name
    const name = document.getElementById('name').value;
    const nameError = document.getElementById('nameError');
    if (name.trim() === '') {
        nameError.textContent = 'El nombre es obligatorio';
        valid = false;
    } else {
        nameError.textContent = '';
    }

    // Validate email
    const email = document.getElementById('email').value;
    const emailError = document.getElementById('emailError');
    const emailPattern = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = 'Introduce un correo electrónico válido';
        valid = false;
    } else {
        emailError.textContent = '';
    }

    // Validate subject
    const subject = document.getElementById('subject').value;
    const subjectError = document.getElementById('subjectError');
    if (subject.trim() === '') {
        subjectError.textContent = 'El asunto es obligatorio';
        valid = false;
    } else {
        subjectError.textContent = '';
    }

    // Validate message
    const message = document.getElementById('message').value;
    const messageError = document.getElementById('messageError');
    if (message.trim() === '') {
        messageError.textContent = 'El mensaje es obligatorio';
        valid = false;
    } else {
        messageError.textContent = '';
    }

    if (valid) {
        document.getElementById('contactForm').submit();
    }
  }