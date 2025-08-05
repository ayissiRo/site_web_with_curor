// Configuration des services et tarifs
const SERVICES_CONFIG = {
    furniture: {
        name: 'Nettoyage Ameublement',
        icon: 'fas fa-couch',
        basePrice: 50,
        options: {
            'Canapé 2 places': { price: 50, category: 'canape' },
            'Canapé 3 places': { price: 70, category: 'canape' },
            'Canapé d\'angle': { price: 90, category: 'canape' },
            'Fauteuil standard': { price: 30, category: 'fauteuil' },
            'Fauteuil cuir': { price: 40, category: 'fauteuil' },
            'Chaise rembourrée': { price: 15, category: 'chaise' },
            'Coussin (unité)': { price: 10, category: 'accessoire' },
            'Housse complète': { price: 25, category: 'accessoire' }
        },
        extras: {
            'Traitement anti-taches': 15,
            'Protection textile': 20,
            'Désodorisation': 10
        }
    },
    vehicle: {
        name: 'Nettoyage Véhicule',
        icon: 'fas fa-car',
        basePrice: 40,
        options: {
            'Citadine (2-4 places)': { price: 40, category: 'voiture' },
            'Berline (4-5 places)': { price: 50, category: 'voiture' },
            'SUV/4x4': { price: 65, category: 'voiture' },
            'Monospace (7+ places)': { price: 75, category: 'voiture' },
            'Utilitaire': { price: 85, category: 'utilitaire' },
            'Moto/Scooter': { price: 25, category: 'moto' },
            'Camping-car': { price: 120, category: 'special' }
        },
        extras: {
            'Nettoyage moteur': 30,
            'Shampoing sièges': 25,
            'Traitement cuir': 20,
            'Désinfection': 15
        }
    },
    terrace: {
        name: 'Nettoyage Terrasse',
        icon: 'fas fa-umbrella-beach',
        basePrice: 35,
        options: {
            'Table de jardin': { price: 25, category: 'mobilier' },
            'Chaise de jardin (unité)': { price: 8, category: 'mobilier' },
            'Salon de jardin complet': { price: 60, category: 'mobilier' },
            'Parasol': { price: 20, category: 'parasol' },
            'Coussins extérieurs': { price: 12, category: 'textile' },
            'Mobilier en teck': { price: 40, category: 'bois' },
            'Mobilier résine/plastique': { price: 30, category: 'plastique' },
            'Pergola/Tonnelle': { price: 80, category: 'structure' }
        },
        extras: {
            'Traitement anti-UV': 25,
            'Protection hydrofuge': 20,
            'Nettoyage haute pression': 30
        }
    }
};

// Variables globales
let currentStep = 1;
let bookingData = {
    service: '',
    selectedOptions: [],
    extras: [],
    date: '',
    time: '',
    customerInfo: {},
    totalPrice: 0
};

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigationMenu();
    setupFormNavigation();
    setupServiceSelection();
    setupDateRestrictions();
    setupPaymentModal();
    updateFormNavigation();
}

// Menu navigation mobile
function setupNavigationMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Fermer le menu au clic sur un lien
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// Navigation du formulaire de réservation
function setupFormNavigation() {
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    // Écouter les changements sur les services
    document.querySelectorAll('input[name="service"]').forEach(input => {
        input.addEventListener('change', handleServiceChange);
    });

    // Écouter les changements sur les informations client
    const customerInputs = ['firstName', 'lastName', 'email', 'phone', 'address'];
    customerInputs.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            field.addEventListener('input', updateCustomerInfo);
        }
    });

    // Écouter les changements de date et heure
    const dateField = document.getElementById('bookingDate');
    const timeField = document.getElementById('bookingTime');
    
    if (dateField) dateField.addEventListener('change', updateBookingDateTime);
    if (timeField) timeField.addEventListener('change', updateBookingDateTime);
}

function setupServiceSelection() {
    // Réserver depuis les cartes de service
    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceType = this.getAttribute('onclick').match(/'(\w+)'/)[1];
            openBooking(serviceType);
        });
    });
}

function setupDateRestrictions() {
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        // Définir la date minimum à aujourd'hui
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;

        // Définir la date maximum à 3 mois
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        dateInput.max = maxDate.toISOString().split('T')[0];
    }
}

