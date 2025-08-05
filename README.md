# CleanService Pro - Site Web de Réservation de Services de Nettoyage

Un site web moderne et responsive permettant aux clients de réserver et payer en ligne pour des services de nettoyage spécialisés.

## 🌟 Fonctionnalités

### Services Proposés
1. **Nettoyage Ameublement en Tissu**
   - Canapés (2 places, 3 places, d'angle)
   - Fauteuils (standard, cuir)
   - Chaises rembourrées
   - Coussins et housses
   - Services complémentaires : traitement anti-taches, protection textile, désodorisation

2. **Nettoyage Intérieur de Véhicules**
   - Voitures citadines, berlines, SUV/4x4
   - Monospaces et utilitaires
   - Motos/scooters et camping-cars
   - Services complémentaires : nettoyage moteur, shampoing sièges, traitement cuir, désinfection

3. **Nettoyage Terrasse Extérieure**
   - Mobilier de jardin (tables, chaises, salons complets)
   - Parasols et coussins extérieurs
   - Mobilier en teck ou résine/plastique
   - Pergolas et tonnelles
   - Services complémentaires : traitement anti-UV, protection hydrofuge, nettoyage haute pression

### Système de Réservation
- **Formulaire en 5 étapes** avec validation en temps réel
- **Sélection de service** avec options personnalisables
- **Calendrier intégré** avec restrictions de dates
- **Calcul automatique** des prix en fonction des options sélectionnées
- **Récapitulatif détaillé** avant paiement

### Système de Paiement
- **Paiement par carte bancaire** avec validation des champs
- **Intégration PayPal** (simulation)
- **Confirmation de réservation** avec numéro unique
- **Interface sécurisée** avec indicateurs de sécurité SSL

### Interface Utilisateur
- **Design moderne** et professionnel
- **Fully responsive** (mobile, tablette, desktop)
- **Navigation fluide** avec smooth scrolling
- **Animations CSS** et transitions
- **Menu hamburger** pour mobile
- **Cartes de services** interactives

## 🚀 Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styling moderne avec variables CSS, Grid et Flexbox
- **JavaScript ES6+** - Logique interactive et gestion des événements
- **Font Awesome** - Icônes vectorielles
- **Responsive Design** - Compatible tous écrans

## 📁 Structure du Projet

```
/workspace/
├── index.html          # Page principale
├── styles.css          # Feuille de style CSS
├── script.js           # Logique JavaScript
└── README.md           # Documentation
```

## 🛠️ Installation et Utilisation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Serveur web local (optionnel pour développement)

### Démarrage Rapide
1. Clonez ou téléchargez les fichiers du projet
2. Ouvrez `index.html` dans votre navigateur
3. Le site est immédiatement fonctionnel !

### Pour le développement
```bash
# Serveur local simple avec Python
python -m http.server 8000

# Ou avec Node.js
npx http-server

# Puis ouvrez http://localhost:8000
```

## 💰 Tarification

### Nettoyage Ameublement
- Canapé 2 places : 50€
- Canapé 3 places : 70€
- Canapé d'angle : 90€
- Fauteuil standard : 30€
- Fauteuil cuir : 40€
- Chaise rembourrée : 15€
- Coussin (unité) : 10€
- Housse complète : 25€

**Services complémentaires :**
- Traitement anti-taches : +15€
- Protection textile : +20€
- Désodorisation : +10€

### Nettoyage Véhicule
- Citadine (2-4 places) : 40€
- Berline (4-5 places) : 50€
- SUV/4x4 : 65€
- Monospace (7+ places) : 75€
- Utilitaire : 85€
- Moto/Scooter : 25€
- Camping-car : 120€

**Services complémentaires :**
- Nettoyage moteur : +30€
- Shampoing sièges : +25€
- Traitement cuir : +20€
- Désinfection : +15€

### Nettoyage Terrasse
- Table de jardin : 25€
- Chaise de jardin (unité) : 8€
- Salon de jardin complet : 60€
- Parasol : 20€
- Coussins extérieurs : 12€
- Mobilier en teck : 40€
- Mobilier résine/plastique : 30€
- Pergola/Tonnelle : 80€

**Services complémentaires :**
- Traitement anti-UV : +25€
- Protection hydrofuge : +20€
- Nettoyage haute pression : +30€

## 🔧 Fonctionnalités Techniques

### Validation des Formulaires
- Validation en temps réel des champs
- Vérification de la validité des emails
- Validation des numéros de carte de crédit
- Formatage automatique des champs (date d'expiration, numéro de carte)

### Gestion des États
- Sauvegarde des données de réservation
- Navigation entre les étapes avec validation
- Calcul dynamique des prix
- Génération de récapitulatifs détaillés

### Responsive Design
- Breakpoints : 768px (tablette), 480px (mobile)
- Menu hamburger pour mobile
- Grilles adaptatives
- Images et textes optimisés par taille d'écran

### Accessibilité
- Navigation au clavier
- Contraste des couleurs respecté
- Aria labels pour les lecteurs d'écran
- Structure sémantique HTML5

## 🎨 Personnalisation

### Variables CSS
Les couleurs et styles principaux sont définis dans `:root` :

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #1e40af;
    --accent-color: #f59e0b;
    --success-color: #10b981;
    --danger-color: #ef4444;
    /* ... autres variables */
}
```

### Configuration des Services
Les services et tarifs sont configurables dans `script.js` :

```javascript
const SERVICES_CONFIG = {
    furniture: {
        name: 'Nettoyage Ameublement',
        options: { /* ... */ },
        extras: { /* ... */ }
    }
    // ...
};
```

## 📱 Fonctionnalités Mobiles

- Interface tactile optimisée
- Menu de navigation adaptatif
- Formulaires ergonomiques
- Boutons de taille appropriée
- Scroll fluide et animations optimisées

## 🔒 Sécurité

- Validation côté client des données
- Simulation de paiement sécurisé
- Aucune donnée sensible stockée localement
- Formatage et nettoyage des entrées utilisateur

## 🚀 Déploiement

Le site est entièrement statique et peut être déployé sur :
- GitHub Pages
- Netlify
- Vercel
- Tout serveur web statique

## 📞 Contact

**CleanService Pro**
- Téléphone : 01 23 45 67 89
- Email : contact@cleanservicepro.fr
- Horaires : Lun-Sam 8h-18h

## 📝 Licence

Ce projet est fourni à des fins de démonstration. Adaptez-le selon vos besoins.

## 🔄 Améliorations Futures

- Intégration d'un vrai système de paiement (Stripe, PayPal)
- Base de données pour la gestion des réservations
- Système d'authentification client
- Interface d'administration
- Notifications par email automatiques
- Système de rappels et confirmations
- Géolocalisation pour les zones de service
- Évaluations et avis clients 
