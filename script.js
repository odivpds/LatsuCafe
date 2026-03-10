const menuData = [
    {
        category: "coffee",
        categoryTitle: "Coffee",
        sections: [
            {
                name: "SIGNATURE",
                color: "brand-coral", 
                items: [
                    { name: "Iced Coffee Lesstresso", desc: "House Blend Special", s: "22k", m: "26k", l: "29k" },
                    { name: "Choco Delight", desc: "Premium Cocoa Blend", s: "25k", m: "29k", l: "32k" }
                ]
            },
            {
                name: "CLASSIC COFFEE",
                color: "brand-blue",
                items: [
                    { name: "Hot Americano", s: "15k", m: "-", l: "-" },
                    { name: "Iced Americano", s: "20k", m: "24k", l: "27k" },
                    { name: "Hot Coffee Latte", s: "20k", m: "-", l: "-" },
                    { name: "Iced Coffee Latte", s: "20k", m: "24k", l: "27k" }
                ]
            },
            {
                name: "FLAVOR COFFEE",
                color: "brand-blue",
                items: [
                    { name: "Iced Vanilla Latte", s: "20k", m: "24k", l: "27k" },
                    { name: "Iced Hazelnut Latte", s: "20k", m: "24k", l: "27k" },
                    { name: "Iced Caramel Latte", s: "20k", m: "24k", l: "27k" }
                ]
            }
        ],
        addons: [
                { name: "Extra Shot Espresso", price: "+5k" }
            ]
        },
    {
        category: "non-coffee",
        categoryTitle: "NON-COFFEE",
        sections: [
            {
                name: "POWDER BASED",
                color: "brand-blue", 
                items: [
                    { name: "Matcha (Hot/Ice)", s: "19k", m: "23k", l: "26k" },
                    { name: "Taro (Hot/Ice)", s: "19k", m: "23k", l: "26k" },
                    { name: "Chocolate (Hot/Ice)", s: "19k", m: "23k", l: "26k" },
                    { name: "Red Velvet (Hot/Ice)", s: "19k", m: "23k", l: "26k" }
                ]
            },
            {
                name: "REFRESHER",
                color: "brand-blue",
                items: [
                    { name: "Ruby Rush", s: "18k", m: "22k", l: "25k" },
                    { name: "Pixel Potion", s: "18k", m: "22k", l: "25k" },
                    { name: "Pristine Pop", s: "18k", m: "22k", l: "25k" },
                    { name: "Crystal Odyssey", s: "18k", m: "22k", l: "25k" }
                ]
            },
            {
                name: "TEA",
                color: "brand-blue",
                items: [
                    { name: "Black Tea", s: "-", m: "-", l: "13k" },
                    { name: "Lychee Tea", s: "-", m: "-", l: "20k" },
                    { name: "Lemon Tea", s: "-", m: "-", l: "18k" },
                    { name: "Strawberry Tea", s: "-", m: "-", l: "18k" },
                    { name: "Milk Tea", s: "-", m: "-", l: "22k" }
                ]
            }
        ],
        addons: null 
    },
    {
        category: "Food",
        categoryTitle: "FOOD",
        sections: [
            {
                name: "SNACK",
                color: "brand-blue", 
                items: [
                    { name: "Spring Roll (4pcs / 6pcs / 9pcs)", s: "15k", m: "20k", l: "25k" },
                    { name: "Crispy Chicken Skin", s: "18k", m: "-", l: "-" },
                    { name: "French Fries (Balado / BBQ)", s: "13k", m: "-", l: "-" }
                ]
            },
            {
                name: "QUICK BITES",
                color: "brand-blue",
                items: [
                    { name: "Burger (Chicken/Beef)", s: "22k", m: "-", l: "-" },
                    { name: "Hotdog (Chicken/Beef)", s: "20k", m: "-", l: "-" },
                    { name: "Chicken Nugget (4pcs/6pcs/9pcs)*", s: "13k", m: "17k", l: "20k" },
                    { name: "Chicken Sausage (4pcs/6pcs/9pcs)", s: "15k", m: "19k", l: "22k" },
                    { name: "Chicken Wings", s: "25k", m: "-", l: "-" }
                ]
            },
            {
                name: "SPHAGETTI", 
                color: "brand-blue",
                items: [
                    { name: "Sphagetti Bolognese*", s: "22k", m: "-", l: "-" }
                ]
            },
            {
                name: "RICE BOWL",
                color: "brand-blue",
                items: [
                    { 
                        name: "Chicken Katsu", 
                        desc: "(Teriyaki Sauce/Black Pepper Sauce)", 
                        s: "25k", m: "-", l: "-" 
                    },
                    { 
                        name: "Chicken Karage", 
                        desc: "(Teriyaki Sauce/Black Pepper Sauce)", 
                        s: "25k", m: "-", l: "-" 
                    }
                ]
            }
        ],
        addons: [
            { name: "Mozzarella Cheese", price: "+5k" },
            { name: "Cheese Sauce", price: "+5k" }
        ]
    }
];

