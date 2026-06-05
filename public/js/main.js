// Main interactions for login and inscription pages
const VALID_EMAIL = 'admin@example.com';
const VALID_PASSWORD = 'password123';

document.addEventListener('DOMContentLoaded', () => {
    // Login elements
    const loginForm = document.getElementById('login-form');
    const loginFeedback = document.getElementById('login-feedback');
    const createAccountLink = document.getElementById('create-account-link');

    if (createAccountLink) {
        createAccountLink.addEventListener('click', (event) => {
            event.preventDefault();
            window.location.href = '/inscription.html';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            if (!email || !password) {
                if (loginFeedback) loginFeedback.innerHTML = '<div class="alert alert-warning">Veuillez remplir tous les champs.</div>';
                return;
            }

            if (email === VALID_EMAIL && password === VALID_PASSWORD) {
                if (loginFeedback) loginFeedback.innerHTML = `<div class="alert alert-success">Connexion réussie ! Bienvenue, ${email}.</div>`;
            } else {
                if (loginFeedback) loginFeedback.innerHTML = '<div class="alert alert-danger">Email ou mot de passe incorrect.</div>';
            }
        });
    }

    // Inscription logic
    const inscriptionForm = document.getElementById('inscription-form');
    if (inscriptionForm) {
        const inscriptionFeedback = document.getElementById('inscription-feedback');
        const finalFeedback = document.getElementById('inscription-step2-feedback') || document.getElementById('inscription-suite-feedback');
        const backButton = document.getElementById('back-to-step1');

        const optionGroups = inscriptionForm.querySelectorAll('.inscription-option-group');
        optionGroups.forEach(group => {
            const buttons = group.querySelectorAll('.option-button');
            buttons.forEach(btn => btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }));
        });

        const filiereButtons = inscriptionForm.querySelectorAll('.filiere-button');
        filiereButtons.forEach(btn => btn.addEventListener('click', () => {
            filiereButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }));

        const resetInscriptionMessages = () => {
            if (inscriptionFeedback) inscriptionFeedback.innerHTML = '';
            if (finalFeedback) finalFeedback.innerHTML = '';
        };

        if (backButton) {
            backButton.addEventListener('click', (event) => {
                event.preventDefault();
                window.location.href = '/inscription.html';
            });
        }

        inscriptionForm.addEventListener('submit', (event) => {
            const isSuitePage = !!document.getElementById('academic-year-select');
            if (!isSuitePage) {
                event.preventDefault();

                const firstName = document.getElementById('first-name').value.trim();
                const lastName = document.getElementById('last-name').value.trim();
                const email = document.getElementById('inscription-email').value.trim();
                const password = document.getElementById('inscription-password').value.trim();

                if (!firstName || !lastName || !email || !password) {
                    if (inscriptionFeedback) inscriptionFeedback.innerHTML = '<div class="alert alert-danger">Veuillez remplir tous les champs du formulaire.</div>';
                    return;
                }

                window.location.href = '/inscription_suite.html';
                return;
            }

            event.preventDefault();
            const academicYear = document.getElementById('academic-year-select').value;
            const promotionLevel = document.getElementById('promotion-level-select').value;
            const selectedFiliere = inscriptionForm.querySelector('.filiere-button.active');

            if (!academicYear || !promotionLevel || !selectedFiliere) {
                if (finalFeedback) finalFeedback.innerHTML = '<div class="alert alert-danger">Veuillez sélectionner une année académique, une promotion et une filière pour terminer votre inscription.</div>';
                return;
            }

            if (finalFeedback) finalFeedback.innerHTML = '<div class="alert alert-success">Inscription réussie ! Vous pouvez maintenant vous connecter.</div>';
        });
    }
});
