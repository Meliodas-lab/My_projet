const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
const hostname = '127.0.0.1';

// Middleware
app.use(express.static(path.join(__dirname, 'public')));

// Route pour l'accueil - affiche le formulaire de connexion
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Route pour la page d'inscription simplifiée
app.get('/inscription.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'inscription.html'));
});

// Route pour la page d'inscription suite
app.get('/inscription_suite.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'inscription_suite.html'));
});

// Démarrage du serveur
app.listen(PORT, hostname, () => {
    console.log(`🚀 Serveur lancé sur http://${hostname}:${PORT}/`);
    console.log(`📁 Fichiers statiques: ${path.join(__dirname, 'public')}`);
    console.log(`📄 Fichiers de vue: ${path.join(__dirname, 'views')}`);
});