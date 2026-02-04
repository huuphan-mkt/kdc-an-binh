// App logic - KDC An Binh Website

document.addEventListener('DOMContentLoaded', () => {

    // Initialize header functionality (header is now static HTML)
    initHeaderScroll();
    initMobileMenu();
    initHeroSlider(); // New Slider Logic

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Current Time Update for Inventory urgency
    const timeDisplay = document.getElementById('current-time');
    if (timeDisplay) {
        const updateTime = () => {
            const now = new Date();
            timeDisplay.textContent = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + now.toLocaleDateString('vi-VN');
        };
        updateTime();
        setInterval(updateTime, 60000);
    }

    // Configuration
    const CONFIG = {
        // Để dùng Google Sheets: File -> Share -> Publish to web -> CSV -> Paste link vào đây
        // VD: 'https://docs.google.com/spreadsheets/d/e/.../pub?output=csv'
        INVENTORY_SOURCE: 'data/inventory.json'
    };

    // Inventory Logic (for gio-hang.html)
    const inventoryGrid = document.getElementById('inventory-grid');
    if (inventoryGrid) {
        let inventoryData = [];

        // Helper: Parse CSV to JSON (for Google Sheets)
        function csvToJSON(csvText) {
            const lines = csvText.trim().split('\n');
            if (lines.length < 2) return [];
            const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));

            return lines.slice(1).map(line => {
                // Simple regex to handle quoted commas
                const values = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
                const entry = {};

                headers.forEach((header, index) => {
                    let value = values[index] ? values[index].trim() : '';
                    if (value.startsWith('"') && value.endsWith('"')) {
                        value = value.slice(1, -1);
                    }
                    entry[header] = value;
                });

                if (entry.features && typeof entry.features === 'string') {
                    entry.features = entry.features.split(';').map(f => f.trim());
                }

                return entry;
            }).filter(item => item.id);
        }

        // Fetch Data
        async function fetchInventory() {
            try {
                // Simulate network delay for effect
                await new Promise(resolve => setTimeout(resolve, 500));

                const response = await fetch(CONFIG.INVENTORY_SOURCE);
                if (!response.ok) throw new Error('Failed to load inventory');

                // Detect Content-Type or Extension
                const contentType = response.headers.get('content-type');
                const isJSON = (contentType && contentType.includes('json')) || CONFIG.INVENTORY_SOURCE.endsWith('.json');

                if (isJSON) {
                    inventoryData = await response.json();
                } else {
                    const text = await response.text();
                    inventoryData = csvToJSON(text);
                }

                renderInventory(inventoryData);
            } catch (error) {
                console.error(error);
                inventoryGrid.innerHTML = `<p class="text-center text-red-500 col-span-full">Không thể tải dữ liệu bảng hàng. Vui lòng thử lại sau.</p>`;
            }
        }

        // Render Cards
        function renderInventory(items) {
            if (items.length === 0) {
                inventoryGrid.innerHTML = `<p class="text-center text-gray-500 col-span-full py-12">Không tìm thấy lô đất nào phù hợp.</p>`;
                return;
            }

            inventoryGrid.innerHTML = items.map(item => {
                let statusBadge = '';
                let opacityClass = '';
                let glowClass = '';

                // Badge styling logic
                if (item.status === 'open') {
                    statusBadge = `<div class="absolute top-4 right-4 bg-green-100/90 backdrop-blur-sm text-green-800 text-xs font-bold px-2 py-1 rounded shadow-sm z-10">MỞ BÁN</div>`;
                } else if (item.status === 'sold') {
                    statusBadge = `<div class="absolute top-4 right-4 bg-red-100/90 backdrop-blur-sm text-red-800 text-xs font-bold px-2 py-1 rounded shadow-sm z-10">ĐÃ BÁN</div>`;
                    opacityClass = 'opacity-80 grayscale-[0.5]';
                } else if (item.status === 'vip') {
                    statusBadge = `<div class="absolute top-4 right-4 bg-champagne-gold/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded shadow-sm z-10">SUẤT VIP</div>`;
                    glowClass = 'vip-glow ring-1 ring-champagne-gold';
                }

                // Default image if missing
                const imageSrc = item.image || 'assets/img/plot-1.jpg';

                return `
                <div class="inventory-card border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-xl transition-all duration-300 group relative ${opacityClass} ${glowClass}">
                    <!-- Image Section -->
                    <div class="h-48 overflow-hidden relative bg-gray-200">
                        ${statusBadge}
                        <img src="${imageSrc}" alt="${item.title}" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                        <div class="absolute bottom-3 left-4 text-white font-medium text-sm">
                            <i class="fas fa-expand-arrows-alt mr-1"></i> ${item.dimensions}
                        </div>
                    </div>
                    
                    <!-- Content Section -->
                    <div class="p-6">
                        <h3 class="font-serif text-xl font-bold ${item.status === 'sold' ? 'text-gray-500' : 'text-eco-green'} mb-1 group-hover:text-champagne-gold transition-colors">${item.title}</h3>
                        <p class="text-gray-500 text-sm mb-4 line-clamp-2 h-10">${item.description}</p>
                        
                        <div class="flex flex-wrap gap-2 mb-4">
                            ${item.features.map(f => `<span class="bg-gray-50 border border-gray-100 text-gray-600 text-[10px] uppercase tracking-wide px-2 py-1 rounded">${f}</span>`).join('')}
                        </div>
                        
                        <div class="flex justify-between items-end border-t border-gray-100 pt-4 mt-auto">
                            <div>
                                <span class="text-xs text-gray-400 block mb-1">Diện tích</span>
                                <span class="font-bold text-gray-800">${item.area}m²</span>
                            </div>
                            ${item.status !== 'sold' ?
                        `<a href="lien-he.html" class="bg-eco-green text-white text-sm px-4 py-2 rounded shadow-sm hover:bg-champagne-gold transition-colors">Báo Giá</a>` :
                        `<span class="text-gray-400 font-medium text-sm bg-gray-100 px-3 py-1 rounded">Đã bán</span>`
                    }
                        </div>
                    </div>
                </div>
                `;
            }).join('');
        }

        // Filter Logic
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterButtons.forEach(b => {
                    b.classList.remove('active', 'bg-eco-green', 'text-white');
                    b.classList.add('bg-white', 'text-gray-600');
                });
                btn.classList.add('active', 'bg-eco-green', 'text-white');
                btn.classList.remove('bg-white', 'text-gray-600');

                // Filter Data
                const filter = btn.dataset.filter;
                let filteredItems = [];

                if (filter === 'all') {
                    filteredItems = inventoryData;
                } else if (filter === 'open') {
                    filteredItems = inventoryData.filter(item => item.status === 'open' || item.status === 'vip');
                } else if (filter === 'vip') {
                    filteredItems = inventoryData.filter(item => item.status === 'vip');
                }

                renderInventory(filteredItems);
            });
        });

        // Initial Fetch
        fetchInventory();
    }
});

