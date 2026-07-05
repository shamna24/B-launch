import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const initDOMAnimations = () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
            navbar.style.padding = '1rem 0';
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // Simplified mobile menu toggle for now
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if(navLinks.style.display === 'flex') {
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#fff';
                navLinks.style.flexDirection = 'column';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }
        });
    }

    // 2. Stats Counter Animation (Intersection Observer)
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));

    function animateCounter(el, target) {
        let current = 0;
        const increment = target / 50; 
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.innerText = target;
                clearInterval(timer);
            } else {
                el.innerText = Math.ceil(current);
            }
        }, 30);
    }

    // 3. Populate Service Cards (Avyanco Tabs Style)
    const servicesContainer = document.getElementById('services-container');
    const services = [
        { title: "Business Formation", icon: "🏢", desc: "Mainland, Free Zone, and Offshore company registration." },
        { title: "Legal Structuring", icon: "⚖️", desc: "Drafting MOAs, partner agreements, and legal compliance." },
        { title: "Banking Solutions", icon: "🏦", desc: "Hassle-free corporate bank account opening assistance." },
        { title: "Growth Strategy", icon: "📈", desc: "Market research, feasibility studies, and business planning." },
        { title: "Visa Services", icon: "🛂", desc: "Investor, partner, and employment visa processing." },
        { title: "PRO Services", icon: "📝", desc: "Document clearing, approvals, and government relations." }
    ];

    if (servicesContainer) {
        servicesContainer.innerHTML = `
            <div class="tabs-list" style="flex: 1; display: flex; flex-direction: column; gap: 10px; width: 100%;"></div>
            <div class="tabs-content" style="flex: 2; background: white; padding: 4rem; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #eee; position: relative; width: 100%; overflow: hidden;"></div>
        `;
        
        const tabsList = servicesContainer.querySelector('.tabs-list');
        const tabsContent = servicesContainer.querySelector('.tabs-content');

        services.forEach((service, index) => {
            // Create Tab Button
            const tabBtn = document.createElement('div');
            tabBtn.classList.add('tab-btn');
            tabBtn.style.padding = '1.5rem 2rem';
            tabBtn.style.background = 'white';
            tabBtn.style.border = '1px solid #eee';
            tabBtn.style.borderRadius = '8px';
            tabBtn.style.cursor = 'pointer';
            tabBtn.style.fontWeight = '600';
            tabBtn.style.color = '#0f2b48';
            tabBtn.style.transition = 'all 0.3s ease';
            tabBtn.style.display = 'flex';
            tabBtn.style.alignItems = 'center';
            tabBtn.style.gap = '15px';
            
            if(index === 0) {
                tabBtn.style.borderLeft = '4px solid #f1592a';
                tabBtn.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)';
            } else {
                tabBtn.style.borderLeft = '4px solid transparent';
            }

            tabBtn.innerHTML = `<span style="color: #f1592a; font-size: 1.2rem;">0${index + 1}.</span> ${service.title}`;
            tabsList.appendChild(tabBtn);

            // Create Tab Content
            const contentPanel = document.createElement('div');
            contentPanel.classList.add('tab-panel');
            contentPanel.style.display = index === 0 ? 'block' : 'none';
            contentPanel.innerHTML = `
                <div style="font-size: 4rem; margin-bottom: 2rem; display: inline-block; padding: 1.5rem; background: rgba(241, 89, 42, 0.1); border-radius: 12px; color: #f1592a;">${service.icon}</div>
                <h3 style="font-size: 2rem; margin-bottom: 1.5rem; color: #0f2b48; font-family: 'Montserrat', sans-serif;">${service.title}</h3>
                <p style="font-size: 1.1rem; color: #666; line-height: 1.8;">${service.desc} Choosing the right setup is the most important step of the whole business setup process. Let B Launch help you choose the right authority for your business setup in Dubai based on your business's requirements.</p>
                <div style="position: absolute; top: 2rem; right: 3rem; font-size: 10rem; font-weight: 800; color: rgba(15, 43, 72, 0.03); line-height: 1; font-family: 'Montserrat', sans-serif; pointer-events: none;">0${index + 1}</div>
            `;
            tabsContent.appendChild(contentPanel);

            // Click Event
            tabBtn.addEventListener('click', () => {
                // Reset all tabs
                Array.from(tabsList.children).forEach(btn => {
                    btn.style.borderLeft = '4px solid transparent';
                    btn.style.boxShadow = 'none';
                });
                Array.from(tabsContent.children).forEach(panel => {
                    panel.style.display = 'none';
                });

                // Activate clicked tab
                tabBtn.style.borderLeft = '4px solid #f1592a';
                tabBtn.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)';
                contentPanel.style.display = 'block';

                // GSAP Animation
                gsap.fromTo(contentPanel, 
                    { opacity: 0, x: -20 }, 
                    { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }
                );
            });
        });
    }

    // 4. Typewriter Effect
    const typewriterElement = document.querySelector('.typewriter-text');
    if (typewriterElement) {
        const textToType = "Beyond Limits";
        typewriterElement.textContent = '';
        let i = 0;
        const typeWriter = () => {
            if (i < textToType.length) {
                typewriterElement.textContent += textToType.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        setTimeout(typeWriter, 800);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initDOMAnimations();
});
