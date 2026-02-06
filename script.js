// Menu Mobile Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form validation and WhatsApp integration
const bookingForm = document.getElementById('bookingForm');

// Phone mask for Brazilian phone numbers
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length <= 10) {
        value = value.replace(/^(\d{2})(\d{4})(\d{4}).*/, '($1) $2-$3');
    } else {
        value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
    }
    
    e.target.value = value;
});

// Set minimum date to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

// Handle form submission
bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value
    };
    
    console.log('Dados do formulário:', formData); // Debug log
    
    // Validate form
    if (!validateForm(formData)) {
        return;
    }
    
    // Format date (dividindo a string para evitar qualquer problema de fuso)
    const dateParts = formData.date.split('-');
    const formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
    
    console.log('Data original:', formData.date); // Debug log
    console.log('Data formatada:', formattedDate); // Debug log
    
    // Create WhatsApp message
    const message = createWhatsAppMessage(formData, formattedDate);
    
    console.log('Mensagem criada:', decodeURIComponent(message)); // Debug log
    
    // Send to WhatsApp
    sendToWhatsApp(message);
});

// Form validation
function validateForm(data) {
    let isValid = true;
    
    // Remove previous error messages
    document.querySelectorAll('.error-message').forEach(msg => msg.remove());
    
    // Validate name
    if (data.name.length < 3) {
        showError('name', 'Por favor, digite seu nome completo');
        isValid = false;
    }
    
    // Validate phone
    const phoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/;
    if (!phoneRegex.test(data.phone)) {
        showError('phone', 'Por favor, digite um telefone válido');
        isValid = false;
    }
    
    // Validate service
    if (!data.service) {
        showError('service', 'Por favor, selecione um serviço');
        isValid = false;
    }
    
    // Validate date
    if (!data.date) {
        showError('date', 'Por favor, selecione uma data');
        isValid = false;
    }
    
    // Validate time
    if (!data.time) {
        showError('time', 'Por favor, selecione um horário');
        isValid = false;
    }
    
    return isValid;
}

// Show error message
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#ff6b9d';
    errorElement.style.fontSize = '0.9rem';
    errorElement.style.marginTop = '0.5rem';
    
    field.parentNode.appendChild(errorElement);
    field.style.borderColor = '#ff6b9d';
    
    // Remove error when user starts typing
    field.addEventListener('input', function () {
        errorElement.remove();
        field.style.borderColor = 'rgba(255, 107, 157, 0.3)';
    }, { once: true });
}

// Create WhatsApp message
function createWhatsAppMessage(data, formattedDate) {
    // Extract service name and price separately
    const serviceMatch = data.service.match(/(.+?)\s*-\s*R\$\s*([\d,]+)/);
    const serviceName = serviceMatch ? serviceMatch[1] : data.service;
    const servicePrice = serviceMatch ? `R$ ${serviceMatch[2]}` : '';
    
    const message = `*🎉 NOVO AGENDAMENTO - STUDIO BELLISSA* 🎉

👤 *Nome do Cliente:* ${data.name}
📱 *Número do WhatsApp:* ${data.phone}
💅 *Serviço:* ${serviceName}
💰 *Preço:* ${servicePrice}
📅 *Data:* ${formattedDate}
⏰ *Horário:* ${data.time}

---
⚡ *AGUARDANDO CONFIRMAÇÃO* ⚡

Por favor, confirme este agendamento respondendo esta mensagem.
Cliente aguardando sua confirmação!
Obrigado pela preferência! 💖`;

    return encodeURIComponent(message);
}

// Send to WhatsApp
function sendToWhatsApp(message) {
    const phoneNumber = '5511948746767'; // Número do WhatsApp do Studio Belissa
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    
    // Show loading state
    const submitButton = document.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Enviando para WhatsApp...';
    submitButton.disabled = true;
    
    // Open WhatsApp immediately
    console.log('Enviando mensagem para:', whatsappURL);
    window.open(whatsappURL, '_blank');
    
    // Reset button and form
    setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Show success message and reset form
        bookingForm.reset();
        showSuccessMessage();
    }, 1000);
}

// Show success message
function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #1a1a1a, #2d2d2d);
            color: white;
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            z-index: 10000;
            border: 2px solid #ff6b9d;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
            max-width: 400px;
        ">
            <h3 style="color: #ff6b9d; margin-bottom: 1rem;">✅ Agendamento Enviado!</h3>
            <p style="margin-bottom: 1.5rem;">Seu agendamento foi enviado para nosso WhatsApp. Entraremos em contato em breve para confirmar.</p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: linear-gradient(135deg, #ff6b9d, #ffc0cb);
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 25px;
                cursor: pointer;
                font-weight: 600;
            ">OK</button>
        </div>
    `;
    
    // Add overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 9999;
    `;
    overlay.onclick = () => {
        overlay.remove();
        successDiv.remove();
    };
    
    document.body.appendChild(overlay);
    document.body.appendChild(successDiv);
}

// Service card click to select service
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const serviceName = this.querySelector('h3').textContent;
        const servicePrice = this.querySelector('.price').textContent;
        const fullServiceName = `${serviceName} - ${servicePrice}`;
        
        document.getElementById('service').value = fullServiceName;
        
        // Scroll to booking form
        document.getElementById('booking').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Highlight selected service
        document.querySelectorAll('.service-card').forEach(c => c.style.border = '1px solid rgba(255, 107, 157, 0.2)');
        this.style.border = '2px solid #ff6b9d';
    });
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Active navigation link based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add hover effect to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.service-card, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});