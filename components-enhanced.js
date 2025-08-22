// Enhanced Reusable Components with Modern Design

// Enhanced Header Component with Sticky Navigation
function createEnhancedHeader(currentPage = '') {
    return `
        <!-- Enhanced Header with Sticky Navigation -->
        <header class="nav-sticky bg-[#fdfbf7]/95 backdrop-blur-md border-b border-[#e5e7eb] transition-all duration-300" id="main-header">
            <div class="container-responsive">
                <div class="flex items-center justify-between py-4">
                    <!-- Logo Section -->
                    <a href="index.html" class="flex items-center gap-4 group">
                        <div class="relative">
                            <div class="w-14 h-14 bg-gradient-to-br from-[#c6a77f] to-[#a88965] rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                                <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                                </svg>
                            </div>
                            <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-[#dc3545] rounded-full border-2 border-[#fdfbf7]"></div>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xl font-bold text-[#1f1f1f] group-hover:text-[#c6a77f] transition-colors">Serge Ouditt</span>
                            <span class="text-xs text-[#6b6b6b]">RE/MAX Preferred Realty</span>
                        </div>
                        <div class="flex items-center gap-2 ml-4">
                            <img src="http://localhost:3845/assets/7b4e5b5d3c737a2db62d9ee4e9d94f1325e1251e.png" alt="RE/MAX" class="h-8 opacity-70 hover:opacity-100 transition-opacity">
                            <img src="http://localhost:3845/assets/0ad45cd905c7a9b2cbe3f0504695a760ed217367.png" alt="The Brick" class="h-6 opacity-70 hover:opacity-100 transition-opacity">
                        </div>
                    </a>

                    <!-- Desktop Navigation -->
                    <nav class="hidden md:flex items-center gap-2">
                        <a href="index.html" class="nav-link ${currentPage === 'home' ? 'active text-[#c6a77f]' : 'text-[#1f1f1f]'} px-4 py-2 rounded-lg hover:bg-[#c6a77f]/10 transition-all">
                            Home
                        </a>
                        <a href="portfolio.html" class="nav-link ${currentPage === 'portfolio' ? 'active text-[#c6a77f]' : 'text-[#1f1f1f]'} px-4 py-2 rounded-lg hover:bg-[#c6a77f]/10 transition-all">
                            Portfolio
                        </a>
                        <a href="about.html" class="nav-link ${currentPage === 'about' ? 'active text-[#c6a77f]' : 'text-[#1f1f1f]'} px-4 py-2 rounded-lg hover:bg-[#c6a77f]/10 transition-all">
                            About
                        </a>
                        <a href="market-insights.html" class="nav-link ${currentPage === 'market-insights' ? 'active text-[#c6a77f]' : 'text-[#1f1f1f]'} px-4 py-2 rounded-lg hover:bg-[#c6a77f]/10 transition-all">
                            Market Insights
                        </a>
                        <a href="testimonials.html" class="nav-link ${currentPage === 'testimonials' ? 'active text-[#c6a77f]' : 'text-[#1f1f1f]'} px-4 py-2 rounded-lg hover:bg-[#c6a77f]/10 transition-all">
                            Testimonials
                        </a>
                        <a href="contact.html" class="btn btn-primary ml-4">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                            </svg>
                            Get in Touch
                        </a>
                    </nav>

                    <!-- Mobile Menu Button -->
                    <button class="hamburger md:hidden" id="mobile-menu-btn">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </header>

        <!-- Mobile Menu -->
        <div class="mobile-menu" id="mobile-menu">
            <div class="p-6">
                <div class="flex justify-between items-center mb-8">
                    <span class="text-xl font-bold text-[#1f1f1f]">Menu</span>
                    <button id="mobile-menu-close" class="text-[#6b6b6b] hover:text-[#1f1f1f]">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                    </button>
                </div>
                <nav class="flex flex-col gap-4">
                    <a href="index.html" class="text-lg ${currentPage === 'home' ? 'text-[#c6a77f] font-semibold' : 'text-[#1f1f1f]'} py-2 border-b border-[#e5e7eb]">Home</a>
                    <a href="portfolio.html" class="text-lg ${currentPage === 'portfolio' ? 'text-[#c6a77f] font-semibold' : 'text-[#1f1f1f]'} py-2 border-b border-[#e5e7eb]">Portfolio</a>
                    <a href="about.html" class="text-lg ${currentPage === 'about' ? 'text-[#c6a77f] font-semibold' : 'text-[#1f1f1f]'} py-2 border-b border-[#e5e7eb]">About</a>
                    <a href="market-insights.html" class="text-lg ${currentPage === 'market-insights' ? 'text-[#c6a77f] font-semibold' : 'text-[#1f1f1f]'} py-2 border-b border-[#e5e7eb]">Market Insights</a>
                    <a href="testimonials.html" class="text-lg ${currentPage === 'testimonials' ? 'text-[#c6a77f] font-semibold' : 'text-[#1f1f1f]'} py-2 border-b border-[#e5e7eb]">Testimonials</a>
                    <a href="contact.html" class="btn btn-primary mt-4 text-center">Get in Touch</a>
                </nav>
            </div>
        </div>
        <div class="mobile-menu-overlay" id="mobile-menu-overlay"></div>
    `;
}

