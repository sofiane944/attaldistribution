import React from 'react';

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mon Panier - MonClickAndCollect</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #2D5F5D;
            --secondary: #D4A574;
            --accent: #8B4513;
            --light: #F5F1E8;
            --dark: #1A1A1A;
        }
        
        body {
            font-family: 'Poppins', sans-serif;
            background: var(--light);
            color: var(--dark);
        }
        
        h1, h2, h3 {
            font-family: 'Playfair Display', serif;
        }
        
        .btn-primary {
            background: var(--primary);
            color: white;
            padding: 14px 32px;
            border-radius: 50px;
            font-weight: 500;
            transition: all 0.3s ease;
            display: inline-block;
            text-decoration: none;
            border: none;
            cursor: pointer;
        }
        
        .btn-primary:hover {
            background: var(--secondary);
            color: var(--dark);
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(45, 95, 93, 0.3);
        }
        
        .btn-secondary {
            background: transparent;
            color: var(--primary);
            padding: 14px 32px;
            border: 2px solid var(--primary);
            border-radius: 50px;
            font-weight: 500;
            transition: all 0.3s ease;
            display: inline-block;
            text-decoration: none;
            cursor: pointer;
        }
        
        .btn-secondary:hover {
            background: var(--primary);
            color: white;
            transform: translateY(-2px);
        }
        
        .time-slot {
            border: 2px solid #E5E7EB;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        .time-slot:hover {
            border-color: var(--secondary);
            background: rgba(212, 165, 116, 0.05);
        }
        
        .time-slot.selected {
            border-color: var(--primary);
            background: rgba(45, 95, 93, 0.1);
        }
        
        .time-slot.disabled {
            opacity: 0.4;
            cursor: not-allowed;
        }
        
        .time-slot.disabled:hover {
            border-color: #E5E7EB;
            background: transparent;
        }
        
        .store-card {
            border: 2px solid #E5E7EB;
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        .store-card:hover {
            border-color: var(--secondary);
            transform: translateY(-2px);
        }
        
        .store-card.selected {
            border-color: var(--primary);
            background: rgba(45, 95, 93, 0.05);
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .animate-fade-in-up {
            animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .stagger-1 { animation-delay: 0.1s; opacity: 0; }
        .stagger-2 { animation-delay: 0.2s; opacity: 0; }
        .stagger-3 { animation-delay: 0.3s; opacity: 0; }
        
        .mobile-menu {
            transform: translateX(-100%);
            transition: transform 0.3s ease;
        }
        
        .mobile-menu.active {
            transform: translateX(0);
        }
        
        .header-scrolled {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        input[type="number"] {
            -moz-appearance: textfield;
        }
        
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
            -webkit-appearance: none;
            margin: 0;
        }
    </style>
</head>
<body>
    <!-- Top Banner -->
    <div class="bg-gradient-to-r from-teal-700 to-amber-600 text-white text-center py-3 text-sm">
        <p class="font-medium">🎉 Livraison GRATUITE en boutique • Click & Collect disponible sous 2h</p>
    </div>
    
    <!-- Header -->
    <header id="header" class="sticky top-0 z-50 bg-white transition-all duration-300">
        <div class="container mx-auto px-4 py-4">
            <div class="flex items-center justify-between">
                <!-- Logo -->
                <div class="flex items-center space-x-2">
                    <div class="w-12 h-12 bg-gradient-to-br from-teal-700 to-amber-600 rounded-lg flex items-center justify-center">
                        <span class="text-white text-2xl font-bold">M</span>
                    </div>
                    <div>
                        <h1 class="text-2xl font-bold" style="color: var(--primary);">MonClickAndCollect</h1>
                        <p class="text-xs text-gray-500">Linge de Maison Premium</p>
                    </div>
                </div>
                
                <!-- Desktop Navigation -->
                <nav class="hidden md:flex items-center space-x-8">
                    <a href="index.html" class="text-gray-700 hover:text-teal-700 font-medium transition">Accueil</a>
                    <a href="catalogue.html" class="text-gray-700 hover:text-teal-700 font-medium transition">Catalogue</a>
                    <a href="#" class="text-gray-700 hover:text-teal-700 font-medium transition">Nos Boutiques</a>
                    <a href="#" class="text-gray-700 hover:text-teal-700 font-medium transition">Contact</a>
                </nav>
                
                <!-- Icons -->
                <div class="flex items-center space-x-4">
                    <button class="hidden md:block hover:text-teal-700 transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </button>
                    <button class="hover:text-teal-700 transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                        </svg>
                    </button>
                    <button class="hover:text-teal-700 transition relative">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                        </svg>
                    </button>
                    <a href="panier.html" class="text-teal-700 font-bold transition relative">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                        </svg>
                        <span class="cart-count absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
                    </a>
                    <button id="mobile-menu-btn" class="md:hidden hover:text-teal-700 transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
        
        <!-- Mobile Menu -->
        <div id="mobile-menu" class="mobile-menu fixed top-0 left-0 w-full h-full bg-white z-50 md:hidden">
            <div class="p-4">
                <button id="close-menu" class="mb-8">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
                <nav class="flex flex-col space-y-4">
                    <a href="index.html" class="text-xl font-medium hover:text-teal-700">Accueil</a>
                    <a href="catalogue.html" class="text-xl font-medium hover:text-teal-700">Catalogue</a>
                    <a href="#" class="text-xl font-medium hover:text-teal-700">Nos Boutiques</a>
                    <a href="#" class="text-xl font-medium hover:text-teal-700">Contact</a>
                </nav>
            </div>
        </div>
    </header>
    
    <!-- Page Header -->
    <section class="bg-gradient-to-r from-teal-700 to-amber-600 text-white py-12">
        <div class="container mx-auto px-4">
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Mon Panier</h1>
            <p class="text-lg opacity-90">Finalisez votre commande Click & Collect</p>
        </div>
    </section>
    
    <!-- Main Content -->
    <div class="container mx-auto px-4 py-12">
        <div id="empty-cart" class="hidden">
            <div class="max-w-2xl mx-auto text-center bg-white rounded-2xl p-12 shadow-lg">
                <svg class="w-24 h-24 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                <h2 class="text-3xl font-bold mb-4" style="color: var(--primary);">Votre panier est vide</h2>
                <p class="text-gray-600 mb-8">Ajoutez des produits pour commencer vos achats</p>
                <a href="catalogue.html" class="btn-primary">
                    Découvrir nos produits
                </a>
            </div>
        </div>
        
        <div id="cart-content" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Cart Items -->
            <div class="lg:col-span-2 space-y-4">
                <div class="bg-white rounded-2xl p-6 shadow-lg">
                    <h2 class="text-2xl font-bold mb-6" style="color: var(--primary);">Articles sélectionnés</h2>
                    <div id="cart-items" class="space-y-4">
                        <!-- Cart items will be inserted here -->
                    </div>
                </div>
                
                <!-- Click & Collect Selection -->
                <div class="bg-white rounded-2xl p-6 shadow-lg animate-fade-in-up stagger-1">
                    <h2 class="text-2xl font-bold mb-6" style="color: var(--primary);">📍 Choisir ma boutique</h2>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4" id="stores-list">
                        <!-- Stores will be inserted here -->
                    </div>
                </div>
                
                <!-- Time Slot Selection -->
                <div id="time-slots-section" class="bg-white rounded-2xl p-6 shadow-lg animate-fade-in-up stagger-2 hidden">
                    <h2 class="text-2xl font-bold mb-6" style="color: var(--primary);">🕐 Choisir mon créneau de retrait</h2>
                    
                    <div class="mb-6">
                        <label class="block text-sm font-medium mb-2">Date de retrait</label>
                        <input type="date" id="pickup-date" class="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-teal-700 focus:outline-none">
                    </div>
                    
                    <div id="time-slots" class="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <!-- Time slots will be inserted here -->
                    </div>
                </div>
            </div>
            
            <!-- Order Summary -->
            <div class="lg:col-span-1">
                <div class="bg-white rounded-2xl p-6 shadow-lg sticky top-24 animate-fade-in-up stagger-3">
                    <h2 class="text-2xl font-bold mb-6" style="color: var(--primary);">Récapitulatif</h2>
                    
                    <div class="space-y-4 mb-6">
                        <div class="flex justify-between text-gray-600">
                            <span>Sous-total (<span id="total-items">0</span> articles)</span>
                            <span id="subtotal">0.00€</span>
                        </div>
                        <div class="flex justify-between text-gray-600">
                            <span>Livraison</span>
                            <span class="text-green-600 font-semibold">GRATUITE</span>
                        </div>
                        <div class="border-t pt-4 flex justify-between text-xl font-bold" style="color: var(--primary);">
                            <span>Total</span>
                            <span id="total">0.00€</span>
                        </div>
                    </div>
                    
                    <div class="space-y-3">
                        <button id="checkout-btn" class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                            Valider ma commande
                        </button>
                        <a href="catalogue.html" class="block w-full text-center btn-secondary">
                            Continuer mes achats
                        </a>
                    </div>
                    
                    <div id="selection-summary" class="mt-6 p-4 bg-gray-50 rounded-lg hidden">
                        <h3 class="font-bold mb-3 text-sm" style="color: var(--primary);">Votre sélection</h3>
                        <div class="space-y-2 text-sm text-gray-600">
                            <p id="selected-store-info"></p>
                            <p id="selected-time-info"></p>
                        </div>
                    </div>
                    
                    <!-- Reassurance -->
                    <div class="mt-6 pt-6 border-t space-y-3 text-sm text-gray-600">
                        <div class="flex items-start space-x-3">
                            <svg class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <span>Paiement 100% sécurisé</span>
                        </div>
                        <div class="flex items-start space-x-3">
                            <svg class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <span>Retrait sous 2h en boutique</span>
                        </div>
                        <div class="flex items-start space-x-3">
                            <svg class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <span>Retour gratuit sous 30 jours</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-12 mt-20">
        <div class="container mx-auto px-4">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <h3 class="font-bold text-lg mb-4">MonClickAndCollect</h3>
                    <p class="text-gray-400 text-sm">
                        Votre spécialiste du linge de maison premium avec service Click & Collect.
                    </p>
                </div>
                
                <div>
                    <h4 class="font-bold mb-4">Navigation</h4>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li><a href="index.html" class="hover:text-white transition">Accueil</a></li>
                        <li><a href="catalogue.html" class="hover:text-white transition">Catalogue</a></li>
                        <li><a href="#" class="hover:text-white transition">Nos Boutiques</a></li>
                        <li><a href="#" class="hover:text-white transition">Contact</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="font-bold mb-4">Informations</h4>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" class="hover:text-white transition">Click & Collect</a></li>
                        <li><a href="#" class="hover:text-white transition">CGV</a></li>
                        <li><a href="#" class="hover:text-white transition">Mentions Légales</a></li>
                        <li><a href="#" class="hover:text-white transition">FAQ</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="font-bold mb-4">Suivez-nous</h4>
                    <div class="flex space-x-4">
                        <a href="#" class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-700 transition">
                            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                        </a>
                        <a href="#" class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-700 transition">
                            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
            
            <div class="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
                <p>© 2026 MonClickAndCollect. Tous droits réservés.</p>
            </div>
        </div>
    </footer>
    
    <script src="panier.js"></script>
</body>
</html>
