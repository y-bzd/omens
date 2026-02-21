// script.js - Logique légère et performante

// 1. Observer pour les animations au défilement (très performant, natif)
document.addEventListener('DOMContentLoaded', () => {
    // Sélectionne tous les éléments à animer
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');

    // Options de l'observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Se déclenche quand 15% de l'élément est visible
    };

    // Callback de l'observer
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Ajoute la classe visible
                entry.target.classList.add('visible');
                // Désabonne l'élément pour ne l'animer qu'une seule fois (performance locale)
                observer.unobserve(entry.target);
            }
        });
    };

    const intersectionObserver = new IntersectionObserver(observerCallback, observerOptions);

    // Observe chaque élément
    animatedElements.forEach(el => intersectionObserver.observe(el));

    // Déclencher manuellement l'apparition des éléments déjà dans le viewport au chargement
    setTimeout(() => {
        const hero = document.querySelector('.hero.slide-up');
        if (hero) hero.classList.add('visible');

        const header = document.querySelector('header.fade-in');
        if (header) header.classList.add('visible');
    }, 100);

    // --- Système de Menu Dynamique ---

    const menuData = {
        burger: [
            { id: 'b1', name: 'Classique', desc: 'Double steak caramélisé, sauce maison, salade, tomate, oignon, cheddar', priceSeul: '7,00€', priceMenu: '10,00€', tag: 'Best Seller' },
            { id: 'b2', name: 'BBQ', desc: 'Double steak caramélisé, sauce barbecue fumée, salade, tomate, oignon, cheddar', priceSeul: '8,00€', priceMenu: '11,00€' },
            { id: 'b3', name: 'Bacon', desc: 'Double steak caramélisé, sauce maison fumée, bacon, salade, tomate, oignon, cheddar', priceSeul: '9,00€', priceMenu: '12,00€', tag: 'Gourmand' },
            { id: 'b4', name: 'Honey', desc: 'Double steak caramélisé, sauce moutarde miel, salade, tomate, oignon, chèvre, miel', priceSeul: '9,00€', priceMenu: '12,00€' },
            { id: 'b5', name: 'Chicken', desc: 'Filet de poulet pané, sauce mayonnaise, salade, tomate, oignon, cheddar', priceSeul: '7,00€', priceMenu: '10,00€' },
            { id: 'b6', name: 'Crispy', desc: 'Double steak caramélisé, sauce ketchup, sauce moutarde, salade, tomate, oignons crispy, cheddar', priceSeul: '8,00€', priceMenu: '11,00€' },
        ],
        sandwich: [
            { id: 's1', name: 'Haut de Cuisse', desc: 'Haut de cuisse mariné, cheddar, crudités et sauce au choix', priceSeul: '7,00€', priceMenu: '10,00€' },
            { id: 's2', name: 'Steak', desc: 'Steak, cheddar, crudités et sauce au choix', priceSeul: '7,00€', priceMenu: '10,00€' },
            { id: 's3', name: 'Mix', desc: '2 viandes au choix, cheddar, crudités et sauce au choix', priceSeul: '9,50€', priceMenu: '12,50€', tag: 'Copieux' },
            { id: 's4', name: 'Noix de Veau', desc: 'Noix de veau marinée, cheddar, crudités et sauce au choix', priceSeul: '9,50€', priceMenu: '12,50€' },
            { id: 's5', name: 'Bavette', desc: 'Bavette d\'aloyau marinée, cheddar, crudités et sauce au choix', priceSeul: '9,50€', priceMenu: '12,50€' },
        ],
        bowls: [
            { id: 'bo1', name: 'Tenders Bowl', desc: 'Base frites croustillantes, morceaux de poulet pané, cheddar fondant, sauce au choix', priceSeul: '-', priceMenu: '9,50€' },
            { id: 'bo2', name: 'Tasty O\'Mens', desc: 'Riz, sauce maison, tenders, sauce sucrée', priceSeul: '-', priceMenu: '9,50€' },
            { id: 'bo3', name: 'Salade O\'Mens', desc: 'Morceaux de poulet pané, salade, tomate, croûtons de pain, sublimé par la sauce maison', priceSeul: '7,50€', priceMenu: '-' },
        ],
        kids: [
            { id: 'k1', name: 'Tenders x3', desc: 'Morceaux de poulet pané', priceSeul: '4,50€', priceMenu: '-' },
            { id: 'k2', name: 'Mozza Stick x4', desc: 'Bâtonnets de mozzarella fondante', priceSeul: '4,50€', priceMenu: '-' },
            { id: 'k3', name: 'Nuggets x4', desc: 'Le classique des petits et grands', priceSeul: '3,20€', priceMenu: '-' },
            { id: 'k4', name: 'Menu Kids', desc: 'Cheese ou Nuggets + Frites + Caprisun', priceSeul: '-', priceMenu: '7,00€', tag: 'Enfant' },
        ],
        extras: [
            { id: 'e1', name: 'Frites', desc: 'Portion de frites croustillantes', priceSeul: '3,00€', priceMenu: '-' },
            { id: 'e2', name: 'Frites Cheddar', desc: 'Frites recouvertes de cheddar fondant', priceSeul: '3,50€', priceMenu: '-' },
            { id: 'e3', name: 'Frites Cheddar Bacon', desc: 'Frites, cheddar fondant et éclats de bacon', priceSeul: '4,50€', priceMenu: '-', tag: 'Gourmand' },
            { id: 'd1', name: 'Tiramisu', desc: 'Dessert maison par excellence', priceSeul: '3,00€', priceMenu: '-' },
            { id: 'd2', name: 'Dessert du jour', desc: 'Brownie ou surprise du chef', priceSeul: '3,00€', priceMenu: '-' },
            { id: 'bev1', name: 'Boisson 33cl', desc: 'Canette au choix', priceSeul: '1,50€', priceMenu: '-' },
            { id: 'bev2', name: 'Eau', desc: 'Bouteille 50cl', priceSeul: '1,00€', priceMenu: '-' },
        ]
    };

    const menuGrid = document.getElementById('menu-grid');
    const categoryButtons = document.querySelectorAll('.cat-btn');

    // Fonction de rendu des cartes
    function renderCategory(categoryKey) {
        menuGrid.innerHTML = '';
        const items = menuData[categoryKey];

        items.forEach((item, index) => {
            // Création de l'élément carte
            const card = document.createElement('div');
            card.className = 'menu-card glass';
            card.style.animationDelay = `${index * 0.1}s`; // Animation successive légère

            // Badge optionnel
            const badgeHtml = item.tag ? `<span class="badge">${item.tag}</span>` : '';

            // HTML de la carte
            card.innerHTML = `
                ${badgeHtml}
                <div class="card-content">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-desc">${item.desc}</p>
                    <div class="card-prices">
                        ${item.priceSeul !== '-' ? `<div class="price-pill"><span>Seul</span> <strong>${item.priceSeul}</strong></div>` : ''}
                        ${item.priceMenu !== '-' ? `<div class="price-pill highlight"><span>Menu</span> <strong>${item.priceMenu}</strong></div>` : ''}
                    </div>
                </div>
            `;

            menuGrid.appendChild(card);
        });
    }

    // Gestion des clics sur les catégories
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Retirer la classe active de tous les boutons
            categoryButtons.forEach(b => b.classList.remove('active'));
            // Ajouter active au bouton cliqué
            e.target.classList.add('active');

            // Rendre la catégorie correspondante
            renderCategory(e.target.getAttribute('data-target'));
        });
    });

    // Rendu intial de la première catégorie
    if (menuGrid && categoryButtons.length > 0) {
        renderCategory('burger');
    }

    // --- Modal Logic ---
    const modalOverlay = document.getElementById('delivery-modal');
    const commanderBtns = document.querySelectorAll('.btn-commander');
    const closeBtn = document.querySelector('.modal-close');

    if (modalOverlay) {
        commanderBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // si c'est un lien
                modalOverlay.classList.add('active');
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modalOverlay.classList.remove('active');
            });
        }

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }
});