// Enhanced Footer Component
function createEnhancedFooter() {
    return `
        <!-- Enhanced Footer -->
        <footer class="bg-gradient-to-br from-[#1f1f1f] to-[#2a2a2a] text-white mt-20">
            <!-- Main Footer Content -->
            <div class="container-responsive py-16">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <!-- Brand Section -->
                    <div class="lg:col-span-2">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="w-12 h-12 bg-gradient-to-br from-[#c6a77f] to-[#a88965] rounded-full flex items-center justify-center">
                                <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                                </svg>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold">Serge Ouditt</h3>
                                <p class="text-sm text-gray-400">RE/MAX Preferred Realty</p>
                            </div>
                        </div>
                        <p class="text-gray-300 mb-6 max-w-md">
                            Helping you build your dream space through an integrated approach to real estate and furniture. 
                            Your trusted partner in Windsor's real estate market.
                        </p>
                        <!-- Social Links -->
                        <div class="flex gap-3">
                            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#c6a77f] transition-all duration-300 group">
                                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#c6a77f] transition-all duration-300">
                                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                                </svg>
                            </a>
                            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#c6a77f] transition-all duration-300">
                                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                </svg>
                            </a>
                        </div>
                    </div>

                    <!-- Quick Links -->
                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-[#c6a77f]">Quick Links</h4>
                        <ul class="space-y-2">
                            <li><a href="index.html" class="text-gray-300 hover:text-[#c6a77f] transition-colors">Home</a></li>
                            <li><a href="portfolio.html" class="text-gray-300 hover:text-[#c6a77f] transition-colors">Portfolio</a></li>
                            <li><a href="about.html" class="text-gray-300 hover:text-[#c6a77f] transition-colors">About Me</a></li>
                            <li><a href="market-insights.html" class="text-gray-300 hover:text-[#c6a77f] transition-colors">Market Insights</a></li>
                            <li><a href="testimonials.html" class="text-gray-300 hover:text-[#c6a77f] transition-colors">Testimonials</a></li>
                            <li><a href="contact.html" class="text-gray-300 hover:text-[#c6a77f] transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <!-- Contact Info -->
                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-[#c6a77f]">Get in Touch</h4>
                        <ul class="space-y-3">
                            <li class="flex items-center gap-3 text-gray-300">
                                <svg class="w-5 h-5 text-[#c6a77f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                                </svg>
                                <span>+1 (514) 961-8981</span>
                            </li>
                            <li class="flex items-center gap-3 text-gray-300">
                                <svg class="w-5 h-5 text-[#c6a77f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                </svg>
                                <span>serge@remax.com</span>
                            </li>
                            <li class="flex items-start gap-3 text-gray-300">
                                <svg class="w-5 h-5 text-[#c6a77f] mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                </svg>
                                <span>RE/MAX Preferred Realty<br>Windsor, Ontario</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Bottom Bar -->
            <div class="border-t border-white/10">
                <div class="container-responsive py-6">
                    <div class="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p class="text-sm text-gray-400">
                            © 2025 Serge Ouditt, RE/MAX Preferred Realty. All rights reserved.
                        </p>
                        <p class="text-xs text-gray-500">
                            Powered by <a href="#" class="text-[#c6a77f] hover:text-[#dbc4a5] transition-colors">Genie Digital Solutions</a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    `;
}