const reviewsData = [
    { text: "NAIKIN GAJI KARYAWANNYA!!!!! Pelayanannya itu lohhh best bgtttttt💙", author: "Customer Anonymous" },
    { text: "Cozy place, affordable price, good service keep it up 😊", author: "Reviewer" },
    { text: "Love the ambience and the staff was really friendly!", author: "Local Guide" },
    { text: "Tempat favorit buat nugas di Denpasar. WiFi kenceng.", author: "Budi Sudarsono" },
    { text: "Kopinya beneran less stress, harganya bersahabat.", author: "Siska Millenia" },
    { text: "Interior lantai 2-nya estetik parah.", author: "Instagrammer Bali" }
];

let currentCategory = 'coffee'; 

function renderMenu(categoryFilter = currentCategory) {
    const container = document.getElementById('menu-container');
    if (!container) return;

    // Tentukan breakpoint (Layar Desktop biasanya > 1024px)
    const isDesktop = window.innerWidth >= 1024;

    let filteredData;

    if (isDesktop) {
        // MODE DESKTOP: Tampilkan semua 3 kategori (Coffee, Non-Coffee, Food)
        filteredData = menuData; 
        container.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center";
    } else {
        // MODE MOBILE: Filter hanya 1 kategori yang dipilih
        filteredData = menuData.filter(cat => cat.category === categoryFilter);
        container.className = "flex flex-col items-center w-full gap-6";
        currentCategory = categoryFilter; // Simpan pilihan terakhir
    }

    // Mapping Data ke HTML
    container.innerHTML = filteredData.map(cat => `
        <div class="w-full flex flex-col h-full transition-all duration-500 animate-fadeIn ${isDesktop ? '' : 'max-w-md'}">
            <div class="bg-white p-8 rounded-[2.5rem] shadow-xl border border-stone-100 h-full flex flex-col">
                
                <!-- Title Header -->
                <div class="grid grid-cols-12 gap-0 mb-6 pb-2 border-b border-slate-100 text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
                    <div class="col-span-6 font-black text-brand-blue">${cat.categoryTitle}</div>
                    <div class="col-span-2 text-center">S</div>
                    <div class="col-span-2 text-center">M</div>
                    <div class="col-span-2 text-center">L</div>
                </div>

                ${cat.sections.map(section => `
                    <div class="mb-8">
                        <h4 class="text-slate-900 font-black text-[11px] mb-5 flex items-center gap-2 tracking-widest uppercase">
                            <span class="w-1.5 h-1.5 rounded-full ${section.color === 'brand-coral' ? 'bg-brand-coral' : 'bg-slate-300'}"></span> 
                            ${section.name}
                        </h4>
                        <div class="space-y-5">
                            ${section.items.map(item => `
                                <div class="grid grid-cols-12 gap-0 items-center group">
                                    <div class="col-span-6 text-left">
                                        <h6 class="font-bold text-[13px] leading-tight group-hover:text-brand-coral transition-colors">${item.name}</h6>
                                        ${item.desc ? `<p class="text-[9px] text-slate-400 mt-1 uppercase tracking-tighter">${item.desc}</p>` : ''}
                                    </div>
                                    <div class="col-span-2 text-center text-[11px] font-bold ${item.s === '-' ? 'text-slate-200' : 'text-slate-600'}">${item.s}</div>
                                    <div class="col-span-2 text-center text-[11px] font-bold border-x border-slate-50 ${item.m === '-' ? 'text-slate-200' : 'text-slate-600'}">${item.m}</div>
                                    <div class="col-span-2 text-center text-[11px] font-bold ${item.l === '-' ? 'text-slate-200' : 'text-brand-blue'}">${item.l}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}

                ${cat.addons ? `
                    <div class="mt-auto pt-6 border-t border-slate-50">
                        <span class="text-[9px] font-black text-brand-coral tracking-widest uppercase">Extra</span>
                        <div class="mt-2 space-y-1">
                            ${cat.addons.map(add => `
                                <div class="flex justify-between text-[11px] font-bold">
                                    <span class="text-slate-500">${add.name}</span>
                                    <span class="text-brand-blue">${add.price}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

window.addEventListener('resize', () => {
    renderMenu();
});

document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
});
function filterMenu(category) {
    const buttons = document.querySelectorAll('.category-btn'); 
    const container = document.getElementById('menu-container');

    if (container) container.style.opacity = '0';

    buttons.forEach(btn => {
        const btnCategory = btn.getAttribute('data-category');
        if (btnCategory === category) {
            btn.classList.add('active');
            btn.classList.remove('text-slate-500');
        } else {
            btn.classList.remove('active');
            btn.classList.add('text-slate-500');
        }
    });

    setTimeout(() => {
        renderMenu(category);
        if (container) container.style.opacity = '1';
    }, 300);
}

// Fungsi Render Review (Marquee)
function renderReviews() {
    const track1 = document.getElementById('marquee-track-1');
    const track2 = document.getElementById('marquee-track-2');
    if (!track1 || !track2) return;

    const reviewsHtml = reviewsData.map(rvw => `
        <div class="mx-4 w-[320px] md:w-[450px] flex-shrink-0 whitespace-normal">
            <div class="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/20 h-full flex flex-col justify-between shadow-xl">
                <p class="italic text-white leading-relaxed text-sm md:text-base font-light">"${rvw.text}"</p>
                <div class="mt-6 font-bold text-brand-coral flex items-center gap-2 text-[10px] uppercase tracking-[0.2em]">
                    <span class="w-6 h-[1px] bg-brand-coral"></span> ${rvw.author}
                </div>
            </div>
        </div>
    `).join('');
    
    track1.innerHTML = reviewsHtml;
    track2.innerHTML = reviewsHtml;
}

document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    renderReviews();

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('mainNavbar');
    const navLogo = document.getElementById('navLogo');
    const overlay = document.getElementById('overlay'); 
    const toggleIcon = menuToggle ? menuToggle.querySelector('i') : null;
    const navLinks = document.querySelectorAll('.nav-link');

    const closeMenu = () => {
        if(navMenu) navMenu.classList.remove('show-menu');
        if (overlay) overlay.classList.remove('active');
        if (toggleIcon) {
            toggleIcon.classList.replace('fa-times', 'fa-bars');
            toggleIcon.style.transform = "rotate(0deg)";
        }
    };

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('show-menu');
            if (overlay) overlay.classList.toggle('active');
            
            if (toggleIcon) {
                toggleIcon.style.transition = "transform 0.4s ease";
                toggleIcon.style.transform = isOpen ? "rotate(90deg)" : "rotate(0deg)";
                if (isOpen) {
                    toggleIcon.classList.replace('fa-bars', 'fa-times');
                } else {
                    toggleIcon.classList.replace('fa-times', 'fa-bars');
                }
            }
        });
    }

    if (overlay) overlay.addEventListener('click', closeMenu);
    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    const handleScroll = () => {
        const isScrolled = window.scrollY > 80;
        navbar.classList.toggle('scrolled', isScrolled);
        
        if (isScrolled) {
            navLogo.classList.add('text-brand-blue');
            navLogo.classList.remove('text-white');
            if(menuToggle) {
                menuToggle.classList.add('text-slate-800');
                menuToggle.classList.remove('text-white');
            }
        } else {
            navLogo.classList.remove('text-brand-blue');
            navLogo.classList.add('text-white');
            if(menuToggle) {
                menuToggle.classList.remove('text-slate-800');
                menuToggle.classList.add('text-white');
            }
        }

        document.querySelectorAll('.reveal').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 50) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', () => renderMenu()); 
    handleScroll();

    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        const duration = 1500;

        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const startTime = performance.now();
            const isDecimal = target % 1 !== 0; 
            const updateCount = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);

                const currentNumber = progress * target;

                if (isDecimal) {
                    counter.innerText = currentNumber.toFixed(1);
                } else {
                    counter.innerText = Math.floor(currentNumber);
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = isDecimal ? target.toFixed(1) : target;
                }
            };

            requestAnimationFrame(updateCount);
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
            overlay.classList.remove('active');
            // Reset icon hamburger jika perlu
            if (toggleIcon) toggleIcon.classList.replace('fa-times', 'fa-bars');
        });
    });

    let currentSlideIndex = 0;
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');

    function goToSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => {
            dot.classList.remove('bg-brand-coral');
            dot.classList.add('bg-white/20');
        });

        slides[index].classList.add('active');
        dots[index].classList.add('bg-brand-coral');
        dots[index].classList.remove('bg-white/20');
        
        currentSlideIndex = index;
    }

    setInterval(() => {
        let nextSlide = (currentSlideIndex + 1) % slides.length;
        goToSlide(nextSlide);
    }, 5000);

    const aboutSection = document.querySelector('#about');

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.2 });

    if (aboutSection) {
        counterObserver.observe(aboutSection);
    }

    
});