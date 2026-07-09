



"use strict";

/*==========================================
            DOM READY
==========================================*/

document.addEventListener("DOMContentLoaded", () => {

    emailjs.init({
        publicKey: "bqVHYkapIHXBB_uqH"
    });

    Portfolio.init();

});

/*==========================================
            PORTFOLIO APP
==========================================*/

const Portfolio = {

    init() {

        this.cacheDOM();

        this.initializeTheme();

        this.initializeTypingEffect();

        this.initializeNavigation();

        this.initializeScrollProgress();

        this.initializeCounters();

        this.initializeParallax();

        this.initializeScrollIndicator();

        this.initializeRevealAnimation();


        this.initializeAchievements();

this.initializeTechStack();

this.initializeImageTilt();

this.initializeServiceCards();

this.initializeServiceLinks();


this.initializeSkills();

this.initializeSkillTags();

this.initializeLearningCards();

this.initializeLearningIcons();

this.initializeTestimonials();

this.initializeAvatarPulse();

this.initializeQuotes();

this.initializeContactForm();

this.initializeContactCards();

this.initializeSocialIcons();

this.initializeYear();

this.initializeCursorGlow();

this.initializeBackToTop();

this.initializeCopyEmail();

this.initializeProjectFilter();

this.initializeProjectHover();

this.initializeProcessCards();

this.initializeProjectButtons();

    },

    cacheDOM() {

        this.navbar = document.querySelector(".navbar");

        this.menuButton = document.querySelector(".menu-btn");

        this.navLinks = document.querySelector(".nav-links");

        this.themeButton = document.getElementById("theme-toggle");

        this.typing = document.getElementById("typing");

        this.progressBar = document.querySelector(".progress-bar");

        this.scrollDown = document.querySelector(".scroll-down");

        this.laptop = document.querySelector(".laptop-card");

        this.phone = document.querySelector(".phone-card");

        this.sections = document.querySelectorAll("section");

        this.navigationLinks = document.querySelectorAll(".nav-links a");

        this.counters = document.querySelectorAll(".stat-card h3, .achievement-card h4[data-target]");

       

    }

    

};



/*==========================================
            DARK MODE
==========================================*/

Portfolio.initializeTheme = function () {

    if (!this.themeButton) return;

    const icon = this.themeButton.querySelector("i");

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        icon.className = "fas fa-sun";

    }

    this.themeButton.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const darkMode =
            document.body.classList.contains("dark-mode");

        icon.className =
            darkMode
                ? "fas fa-sun"
                : "fas fa-moon";

        localStorage.setItem(

            "theme",

            darkMode ? "dark" : "light"

        );

    });

};



/*==========================================
        NAVIGATION
==========================================*/

Portfolio.initializeNavigation = function () {

    this.menuButton.addEventListener("click", () => {

        this.navLinks.classList.toggle("active");

        const icon = this.menuButton.querySelector("i");

        icon.className =

            this.navLinks.classList.contains("active")

                ? "fas fa-times"

                : "fas fa-bars";

    });

    this.navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            this.navLinks.classList.remove("active");

            this.menuButton.querySelector("i").className =

                "fas fa-bars";

        });

    });

    window.addEventListener("scroll", () => {

        this.navbar.classList.toggle(

            "sticky",

            window.scrollY > 60

        );

        let current = "";

        this.sections.forEach(section => {

            if (

                window.scrollY >=

                section.offsetTop - 150

            ) {

                current = section.id;

            }

        });

        this.navigationLinks.forEach(link => {

            link.classList.remove("active");

            if (

                link.getAttribute("href") ===

                "#" + current

            ) {

                link.classList.add("active");

            }

        });

    });

};


/*==========================================
        HERO TYPING
==========================================*/

