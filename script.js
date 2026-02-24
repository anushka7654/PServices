// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };

        // Create email body
        const emailBody = `
New Contact Form Submission

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service Interested In: ${formData.service}

Message:
${formData.message}
        `;

        // Create mailto link
        const mailtoLink = `mailto:sales@xtend.online?subject=Contact Form - ${formData.name}&body=${encodeURIComponent(emailBody)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        setTimeout(() => {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        }, 500);
    });
}

// DLT Form Submission
const dltForm = document.getElementById('dltForm');

if (dltForm) {
    dltForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            phoneNumber: document.getElementById('phoneNumber').value,
            personalEmail: document.getElementById('personalEmail').value,
            companyName: document.getElementById('companyName').value,
            companyEmail: document.getElementById('companyEmail').value,
            businessType: document.getElementById('businessType').value,
            gstNumber: document.getElementById('gstNumber').value,
            additionalInfo: document.getElementById('additionalInfo').value
        };

        // Create email body
        const emailBody = `
New DLT Registration Request

Full Name: ${formData.fullName}
Phone Number: ${formData.phoneNumber}
Personal Email: ${formData.personalEmail}

Company Name: ${formData.companyName}
Company Email: ${formData.companyEmail}
Business Type: ${formData.businessType}
GST Number: ${formData.gstNumber || 'Not provided'}

Additional Information:
${formData.additionalInfo || 'None'}
        `;

        // Create mailto link
        const mailtoLink = `mailto:sales@xtend.online?subject=DLT Registration Request - ${formData.companyName}&body=${encodeURIComponent(emailBody)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        setTimeout(() => {
            alert('Your DLT registration request has been submitted! We will contact you shortly.');
            dltForm.reset();
        }, 500);
    });
}

// RCS Form Submission
const rcsForm = document.getElementById('rcsForm');

if (rcsForm) {
    rcsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            orgName: document.getElementById('orgName').value,
            orgWebsite: document.getElementById('orgWebsite').value,
            adminFirstName: document.getElementById('adminFirstName').value,
            adminLastName: document.getElementById('adminLastName').value,
            adminEmail: document.getElementById('adminEmail').value,
            personDesignation: document.getElementById('personDesignation').value,
            country: document.getElementById('country').value,
            state: document.getElementById('state').value,
            city: document.getElementById('city').value,
            mobileNumber: document.getElementById('mobileNumber').value,
            addressLine1: document.getElementById('addressLine1').value,
            addressLine2: document.getElementById('addressLine2').value,
            documentType: document.getElementById('documentType').value,
            additionalInfo: document.getElementById('additionalInfo').value
        };

        // Create email body
        const emailBody = `
New RCS Registration Request

ORGANIZATION DETAILS:
Organization Name: ${formData.orgName}
Website URL: ${formData.orgWebsite}

ADMIN DETAILS:
Admin First Name: ${formData.adminFirstName}
Admin Last Name: ${formData.adminLastName}
Admin Email: ${formData.adminEmail}

COMPANY DETAILS:
Person Designation: ${formData.personDesignation}
Country: ${formData.country}
State: ${formData.state}
City: ${formData.city}
Mobile Number: ${formData.mobileNumber}

ADDRESS:
Address Line 1: ${formData.addressLine1}
Address Line 2: ${formData.addressLine2 || 'Not provided'}

DOCUMENTS:
Document Type: ${formData.documentType}

Additional Information:
${formData.additionalInfo || 'None'}
        `;

        // Create mailto link
        const mailtoLink = `mailto:sales@xtend.online?subject=RCS Registration Request - ${formData.orgName}&body=${encodeURIComponent(emailBody)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        setTimeout(() => {
            alert('Your RCS registration request has been submitted! We will contact you shortly.');
            rcsForm.reset();
        }, 500);
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all service cards and feature boxes
document.querySelectorAll('.service-card, .service-card-full, .feature-box').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});