// Property Card Component
function createPropertyCard(property) {
    return `
        <div class="property-card group">
            <div class="property-badge">${property.badge || 'Featured'}</div>
            <div class="relative overflow-hidden h-64">
                <img src="${property.image}" alt="${property.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute inset-0 gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div class="p-6">
                <h3 class="text-xl font-semibold mb-2 text-[#1f1f1f]">${property.title}</h3>
                <p class="text-[#6b6b6b] mb-4">${property.address}</p>
                <div class="property-details">
                    <span class="flex items-center gap-1">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                        </svg>
                        ${property.beds} Beds
                    </span>
                    <span class="flex items-center gap-1">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>
                        </svg>
                        ${property.baths} Baths
                    </span>
                    <span class="flex items-center gap-1">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                        </svg>
                        ${property.sqft} sqft
                    </span>
                </div>
                <div class="flex justify-between items-center mt-4 pt-4 border-t border-[#e5e7eb]">
                    <span class="property-price">${property.price}</span>
                    <button class="btn btn-secondary text-sm">View Details</button>
                </div>
            </div>
        </div>
    `;
}

// Testimonial Card Component
function createTestimonialCard(testimonial) {
    return `
        <div class="testimonial-card">
            <div class="flex gap-1 mb-4">
                ${Array(5).fill().map((_, i) => `
                    <svg class="w-5 h-5 ${i < testimonial.rating ? 'text-[#c6a77f]' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                `).join('')}
            </div>
            <p class="testimonial-quote">${testimonial.quote}</p>
            <div class="testimonial-author">
                <div class="testimonial-avatar">${testimonial.initials}</div>
                <div>
                    <p class="font-semibold text-[#1f1f1f]">${testimonial.name}</p>
                    <p class="text-sm text-[#6b6b6b]">${testimonial.role}</p>
                </div>
            </div>
        </div>
    `;
}

// Stat Card Component
function createStatCard(stat) {
    return `
        <div class="stat-card">
            <div class="stat-number">${stat.number}</div>
            <div class="stat-label">${stat.label}</div>
            ${stat.change ? `
                <div class="mt-2">
                    <span class="text-sm ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}">
                        ${stat.changeType === 'positive' ? '↑' : '↓'} ${stat.change}
                    </span>
                </div>
            ` : ''}
        </div>
    `;
}

// Initialize Enhanced Components
document.addEventListener('DOMContentLoaded', function() {
    // Insert enhanced header
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        const currentPage = headerPlaceholder.getAttribute('data-current-page') || '';
        headerPlaceholder.innerHTML = createEnhancedHeader(currentPage);
    }
    
    // Insert enhanced footer
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = createEnhancedFooter();
    }

    // Mobile Menu Functionality
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            mobileMenuOverlay.classList.toggle('active');
        });
    }

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
        });
    }

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
        });
    }

    // Sticky Header Scroll Effect
    let lastScroll = 0;
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('nav-scrolled');
        } else {
            header.classList.remove('nav-scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Smooth Scroll for Anchor Links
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

    // Animate Elements on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
});

// Export components for use in other files
window.EnhancedComponents = {
    createEnhancedHeader,
    createEnhancedFooter,
    createPropertyCard,
    createTestimonialCard,
    createStatCard
};