function setupPaymentModal() {
    const modal = document.getElementById('paymentModal');
    const closeBtn = modal?.querySelector('.close');

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    // Fermer le modal en cliquant à l'extérieur
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Ouvrir la réservation pour un service spécifique
function openBooking(serviceType) {
    if (SERVICES_CONFIG[serviceType]) {
        // Sélectionner le service
        const serviceRadio = document.querySelector(`input[name="service"][value="${serviceType}"]`);
        if (serviceRadio) {
            serviceRadio.checked = true;
            handleServiceChange();
        }

        // Aller à la section de réservation
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        
        // Afficher le formulaire
        setTimeout(() => {
            currentStep = 1;
            showStep(currentStep);
        }, 500);
    }
}

// Gérer le changement de service
function handleServiceChange() {
    const selectedService = document.querySelector('input[name="service"]:checked');
    if (selectedService) {
        bookingData.service = selectedService.value;
        generateServiceDetails();
        updateFormNavigation();
    }
}

// Générer les détails du service sélectionné
function generateServiceDetails() {
    const serviceDetailsDiv = document.getElementById('serviceDetails');
    const service = SERVICES_CONFIG[bookingData.service];
    
    if (!service || !serviceDetailsDiv) return;

    let html = `
        <div class="service-details">
            <h4><i class="${service.icon}"></i> ${service.name}</h4>
            
            <div class="detail-group">
                <h4>Sélectionnez les éléments à nettoyer :</h4>
                <div class="detail-options">
    `;

    // Options principales
    Object.entries(service.options).forEach(([option, details]) => {
        html += `
            <label class="detail-option">
                <input type="checkbox" name="serviceOptions" value="${option}" data-price="${details.price}" onchange="updateSelectedOptions()">
                <span>${option}</span>
                <span class="price-info">${details.price}€</span>
            </label>
        `;
    });

    html += `
                </div>
            </div>
            
            <div class="detail-group">
                <h4>Services complémentaires :</h4>
                <div class="detail-options">
    `;

    // Services extras
    Object.entries(service.extras).forEach(([extra, price]) => {
        html += `
            <label class="detail-option">
                <input type="checkbox" name="serviceExtras" value="${extra}" data-price="${price}" onchange="updateSelectedExtras()">
                <span>${extra}</span>
                <span class="price-info">+${price}€</span>
            </label>
        `;
    });

    html += `
                </div>
            </div>
            
            <div class="price-summary">
                <p><strong>Prix estimé : <span id="currentPrice">0€</span></strong></p>
            </div>
        </div>
    `;

    serviceDetailsDiv.innerHTML = html;
}

// Mettre à jour les options sélectionnées
function updateSelectedOptions() {
    const selectedOptions = document.querySelectorAll('input[name="serviceOptions"]:checked');
    bookingData.selectedOptions = Array.from(selectedOptions).map(option => ({
        name: option.value,
        price: parseInt(option.dataset.price)
    }));
    updateTotalPrice();
}

function updateSelectedExtras() {
    const selectedExtras = document.querySelectorAll('input[name="serviceExtras"]:checked');
    bookingData.extras = Array.from(selectedExtras).map(extra => ({
        name: extra.value,
        price: parseInt(extra.dataset.price)
    }));
    updateTotalPrice();
}

function updateTotalPrice() {
    let total = 0;
    
    // Ajouter le prix des options principales
    bookingData.selectedOptions.forEach(option => {
        total += option.price;
    });
    
    // Ajouter le prix des extras
    bookingData.extras.forEach(extra => {
        total += extra.price;
    });
    
    bookingData.totalPrice = total;
    
    // Mettre à jour l'affichage
    const currentPriceElement = document.getElementById('currentPrice');
    const totalPriceElement = document.getElementById('totalPrice');
    
    if (currentPriceElement) {
        currentPriceElement.textContent = `${total}€`;
    }
    if (totalPriceElement) {
        totalPriceElement.textContent = `${total}€`;
    }
}

// Mettre à jour les informations client
function updateCustomerInfo() {
    bookingData.customerInfo = {
        firstName: document.getElementById('firstName')?.value || '',
        lastName: document.getElementById('lastName')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        address: document.getElementById('address')?.value || ''
    };
}

function updateBookingDateTime() {
    bookingData.date = document.getElementById('bookingDate')?.value || '';
    bookingData.time = document.getElementById('bookingTime')?.value || '';
}

// Navigation entre les étapes
function changeStep(direction) {
    if (direction === 1) {
        // Validation avant de passer à l'étape suivante
        if (!validateCurrentStep()) {
            return;
        }
        currentStep++;
    } else {
        currentStep--;
    }
    
    showStep(currentStep);
    updateFormNavigation();
    
    // Générer le résumé si on arrive à la dernière étape
    if (currentStep === 5) {
        generateBookingSummary();
    }
}

function showStep(step) {
    // Cacher toutes les étapes
    document.querySelectorAll('.form-step').forEach(stepElement => {
        stepElement.classList.remove('active');
    });
    
    // Afficher l'étape courante
    const currentStepElement = document.getElementById(`step${step}`);
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
}

function updateFormNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (prevBtn) {
        prevBtn.style.display = currentStep === 1 ? 'none' : 'block';
    }
    
    if (nextBtn) {
        nextBtn.style.display = currentStep === 5 ? 'none' : 'block';
        nextBtn.disabled = !validateCurrentStep();
    }
    
    if (submitBtn) {
        submitBtn.style.display = currentStep === 5 ? 'block' : 'none';
    }
}