Portfolio.initializeTypingEffect = function () {

    if (!this.typing) return;

    const words = [

        "Full Stack Developer",

        "Flutter Developer",

        "ASP.NET Core Developer",

        "Backend Engineer",

        "Mobile App Developer"

    ];

    let word = 0;

    let character = 0;

    let deleting = false;

    const type = () => {

        const current = words[word];

        if (!deleting) {

            this.typing.textContent =

                current.substring(0, character++);

            if (character > current.length) {

                deleting = true;

                setTimeout(type, 1500);

                return;

            }

        }

        else {

            this.typing.textContent =

                current.substring(0, character--);

            if (character < 0) {

                deleting = false;

                word++;

                if (word >= words.length)

                    word = 0;

            }

        }

        setTimeout(

            type,

            deleting ? 40 : 90

        );

    };

    type();

};

/*==========================================
        SCROLL PROGRESS BAR
==========================================*/

Portfolio.initializeScrollProgress = function () {

    if (!this.progressBar) return;

    const updateProgress = () => {

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            (window.scrollY / totalHeight) * 100;

        this.progressBar.style.width =
            `${progress}%`;

    };

    updateProgress();

    window.addEventListener(
        "scroll",
        updateProgress,
        { passive: true }
    );

};

/*==========================================
        COUNTER ANIMATION
==========================================*/

Portfolio.initializeCounters = function () {

    if (!this.counters.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target =
                Number(counter.dataset.target);

            let current = 0;

            const increment =
                Math.max(1, target / 60);

            const update = () => {

                current += increment;

                if (current < target) {

                    counter.textContent =
                        `${Math.ceil(current)}+`;

                    requestAnimationFrame(update);

                }

                else {

                    counter.textContent =
                        `${target}+`;

                }

            };

            update();

            observer.unobserve(counter);

        });

    }, {

        threshold: .6

    });

    this.counters.forEach(counter => {

        observer.observe(counter);

    });

};

/*==========================================
        SCROLL INDICATOR
==========================================*/

Portfolio.initializeScrollIndicator = function () {

    if (!this.scrollDown) return;

    const update = () => {

        this.scrollDown.style.opacity =
            window.scrollY > 350 ? "0" : "1";

        this.scrollDown.style.pointerEvents =
            window.scrollY > 350 ? "none" : "auto";

    };

    update();

    window.addEventListener(
        "scroll",
        update,
        { passive: true }
    );

};

/*==========================================
        SECTION REVEAL
==========================================*/

Portfolio.initializeRevealAnimation = function () {

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: .15

        }

    );

    this.sections.forEach(section => {

        section.classList.add("hidden");

        observer.observe(section);

    });

};
/*==========================================
        HERO PARALLAX
==========================================*/

Portfolio.initializeParallax = function () {

    if (!this.laptop || !this.phone) return;

    document.addEventListener(

        "mousemove",

        (event) => {

            const x =

                (window.innerWidth / 2 -

                    event.clientX) / 40;

            const y =

                (window.innerHeight / 2 -

                    event.clientY) / 40;

            this.laptop.style.transform =

                `rotate(-6deg)
                translate(${x}px, ${y}px)`;

            this.phone.style.transform =

                `rotate(12deg)
                translate(${-x}px, ${-y}px)`;

        }

    );

};
/*==========================================
        SMOOTH SCROLL
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target = document.querySelector(

            this.getAttribute("href")

        );

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});

/*==========================================
        SERVICE CARD ANIMATION
==========================================*/

Portfolio.initializeServiceCards = function () {

    const cards = document.querySelectorAll(".service-card");

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =
                "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "translateY(0)";

        });

    });

};

/*==========================================
        TECH STACK ANIMATION
==========================================*/

Portfolio.initializeTechStack = function () {

    const techs =
        document.querySelectorAll(".tech-stack span");

    if (!techs.length) return;

    techs.forEach((tech, index) => {

        tech.style.opacity = "0";

        tech.style.transform = "translateY(25px)";

        tech.style.transition =
            "all .5s ease";

        setTimeout(() => {

            tech.style.opacity = "1";

            tech.style.transform =
                "translateY(0)";

        }, index * 120);

    });

};

/*==========================================
        ACHIEVEMENT CARDS
==========================================*/

Portfolio.initializeAchievements = function () {

    const cards =
        document.querySelectorAll(".achievement-card");

    if (!cards.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0) scale(1)";

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: .25

        }

    );

    cards.forEach(card => {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(40px) scale(.9)";

        card.style.transition =
            ".6s ease";

        observer.observe(card);

    });

};

