// Initialize Lenis
const lenis = new Lenis();

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);



//HERO BANNER SLIDER SCRIPT
var swiper = new Swiper('.hero-slider', {
    slidesPerView: 1,
    loop: true,
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    },
    speed: 1000,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});

//PACKAGE SLIDER SCRIPT
var swiper = new Swiper('.package-slider', {
    slidesPerView: 2.5,
    spaceBetween: 30,
    loop: true,
    speed: 1000,
    // autoplay: {
    //     delay: 2000,
    //     disableOnInteraction: false,
    // },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    breakpoints: {
        320: {
            slidesPerView: 1.2,
            spaceBetween: 16,
        },
        640: {
            slidesPerView: 2.2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2.5,
        },
    }
});

//TESTIMONAIL SLIDER SCRIPT
var swiper = new Swiper('.testimonial-slider', {
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,
    speed: 1000,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    navigation: {
        nextEl: ".testimonial-next",
        prevEl: ".testimonial-prev"
    },

    breakpoints: {
        320: {
            slidesPerView: 1.2,
            spaceBetween: 16,
        },
        640: {
            slidesPerView: 2.2,
            spaceBetween: 16,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    }
});

// GALLERY SLIDER SCRIPT
var swiper = new Swiper('.gallery-slider', {
    slidesPerView: 5,
    spaceBetween: 16,
    loop: true,
    speed: 1000,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    navigation: {
        nextEl: ".testimonial-next",
        prevEl: ".testimonial-prev"
    },

    breakpoints: {
        320: {
            slidesPerView: 1.2,
            spaceBetween: 16,
        },
        640: {
            slidesPerView: 2.2,
            spaceBetween: 16,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 30,
        },

        1024: {
            slidesPerView: 4,
            spaceBetween: 30,
        },

        1200: {
            slidesPerView: 5,
            spaceBetween: 30,
        },
    }
});

//TESTIMONAIL SLIDER SCRIPT
var swiper = new Swiper('.journys-slider', {
    slidesPerView: 2,
    spaceBetween: 16,
    loop: true,
    speed: 1000,

    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },

    navigation: {
        nextEl: ".journys-next",
        prevEl: ".journys-prev"
    },

    breakpoints: {
        320: {
            slidesPerView: 1.2,
            spaceBetween: 16,
        },
        640: {
            slidesPerView: 1.5,
            spaceBetween: 16,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 16,
        },
    }
});


gsap.registerPlugin(SplitText);

const quotes = document.querySelectorAll(".split-text");

function setupSplits() {
    quotes.forEach((quote) => {
        quote.split = new SplitText(quote, {
            type: "chars,lines",
            linesClass: "split-line"
        });

        // Set up the anim
        quote.anim = gsap.from(quote.split.chars, {
            scrollTrigger: {
                trigger: quote,
                start: "top 50%"
            },
            duration: 0.3,
            ease: "circ",
            yPercent: 50,
            autoAlpha: 0,
            stagger: 0.015
        });
    });
}

ScrollTrigger.addEventListener("refresh", setupSplits);
setupSplits();

function animateFrom(elem, direction) {
    direction = direction || 1;
    // Always animate purely along the Y-axis (vertical)
    var x = 0;
    var y = direction * 100;

    elem.style.transform = "translate(" + x + "px, " + y + "px)";
    elem.style.opacity = "0";

    gsap.fromTo(
        elem,
        {
            x: x,
            y: y,
            autoAlpha: 0
        },
        {
            duration: 1.25,
            x: 0,
            y: 0,
            autoAlpha: 1,
            ease: "expo",
            overwrite: "auto",
        }
    );
}

function hide(elem) {
    gsap.set(elem, {
        autoAlpha: 0
    });
}

document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".gs_reveal").forEach(function (elem) {
        hide(elem);

        ScrollTrigger.create({
            trigger: elem,
            onEnter: function () {
                animateFrom(elem);
            },
            onEnterBack: function () {
                animateFrom(elem, -1);
            },
            onLeave: function () {
                hide(elem);
            },
        });
    });
});


// Navbar Scroll Effect
// window.addEventListener('scroll', () => {
//     const nav = document.getElementById('main-nav');
//     if (window.scrollY > 100) {
//         nav.classList.add('bg-primary', 'shadow-lg', 'backdrop-blur-nav');
//     } else {
//         nav.classList.remove('bg-primary', 'shadow-lg', 'backdrop-blur-nav');
//     }
// });

// FAQ Accordion Logic
function toggleFaq(button) {

    const content = button.nextElementSibling;
    const icon = button.querySelector(".material-symbols-outlined");

    // Close all other FAQs in the same container
    const faqContainer = button.closest('.space-y-4') || document;
    faqContainer.querySelectorAll('button[onclick="toggleFaq(this)"]').forEach(btn => {
        if (btn !== button) {
            const otherContent = btn.nextElementSibling;
            const otherIcon = btn.querySelector(".material-symbols-outlined");
            if (otherContent && otherIcon) {
                otherContent.style.maxHeight = "0px";
                otherIcon.innerText = "add";
                otherIcon.style.transform = "rotate(0deg)";
            }
        }
    });

    // Toggle current FAQ
    if (content.style.maxHeight && content.style.maxHeight !== "0px") {
        content.style.maxHeight = "0px";
        icon.innerText = "add";
        icon.style.transform = "rotate(0deg)";
    } else {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.innerText = "remove";
        icon.style.transform = "rotate(180deg)";
    }
}

// Generic Accordion Logic
function toggleAccordion(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('.material-symbols-outlined');

    if (content.style.maxHeight && content.style.maxHeight !== '0px') {
        content.style.maxHeight = '0px';
        icon.innerText = 'add';
        icon.style.transform = 'rotate(0deg)';
    } else {
        content.style.maxHeight = content.scrollHeight + 'px';
        icon.innerText = 'remove';
        icon.style.transform = 'rotate(180deg)';
    }
}