function validateCurrentStep() {
    switch (currentStep) {
        case 1:
            return bookingData.service !== '';
        case 2:
            return bookingData.selectedOptions.length > 0;
        case 3:
            return bookingData.date !== '' && bookingData.time !== '';
        case 4:
            const { firstName, lastName, email, phone, address } = bookingData.customerInfo;
            return firstName && lastName && email && phone && address;
        case 5:
            return true;
        default:
            return false;
    }
}

function generateBookingSummary() {
    const summaryContent = document.getElementById('summaryContent');
    if (!summaryContent) return;
    
    const service = SERVICES_CONFIG[bookingData.service];
    let html = `
        <div class="summary-section">
            <h4><i class="${service.icon}"></i> ${service.name}</h4>
            <div class="summary-items">
    `;
    
    // Options sélectionnées
    bookingData.selectedOptions.forEach(option => {
        html += `<div class="summary-item">
            <span>${option.name}</span>
            <span>${option.price}€</span>
        </div>`;
    });
    
    // Services extras
    if (bookingData.extras.length > 0) {
        html += `<div class="summary-subsection">
            <strong>Services complémentaires :</strong>
        </div>`;
        
        bookingData.extras.forEach(extra => {
            html += `<div class="summary-item">
                <span>${extra.name}</span>
                <span>+${extra.price}€</span>
            </div>`;
        });
    }
    
    html += `
            </div>
        </div>
        
        <div class="summary-section">
            <h4><i class="fas fa-calendar"></i> Date et heure</h4>
            <p>${formatDate(bookingData.date)} à ${bookingData.time}</p>
        </div>
        
        <div class="summary-section">
            <h4><i class="fas fa-user"></i> Informations client</h4>
            <p>${bookingData.customerInfo.firstName} ${bookingData.customerInfo.lastName}</p>
            <p>${bookingData.customerInfo.email}</p>
            <p>${bookingData.customerInfo.phone}</p>
            <p>${bookingData.customerInfo.address}</p>
        </div>
    `;
    
    summaryContent.innerHTML = html;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Gestion de la soumission du formulaire
function handleFormSubmit(event) {
    event.preventDefault();
    
    if (!validateCurrentStep()) {
        showMessage('Veuillez compléter tous les champs requis.', 'error');
        return;
    }
    
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
    if (!paymentMethod) {
        showMessage('Veuillez sélectionner un mode de paiement.', 'error');
        return;
    }
    
    processPayment(paymentMethod);
}

function processPayment(method) {
    const modal = document.getElementById('paymentModal');
    const paymentForm = document.getElementById('paymentForm');
    
    if (!modal || !paymentForm) return;
    
    let paymentHTML = '';
    
    if (method === 'card') {
        paymentHTML = `
            <div class="payment-form">
                <h4>Paiement par carte bancaire</h4>
                <p class="total-amount">Montant à payer : <strong>${bookingData.totalPrice}€</strong></p>
                
                <div class="form-group">
                    <label for="cardNumber">Numéro de carte</label>
                    <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19" required>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="cardExpiry">Date d'expiration</label>
                        <input type="text" id="cardExpiry" placeholder="MM/AA" maxlength="5" required>
                    </div>
                    <div class="form-group">
                        <label for="cardCVC">CVC</label>
                        <input type="text" id="cardCVC" placeholder="123" maxlength="3" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="cardName">Nom sur la carte</label>
                    <input type="text" id="cardName" value="${bookingData.customerInfo.firstName} ${bookingData.customerInfo.lastName}" required>
                </div>
                
                <div class="payment-security">
                    <i class="fas fa-lock"></i>
                    <span>Paiement sécurisé SSL</span>
                </div>
                
                <button type="button" class="pay-btn" onclick="confirmPayment('card')">
                    <i class="fas fa-credit-card"></i>
                    Payer ${bookingData.totalPrice}€
                </button>
            </div>
        `;
    } else if (method === 'paypal') {
        paymentHTML = `
            <div class="payment-form">
                <h4>Paiement PayPal</h4>
                <p class="total-amount">Montant à payer : <strong>${bookingData.totalPrice}€</strong></p>
                
                <div class="paypal-info">
                    <p>Vous allez être redirigé vers PayPal pour effectuer le paiement de manière sécurisée.</p>
                </div>
                
                <button type="button" class="pay-btn paypal-btn" onclick="confirmPayment('paypal')">
                    <i class="fab fa-paypal"></i>
                    Payer avec PayPal
                </button>
            </div>
        `;
    }
    
    paymentForm.innerHTML = paymentHTML;
    modal.style.display = 'block';
    
    // Ajouter les gestionnaires d'événements pour les champs de carte
    if (method === 'card') {
        setupCardInputs();
    }
}

function setupCardInputs() {
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            // Format: 1234 5678 9012 3456
            let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            if (formattedValue.length > 19) formattedValue = formattedValue.substr(0, 19);
            e.target.value = formattedValue;
        });
    }
    
    if (cardExpiry) {
        cardExpiry.addEventListener('input', function(e) {
            // Format: MM/AA
            let value = e.target.value.replace(/[^0-9]/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
}

function confirmPayment(method) {
    const payBtn = document.querySelector('.pay-btn');
    
    // Validation des champs de paiement
    if (method === 'card') {
        const cardNumber = document.getElementById('cardNumber').value;
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCVC = document.getElementById('cardCVC').value;
        const cardName = document.getElementById('cardName').value;
        
        if (!cardNumber || !cardExpiry || !cardCVC || !cardName) {
            showMessage('Veuillez compléter tous les champs de paiement.', 'error');
            return;
        }
        
        if (cardNumber.replace(/\s/g, '').length !== 16) {
            showMessage('Numéro de carte invalide.', 'error');
            return;
        }
    }
    
    // Animation de chargement
    payBtn.innerHTML = '<div class="loading"></div> Traitement...';
    payBtn.disabled = true;
    
    // Simuler le traitement du paiement
    setTimeout(() => {
        completeBooking(method);
    }, 2000);
}

function completeBooking(paymentMethod) {
    // Simuler la création de la réservation
    const bookingId = generateBookingId();
    
    // Fermer le modal de paiement
    document.getElementById('paymentModal').style.display = 'none';
    
    // Afficher le message de succès
    showBookingConfirmation(bookingId, paymentMethod);
    
    // Réinitialiser le formulaire
    resetBookingForm();
}

function generateBookingId() {
    return 'CS' + Date.now().toString().slice(-6) + Math.random().toString(36).substr(2, 3).toUpperCase();
}

function showBookingConfirmation(bookingId, paymentMethod) {
    const confirmationHTML = `
        <div class="booking-confirmation">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Réservation confirmée !</h3>
            <div class="booking-details">
                <p><strong>Numéro de réservation :</strong> ${bookingId}</p>
                <p><strong>Service :</strong> ${SERVICES_CONFIG[bookingData.service].name}</p>
                <p><strong>Date :</strong> ${formatDate(bookingData.date)} à ${bookingData.time}</p>
                <p><strong>Montant payé :</strong> ${bookingData.totalPrice}€</p>
                <p><strong>Mode de paiement :</strong> ${paymentMethod === 'card' ? 'Carte bancaire' : 'PayPal'}</p>
            </div>
            <div class="next-steps">
                <h4>Prochaines étapes :</h4>
                <ul>
                    <li>Vous recevrez un email de confirmation à ${bookingData.customerInfo.email}</li>
                    <li>Notre équipe vous contactera 24h avant l'intervention</li>
                    <li>En cas de questions, appelez-nous au 01 23 45 67 89</li>
                </ul>
            </div>
            <button type="button" class="nav-btn next" onclick="resetBookingForm()">
                Nouvelle réservation
            </button>
        </div>
    `;
    
    // Remplacer le contenu du formulaire
    const bookingContainer = document.querySelector('.booking-container');
    if (bookingContainer) {
        bookingContainer.innerHTML = confirmationHTML;
    }
    
    // Scroll vers le haut de la section
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

function resetBookingForm() {
    // Réinitialiser les données
    bookingData = {
        service: '',
        selectedOptions: [],
        extras: [],
        date: '',
        time: '',
        customerInfo: {},
        totalPrice: 0
    };
    
    currentStep = 1;
    
    // Recharger la page pour réinitialiser complètement le formulaire
    location.reload();
}

function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `${type}-message`;
    messageDiv.textContent = message;
    
    // Ajouter le message en haut de la page
    document.body.insertBefore(messageDiv, document.body.firstChild);
    
    // Supprimer le message après 5 secondes
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
    
    // Scroll vers le message
    messageDiv.scrollIntoView({ behavior: 'smooth' });
}

// Fonctions utilitaires pour les événements
window.openBooking = openBooking;
window.changeStep = changeStep;
window.updateSelectedOptions = updateSelectedOptions;
window.updateSelectedExtras = updateSelectedExtras;
window.confirmPayment = confirmPayment;
window.resetBookingForm = resetBookingForm;

// Smooth scrolling pour tous les liens d'ancrage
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

// Animation au scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .contact-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);

// Ajouter les styles d'animation CSS dynamiquement
const animationStyles = `
    .service-card, .contact-item {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .service-card.animate, .contact-item.animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    
    .payment-form {
        text-align: center;
    }
    
    .total-amount {
        font-size: 1.2rem;
        margin: 1rem 0;
        padding: 1rem;
        background: var(--bg-light);
        border-radius: var(--border-radius);
    }
    
    .payment-security {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin: 1rem 0;
        color: var(--success-color);
        font-size: 0.9rem;
    }
    
    .pay-btn {
        background: var(--success-color);
        color: white;
        border: none;
        padding: 15px 30px;
        border-radius: var(--border-radius);
        cursor: pointer;
        font-weight: 600;
        font-size: 1.1rem;
        width: 100%;
        transition: var(--transition);
    }
    
    .pay-btn:hover {
        background: #059669;
        transform: translateY(-2px);
    }
    
    .pay-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
    }
    
    .paypal-btn {
        background: #0070ba;
    }
    
    .paypal-btn:hover {
        background: #005ea6;
    }
    
    .paypal-info {
        background: var(--bg-light);
        padding: 1rem;
        border-radius: var(--border-radius);
        margin: 1rem 0;
        color: var(--text-light);
    }
    
    .booking-confirmation {
        text-align: center;
        padding: 2rem;
    }
    
    .success-icon {
        font-size: 4rem;
        color: var(--success-color);
        margin-bottom: 1rem;
    }
    
    .booking-confirmation h3 {
        color: var(--success-color);
        margin-bottom: 2rem;
    }
    
    .booking-details {
        background: var(--bg-light);
        padding: 1.5rem;
        border-radius: var(--border-radius);
        margin: 1.5rem 0;
        text-align: left;
    }
    
    .booking-details p {
        margin-bottom: 0.5rem;
    }
    
    .next-steps {
        text-align: left;
        margin: 2rem 0;
    }
    
    .next-steps ul {
        list-style-position: inside;
        color: var(--text-light);
    }
    
    .next-steps li {
        margin-bottom: 0.5rem;
    }
    
    .summary-section {
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-color);
    }
    
    .summary-section:last-child {
        border-bottom: none;
    }
    
    .summary-section h4 {
        color: var(--text-dark);
        margin-bottom: 1rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .summary-items {
        margin-left: 1rem;
    }
    
    .summary-item {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--border-color);
    }
    
    .summary-item:last-child {
        border-bottom: none;
    }
    
    .summary-subsection {
        margin: 1rem 0 0.5rem 0;
        color: var(--text-dark);
    }
`;

// Ajouter les styles au document
const styleSheet = document.createElement('style');
styleSheet.textContent = animationStyles;
document.head.appendChild(styleSheet);