/*==========================================
        ABOUT IMAGE TILT
==========================================*/

Portfolio.initializeImageTilt = function () {

    const card =
        document.querySelector(".image-card");

    if (!card) return;

    card.addEventListener("mousemove", e => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const rotateX =
            (rect.height / 2 - y) / 18;

        const rotateY =
            (x - rect.width / 2) / 18;

        card.style.transform =

            `perspective(900px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =

            "perspective(900px) rotateX(0) rotateY(0)";

    });

};

/*==========================================
        SERVICE LINK EFFECT
==========================================*/

Portfolio.initializeServiceLinks = function () {

    document.querySelectorAll(".service-card a")

        .forEach(link => {

            link.addEventListener("click", () => {

                link.classList.add("clicked");

                setTimeout(() => {

                    link.classList.remove("clicked");

                }, 250);

            });

        });

};

/*==========================================
        PROJECT FILTER
==========================================*/

Portfolio.initializeProjectFilter = function () {

    const buttons = document.querySelectorAll(".filter-btn");

    const projects = document.querySelectorAll(

        ".project-card, .featured-project"

    );

    if (!buttons.length) return;

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(btn =>

                btn.classList.remove("active")

            );

            button.classList.add("active");

            const filter =

                button.dataset.filter;

            projects.forEach(project => {

                const category =

                    project.dataset.category;

                if (

                    filter === "all" ||

                    filter === category

                ) {

                    project.style.display = "";

                    requestAnimationFrame(() => {

                        project.style.opacity = "1";

                        project.style.transform =

                            "translateY(0)";

                    });

                }

                else {

                    project.style.opacity = "0";

                    project.style.transform =

                        "translateY(40px)";

                    setTimeout(() => {

                        project.style.display = "none";

                    }, 250);

                }

            });

        });

    });

};

/*==========================================
        PROJECT HOVER
==========================================*/

Portfolio.initializeProjectHover = function () {

    const cards = document.querySelectorAll(

        ".project-card"

    );

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =

                "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =

                "translateY(0)";

        });

    });

};

/*==========================================
        PROCESS CARDS
==========================================*/

Portfolio.initializeProcessCards = function () {

    const cards =

        document.querySelectorAll(

            ".process-card"

        );

    if (!cards.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(

                        "show"

                    );

                    observer.unobserve(

                        entry.target

                    );

                }

            });

        },

        {

            threshold: .2

        }

    );

    cards.forEach((card, index) => {

        card.classList.add("hidden");

        card.style.transitionDelay =

            `${index * .15}s`;

        observer.observe(card);

    });

};

/*==========================================
        FEATURED PROJECT BUTTONS
==========================================*/

Portfolio.initializeProjectButtons = function () {

    const buttons =

        document.querySelectorAll(

            ".featured-project .btn"

        );

    buttons.forEach(button => {

        if (

            button.getAttribute("href") === "#"

        ) {

            button.addEventListener(

                "click",

                e => {

                    e.preventDefault();

                    this.showToast(

                        "Project link will be available soon."

                    );

                }

            );

        }

    });

};

/*==========================================
        TOAST
==========================================*/

Portfolio.showToast = function (

    message,

    type = "success"

) {

    let toast =

        document.querySelector(".toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.className = "toast";

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.classList.add("show");

    toast.classList.remove("error");

    if (type === "error") {

        toast.classList.add("error");

    }

    clearTimeout(this.toastTimeout);

    this.toastTimeout =

        setTimeout(() => {

            toast.classList.remove("show");

        }, 3000);

};

/*==========================================
        SKILLS ANIMATION
==========================================*/

Portfolio.initializeSkills = function () {

    const cards = document.querySelectorAll(".skill-category");

    if (!cards.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const index = [...cards].indexOf(entry.target);

                setTimeout(() => {

                    entry.target.classList.add("show");

                }, index * 150);

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: .2

    });

    cards.forEach(card => {

        card.classList.add("hidden");

        observer.observe(card);

    });

};

/*==========================================
        SKILL TAGS
==========================================*/

Portfolio.initializeSkillTags = function () {

    const tags = document.querySelectorAll(".skill-tags span");

    tags.forEach((tag, index) => {

        tag.style.opacity = "0";

        tag.style.transform = "translateY(15px)";

        tag.style.transition = ".35s ease";

        setTimeout(() => {

            tag.style.opacity = "1";

            tag.style.transform = "translateY(0)";

        }, index * 40);

    });

};

/*==========================================
        LEARNING CARDS
==========================================*/

Portfolio.initializeLearningCards = function () {

    const cards = document.querySelectorAll(".learning-card");

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =

                "translateY(-10px) scale(1.03)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =

                "translateY(0) scale(1)";

        });

    });

};
/*==========================================
        LEARNING ICONS
==========================================*/

Portfolio.initializeLearningIcons = function () {

    document.querySelectorAll(

        ".learning-card i"

    ).forEach(icon => {

        icon.addEventListener("mouseenter", () => {

            icon.style.transform =

                "rotate(360deg) scale(1.2)";

        });

        icon.addEventListener("mouseleave", () => {

            icon.style.transform =

                "rotate(0deg) scale(1)";

        });

    });

};
/*==========================================
        TESTIMONIALS
==========================================*/

Portfolio.initializeTestimonials = function () {

    const cards =

        document.querySelectorAll(

            ".testimonial-card"

        );

    if (!cards.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const index = [...cards].indexOf(entry.target);

                setTimeout(() => {

                    entry.target.classList.add("show");

                }, index * 180);

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: .2

    });

    cards.forEach(card => {

        card.classList.add("hidden");

        observer.observe(card);

    });

};

/*==========================================
        AVATAR EFFECT
==========================================*/

Portfolio.initializeAvatarPulse = function () {

    const avatars =

        document.querySelectorAll(".avatar");

    avatars.forEach(avatar => {

        avatar.addEventListener("mouseenter", () => {

            avatar.animate([

                {

                    transform: "scale(1)"

                },

                {

                    transform: "scale(1.15)"

                },

                {

                    transform: "scale(1)"

                }

            ], {

                duration: 500

            });

        });

    });

};

/*==========================================
        QUOTE ICON
==========================================*/

Portfolio.initializeQuotes = function () {

    document.querySelectorAll(

        ".quote i"

    ).forEach(icon => {

        icon.addEventListener("mouseenter", () => {

            icon.style.transform =

                "rotate(-15deg)";

        });

        icon.addEventListener("mouseleave", () => {

            icon.style.transform =

                "rotate(0deg)";

        });

    });

};

/*==========================================
        CONTACT FORM
==========================================*/

Portfolio.initializeContactForm = function () {

    const form = document.getElementById("contact-form");

    if (!form) return;

    const submitButton = form.querySelector(
        'button[type="submit"]'
    );

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !subject || !message) {

            this.showToast(
                "Please complete every field.",
                "error"
            );

            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        this.sendEmail(form)
            .finally(() => {

                submitButton.disabled = false;
                submitButton.textContent = "Send Message";

            });

    });

};

/*==========================================
        EMAIL JS
==========================================*/

Portfolio.sendEmail = function (form) {

    emailjs.sendForm(

        "service_xvyeiqe",

        "template_yh1g5j7",

        form

    )

    .then(() => {

        this.showToast(

            "Message sent successfully."

        );

        form.reset();

    })

     .catch((error) => {

        console.error("EmailJS Error:", error);

        this.showToast(
            error.text || "Unable to send message.",
            "error"
        );

    });

};

/*==========================================
        CONTACT CARD
==========================================*/

Portfolio.initializeContactCards = function () {

    document.querySelectorAll(

        ".contact-card"

    ).forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform =

                "translateX(10px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =

                "translateX(0)";

        });

    });

};

/*==========================================
        SOCIAL ICONS
==========================================*/

Portfolio.initializeSocialIcons = function () {

    document.querySelectorAll(

        ".contact-social a"

    ).forEach(icon => {

        icon.addEventListener("mouseenter", () => {

            icon.style.transform =

                "translateY(-8px)";

        });

        icon.addEventListener("mouseleave", () => {

            icon.style.transform =

                "translateY(0)";

        });

    });

};

/*==========================================
        COPY EMAIL
==========================================*/

Portfolio.initializeCopyEmail = function () {

    const email =

        document.querySelector(

            ".contact-card:first-child p"

        );

    if (!email) return;

    email.style.cursor = "pointer";

    email.title = "Click to copy";

    email.addEventListener(

        "click",

        () => {

            navigator.clipboard.writeText(

                email.textContent

            );

            this.showToast(

                "Email copied."

            );

        }

    );

};

/*==========================================
        FOOTER YEAR
==========================================*/

Portfolio.initializeYear = function () {

    const year =

        document.getElementById("year");

    if (year) {

        year.textContent =

            new Date().getFullYear();

    }

};

/*==========================================
        CURSOR GLOW
==========================================*/

Portfolio.initializeCursorGlow = function () {

    const glow =

        document.querySelector(

            ".cursor-glow"

        );

    if (!glow) return;

    document.addEventListener(

        "mousemove",

        e => {

            glow.style.left =

                e.clientX - 120 + "px";

            glow.style.top =

                e.clientY - 120 + "px";

        }

    );

};

/*==========================================
        BACK TO TOP
==========================================*/

Portfolio.initializeBackToTop = function () {

    const button =

        document.getElementById(

            "backToTop"

        );

    if (!button) return;

    window.addEventListener(

        "scroll",

        () => {

            button.classList.toggle(

                "show",

                window.scrollY > 600

            );

        },

        {

            passive: true

        }

    );

    button.addEventListener(

        "click",

        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }

    );

};























// document.addEventListener("DOMContentLoaded", () => {

//     initializeTheme();

//     initializeMobileMenu();

//     initializeTypingEffect();

//     initializeNavbar();

//     initializeScrollIndicator();

// });


// /* ==========================================
//    DARK MODE
// ========================================== */

// function initializeTheme() {

//     const themeButton = document.getElementById("theme-toggle");

//     const icon = themeButton.querySelector("i");

//     const savedTheme = localStorage.getItem("theme");

//     if (savedTheme === "dark") {

//         document.body.classList.add("dark-mode");

//         icon.className = "fas fa-sun";

//     }

//     themeButton.addEventListener("click", () => {

//         document.body.classList.toggle("dark-mode");

//         const isDark = document.body.classList.contains("dark-mode");

//         icon.className = isDark
//             ? "fas fa-sun"
//             : "fas fa-moon";

//         localStorage.setItem(
//             "theme",
//             isDark ? "dark" : "light"
//         );

//     });

// }


// /* ==========================================
//    MOBILE MENU
// ========================================== */

// function initializeMobileMenu() {

//     const menuButton = document.querySelector(".menu-btn");

//     const navLinks = document.querySelector(".nav-links");

//     menuButton.addEventListener("click", () => {

//         navLinks.classList.toggle("active");

//         const icon = menuButton.querySelector("i");

//         if (navLinks.classList.contains("active")) {

//             icon.className = "fas fa-times";

//         }

//         else {

//             icon.className = "fas fa-bars";

//         }

//     });

//     document.querySelectorAll(".nav-links a")
//         .forEach(link => {

//             link.addEventListener("click", () => {

//                 navLinks.classList.remove("active");

//                 menuButton.querySelector("i").className = "fas fa-bars";

//             });

//         });

// }


// /* ==========================================
//    TYPING EFFECT
// ========================================== */

// function initializeTypingEffect() {

//     const typing = document.getElementById("typing");

//     const words = [

//         "Full Stack Developer",

//         "Mobile App Developer",

//         "Backend Engineer",

//         "Flutter Developer",

//         "ASP.NET Developer"

//     ];

//     let wordIndex = 0;

//     let charIndex = 0;

//     let deleting = false;

//     function type() {

//         const currentWord = words[wordIndex];

//         if (!deleting) {

//             typing.textContent =
//                 currentWord.substring(0, charIndex++);

//             if (charIndex > currentWord.length) {

//                 deleting = true;

//                 setTimeout(type, 1500);

//                 return;

//             }

//         }

//         else {

//             typing.textContent =
//                 currentWord.substring(0, charIndex--);

//             if (charIndex < 0) {

//                 deleting = false;

//                 wordIndex++;

//                 if (wordIndex >= words.length)
//                     wordIndex = 0;

//             }

//         }

//         setTimeout(type, deleting ? 40 : 90);

//     }

//     type();

// }


// /* ==========================================
//    NAVBAR SCROLL EFFECT
// ========================================== */

// function initializeNavbar() {

//     const navbar = document.querySelector(".navbar");

//     window.addEventListener("scroll", () => {

//         if (window.scrollY > 50) {

//             navbar.style.padding = ".8rem 8%";

//             navbar.style.boxShadow =
//                 "0 8px 20px rgba(0,0,0,.08)";

//         }

//         else {

//             navbar.style.padding = "1rem 8%";

//             navbar.style.boxShadow = "none";

//         }

//     });

// }


// /* ==========================================
//    ACTIVE NAVIGATION
// ========================================== */

// const sections = document.querySelectorAll("section");

// const navLinks = document.querySelectorAll(".nav-links a");

// window.addEventListener("scroll", () => {

//     let current = "";

//     sections.forEach(section => {

//         const sectionTop = section.offsetTop - 150;

//         if (scrollY >= sectionTop) {

//             current = section.getAttribute("id");

//         }

//     });

//     navLinks.forEach(link => {

//         link.classList.remove("active");

//         if (link.getAttribute("href") === "#" + current) {

//             link.classList.add("active");

//         }

//     });

// });


// /* ==========================================
//    SCROLL DOWN BUTTON
// ========================================== */

// function initializeScrollIndicator() {

//     const scrollBtn =
//         document.querySelector(".scroll-down");

//     window.addEventListener("scroll", () => {

//         if (window.scrollY > 400) {

//             scrollBtn.style.opacity = "0";

//         }

//         else {

//             scrollBtn.style.opacity = "1";

//         }

//     });

// }

// //loader
// window.addEventListener("load", () => {

//     const loader = document.querySelector(".loader");

//     setTimeout(() => {

//         loader.classList.add("hide");

//     }, 900);

// });
// // progress bar
// window.addEventListener("scroll", () => {

//     const totalHeight =
//         document.body.scrollHeight -
//         window.innerHeight;

//     const progress =
//         (window.pageYOffset / totalHeight) * 100;

//     document.querySelector(".progress-bar")
//         .style.width = progress + "%";

// });

// //cursor glow
// const glow =
// document.querySelector(".cursor-glow");

// document.addEventListener("mousemove",(e)=>{

//     glow.style.left=e.clientX-120+"px";

//     glow.style.top=e.clientY-120+"px";

// });

// const observer =
// new IntersectionObserver(entries=>{

//     entries.forEach(entry=>{

//         if(entry.isIntersecting){

//             entry.target.classList.add("show");

//         }

//     });

// });

// document.querySelectorAll("section").forEach(section=>{

//     section.classList.add("hidden");

//     observer.observe(section);

// });

// const spotlight=document.querySelector(".spotlight");

// document.addEventListener("mousemove",(e)=>{

//     spotlight.style.left=e.clientX+"px";

//     spotlight.style.top=e.clientY+"px";

// });

// //mouse parallex effect
// const laptop=document.querySelector(".laptop-card");

// const phone=document.querySelector(".phone-card");

// document.addEventListener("mousemove",(e)=>{

//     const x=(window.innerWidth/2-e.clientX)/40;

//     const y=(window.innerHeight/2-e.clientY)/40;

//     laptop.style.transform=

//     `rotate(-6deg)
//      translate(${x}px,${y}px)`;

//     phone.style.transform=

//     `rotate(12deg)
//     translate(${-x}px,${-y}px)`;

// });

// const counters=document.querySelectorAll(".stat-card h3");

// counters.forEach(counter=>{

//     const target=parseInt(counter.innerText);

//     let current=0;

//     const speed=target/50;

//     const update=()=>{

//         current+=speed;

//         if(current<target){

//             counter.innerText=
//             Math.ceil(current)+"+";

//             requestAnimationFrame(update);

//         }

//         else{

//             counter.innerText=
//             target+"+";

//         }

//     };

//     update();

// });
