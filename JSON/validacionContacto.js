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

    // Validate apellido
    const apellido = document.getElementById('apellido').value;
    const apellidoError = document.getElementById('apellidoError');
    if (apellido.trim() === '') {
        apellidoError.textContent = 'El apellido es obligatorio';
        valid = false;
    } else {
        apellidoError.textContent = '';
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

    // Validate date
    const date = document.getElementById('date').value;
    const dateError = document.getElementById('dateError');
    if (date.trim() === '') {
        dateError.textContent = 'La fecha es obligatoria';
        valid = false;
    } else {
        dateError.textContent = '';
    }

    if (valid) {
        GenerarContactoPDF();
        document.getElementById('contactForm').submit();
    }
    
    return valid; // Return the validation status
}

function GenerarContactoPDF() {
    // Obtener los valores de los campos del formulario
    const nombre = document.getElementById('name').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const email = document.getElementById('email').value.trim();
    const asunto = document.getElementById('subject').value.trim();
    const mensaje = document.getElementById('message').value.trim();
    const fecha = document.getElementById('date').value.trim();

    // Crear un nuevo documento PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    let y = 10;

    // Establecer la fuente y tamaño de letra
    doc.setFont('times');
    doc.setFontSize(18);
    doc.text(77, y, 'Formulario de Contacto');
    y += 10;

    // Añadir el contenido del formulario al PDF
    doc.setFontSize(12);
    doc.text(20, y, `Nombre: ${nombre}`);
    y += 10;
    doc.text(20, y, `Apellido: ${apellido}`);
    y += 10;
    doc.text(20, y, `Correo Electrónico: ${email}`);
    y += 10;
    doc.text(20, y, `Fecha: ${fecha}`);
    y += 10;
    doc.text(20, y, `Asunto: ${asunto}`);
    y += 10;
    doc.text(20, y, `Mensaje: ${mensaje}`);
    y += 10;

    // Guardar el PDF
    doc.save('FormularioContacto.pdf');
    Swal.fire('Generando PDF...');
}