// Initialize Header Scroll Effect
function initHeaderScroll() {
    const header = document.getElementById('main-header');
    const headerBg = document.getElementById('header-bg');

    if (header && headerBg) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('py-2');
                header.classList.remove('py-4');
                headerBg.style.opacity = '1';
            } else {
                header.classList.add('py-4');
                header.classList.remove('py-2');
                headerBg.style.opacity = '0.8';
            }
        });
    }
}

// Initialize Mobile Menu
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Hero Slider Logic
function initHeroSlider() {
    // Target containers with hero-slider-container class
    document.querySelectorAll('.hero-slider-container').forEach(container => {
        const images = JSON.parse(container.dataset.images || '[]');
        if (images.length === 0) return;

        // Preload all images
        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });

        let activeIndex = 0;
        const slides = [];

        // Create slide elements for each image
        images.forEach((src, index) => {
            const slide = document.createElement('div');
            slide.className = 'absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out';
            slide.style.backgroundImage = `url('${src}')`;
            slide.style.zIndex = '1'; // Above container background, below overlay (z-10)
            slide.style.opacity = index === 0 ? '1' : '0';

            // Insert at the beginning of container (before overlay z-10 and content z-20)
            if (container.firstChild) {
                container.insertBefore(slide, container.firstChild);
            } else {
                container.appendChild(slide);
            }
            slides.push(slide);
        });

        // Only set up interval if multiple images
        if (images.length > 1) {
            setInterval(() => {
                const nextIndex = (activeIndex + 1) % images.length;

                // Fade out current
                slides[activeIndex].style.opacity = '0';

                // Fade in next
                slides[nextIndex].style.opacity = '1';

                activeIndex = nextIndex;
            }, 5000); // Change every 5 seconds
        }
    });
}
