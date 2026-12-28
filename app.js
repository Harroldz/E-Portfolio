// GitHub API Configuration

const username = "Harroldz";
const apiURL = `https://api.github.com/users/${username}`;

// DOM Elements

const githubStatus = document.querySelector("#github-status");
const githubProfile = document.querySelector("#github-profile");

// Featured Projects

const featuredProjects = [
    {
        id: 1,
        title: "Scholarly Insights",
        category: "Full-Stack Web Application",
        description: "A research platform that allows users to search, browse and discuss scholarly articles using the arXiv API.",
        technologies: ["Python", "FastAPI", "JavaScript", "SQLite"],
        github: "https://github.com/dingmhhh/scholarly-insights",
        demo: null,
        status: "Completed"
    },
    {
        id: 2,
        title: "Matrix E-Portfolio",
        category: "Interactive Web Application",
        description: "A Matrix-inspired professional portfolio featuring dynamic GitHub integration, interactive animations and persistent user preferences.",
        technologies: ["HTML", "CSS", "JavaScript", "REST API", "EmailJS"],
        github: null,
        demo: null,
        status: "In Development"
    }
];

// Technical Skills

const technicalSkills = [
    {
        id: 1,
        category: "Programming & Development",
        skills: ["Python", "JavaScript", "HTML", "CSS", "SQL", "FastAPI"]
    },
    {
        id: 2,
        category: "Cybersecurity",
        skills: ["Network Security", "Incident Response", "Identity & Access Management", "Threat Modeling"]
    },
    {
        id: 3,
        category: "Tools & Technologies",
        skills: ["Git", "GitHub", "Linux", "Wireshark", "REST APIs", "SQLite"]
    },
    {
        id: 4,
        category: "Infrastructure & Systems",
        skills: ["Active Directory", "Windows", "Endpoint Management", "TCP/IP", "DNS", "DHCP"]
    }
];

// Create Technical Skill Card

function createSkillCard(category) {
    const card = document.createElement("article");
    card.classList.add("skill-card");

    const title = document.createElement("h3");
    title.textContent = category.category;

    const skills = document.createElement("div");
    skills.classList.add("skill-tags");

    category.skills.forEach(skill => {
        const tag = document.createElement("span");
        tag.classList.add("technology-tag");
        tag.textContent = skill;

        skills.appendChild(tag);
    });

    card.appendChild(title);
    card.appendChild(skills);

    return card;
}

// Render Technical Skills

function renderSkills() {
    const container = document.querySelector("#technical-skills");

    container.innerHTML = "";

    technicalSkills.forEach(category => {
        const card = createSkillCard(category);
        container.appendChild(card);
    });
}

renderSkills();

// Professional Experience

const experiences = [
    {
        company: "NYC Department of Transportation",
        role: "IT & Security Specialist",
        type: "Full-time",
        location: "New York, NY",
        responsibilities: [
            "Provide enterprise IT support and identity administration for 5,000+ employees.",
            "Resolve 300+ technical and security incidents monthly.",
            "Maintain a 98% incident resolution rate within 24 hours.",
            "Develop standard operating procedures to improve troubleshooting and operational efficiency."
        ],
        technologies: [
            "Active Directory",
            "Windows",
            "Networking",
            "Incident Response",
            "Endpoint Security"
        ]
    }
];

// Create Experience Card

function createExperienceCard(experience) {
    const card = document.createElement("article");
    card.classList.add("experience-card");

    const role = document.createElement("h3");
    role.textContent = experience.role;

    const company = document.createElement("p");
    company.classList.add("experience-company");
    company.textContent = experience.company;

    const details = document.createElement("p");
    details.classList.add("experience-details");
    details.textContent = `${experience.type} | ${experience.location}`;

    const responsibilities = document.createElement("ul");
    responsibilities.classList.add("experience-responsibilities");

    experience.responsibilities.forEach(responsibility => {
        const item = document.createElement("li");
        item.textContent = responsibility;

        responsibilities.appendChild(item);
    });

    const technologies = document.createElement("div");
    technologies.classList.add("experience-technologies");

    experience.technologies.forEach(technology => {
        const tag = document.createElement("span");
        tag.classList.add("technology-tag");
        tag.textContent = technology;

        technologies.appendChild(tag);
    });

    card.appendChild(role);
    card.appendChild(company);
    card.appendChild(details);
    card.appendChild(responsibilities);
    card.appendChild(technologies);

    return card;
}

// Render Professional Experience

function renderExperience() {
    const container = document.querySelector("#experience-container");

    container.innerHTML = "";

    experiences.forEach(experience => {
        const card = createExperienceCard(experience);
        container.appendChild(card);
    });
}

renderExperience();



// Create Featured Project Card

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const category = document.createElement("p");
    category.classList.add("project-category");
    category.textContent = project.category;

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const technologies = document.createElement("div");
    technologies.classList.add("project-technologies");

    project.technologies.forEach(technology => {
        const tag = document.createElement("span");
        tag.classList.add("technology-tag");
        tag.textContent = technology;

        technologies.appendChild(tag);
    });

    const status = document.createElement("span");
    status.classList.add("project-status");
    status.textContent = project.status;

    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(description);
    card.appendChild(technologies);
    card.appendChild(status);

    return card;
}


// Render Featured Projects

function renderProjects() {
    const container = document.querySelector("#featured-projects");

    container.innerHTML = "";

    featuredProjects.forEach(project => {
        const card = createProjectCard(project);
        container.appendChild(card);
    });
}

renderProjects();

// Explain GitHub request failures
function githubErrorMessage(error, subject) {
    if (error.status === 403 || error.status === 429) return `Unable to load ${subject}: GitHub access or rate limit reached. Try again later.`;
    if (error.status === 404) return `Unable to load ${subject}: resource not found.`;
    if (error.status >= 500) return `Unable to load ${subject}: GitHub service unavailable. Try again later.`;
    if (error instanceof TypeError) return `Unable to load ${subject}: check your connection and try again.`;
    return `Unable to load ${subject}. Please try again.`;
}

// Fetch GitHub Profile

function fetchProfile() {

    githubStatus.textContent = "Loading GitHub profile...";

    fetch(apiURL)

        .then(response => {

            if (!response.ok) {
                const error = new Error(`Request failed: ${response.status}`);
                error.status = response.status;
                throw error;
            }

            return response.json();

        })

        .then(user => {

            console.log(user);

            githubStatus.textContent = "";

            renderProfile(user);

        })

        .catch(error => {

            githubStatus.textContent = githubErrorMessage(error, "GitHub profile");

            console.error(error.message);

        });

}

// Render GitHub Profile

function renderProfile(user) {

    const { name, login, avatar_url, public_repos,
        followers, following, html_url } = user;

    githubProfile.textContent = "";

    const card = document.createElement("div");
    card.classList.add("github-profile-card");

    const avatar = document.createElement("img");
    avatar.src = avatar_url;
    avatar.alt = `${login}'s GitHub avatar`;
    avatar.classList.add("github-avatar");

    const info = document.createElement("div");
    info.classList.add("github-profile-info");

    const heading = document.createElement("h3");
    heading.textContent = name || login;

    const handle = document.createElement("p");
    handle.textContent = `@${login}`;

    const stats = document.createElement("p");
    stats.classList.add("github-stats");
    stats.textContent = `Repositories: ${public_repos} | Followers: ${followers} | Following: ${following}`;

    const link = document.createElement("a");
    link.textContent = "View GitHub Profile";
    link.href = html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    info.appendChild(heading);
    info.appendChild(handle);
    info.appendChild(stats);
    info.appendChild(link);

    card.appendChild(avatar);
    card.appendChild(info);

    githubProfile.appendChild(card);

}


// Contribution Calendar
const githubActivity = document.querySelector("#github-activity");
const activityStatus = document.querySelector("#activity-status");

async function fetchActivity() {
    activityStatus.textContent = "Loading contribution calendar...";
    try {
        const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`);
        if (!response.ok) throw new Error(`Calendar request failed: ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data.contributions) || !data.contributions.length) throw new Error("Calendar data unavailable");
        renderActivity(data.contributions);
        activityStatus.textContent = "";
    } catch (error) {
        activityStatus.textContent = "Contribution calendar unavailable. View your contributions directly on GitHub.";
        githubActivity.textContent = "";
        const link = document.createElement("a");
        link.href = `https://github.com/${username}`;
        link.textContent = "View GitHub profile";
        githubActivity.appendChild(link);
        console.error(error);
    }
}

function renderActivity(contributions) {
    githubActivity.textContent = "";
    const days = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
    const total = days.reduce((sum, day) => sum + day.count, 0);
    const summary = document.createElement("p");
    summary.textContent = `${total} contributions in the past year`;
    const scroll = document.createElement("div");
    scroll.className = "contribution-scroll";
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", "Contribution calendar, scroll horizontally if needed");
    const grid = document.createElement("div");
    grid.className = "contribution-grid";
    grid.setAttribute("role", "img");
    grid.setAttribute("aria-label", `${total} contributions over the past year. Daily activity is shown by color intensity.`);
    const firstDay = new Date(days[0].date + "T00:00:00Z").getUTCDay();
    for (let i = 0; i < firstDay; i++) grid.appendChild(document.createElement("span"));
    days.forEach(day => {
        const cell = document.createElement("span");
        cell.className = `contribution-cell level-${Math.max(0, Math.min(4, Number(day.level) || 0))}`;
        cell.title = `${day.date}: ${day.count} contributions`;
        grid.appendChild(cell);
    });
    // Align month labels with the calendar's actual week columns.
    const months = document.createElement("div");
    months.className = "contribution-months";
    months.setAttribute("aria-hidden", "true");
    const weekCount = Math.ceil((firstDay + days.length) / 7);
    months.style.gridTemplateColumns = `repeat(${weekCount}, 12px)`;
    let previousMonth = "";
    let previousColumn = -4;

    days.forEach((day, index) => {
        const month = day.date.slice(0, 7);
        if (month === previousMonth) return;
        previousMonth = month;
        const column = Math.floor((firstDay + index) / 7) + 1;
        // Skip partial edge months if their labels would overlap.
        if (column - previousColumn < 3 || column > weekCount - 1) return;
        const label = document.createElement("span");
        label.textContent = new Date(day.date + "T00:00:00Z")
            .toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
        label.style.gridColumn = `${column} / span 2`;
        months.appendChild(label);
        previousColumn = column;
    });

    scroll.append(months, grid);
    const legend = document.createElement("div");
    legend.className = "contribution-legend";
    legend.append("Less");
    for (let i = 0; i <= 4; i++) {
        const cell = document.createElement("span");
        cell.className = `contribution-cell level-${i}`;
        legend.appendChild(cell);
    }
    legend.append("More");
    const link = document.createElement("a");
    link.href = `https://github.com/${username}`;
    link.textContent = "View contributions on GitHub";
    githubActivity.append(summary, scroll, legend, link);
}

// Initialize GitHub Integration

fetchProfile();
fetchActivity();


// Contact Form DOM Elements

const contactForm = document.querySelector("#contact-form");
const contactName = document.querySelector("#contact-name");
const contactCompany = document.querySelector("#contact-company");
const contactEmail = document.querySelector("#contact-email");
const contactMessage = document.querySelector("#contact-message");
const contactStatus = document.querySelector("#contact-status");
const clearDraftButton = document.querySelector("#clear-draft");

// LocalStorage Configuration

const draftKey = "portfolioContactDraft";

// EmailJS Configuration

const emailServiceID = "service_yh1mf7c";
const emailTemplateID = "template_3pmiy41";
const emailPublicKey = "btAwO-CAsRCTy1u56";

if (typeof emailjs !== "undefined") {
    emailjs.init({ publicKey: emailPublicKey });
}

const sendMessageButton = contactForm.querySelector(
    'button[type="submit"]'
);

let isSending = false;

// Save Contact Draft

function saveDraft() {

    const draft = {
        name: contactName.value,
        company: contactCompany.value,
        email: contactEmail.value,
        message: contactMessage.value
    };

    try {

        localStorage.setItem(draftKey, JSON.stringify(draft));

        contactStatus.style.color = "var(--primary-color)";
        contactStatus.textContent = "> DRAFT SAVED LOCALLY.";

    } catch (error) {

        contactStatus.style.color = "#ff4d4d";
        contactStatus.textContent = "> UNABLE TO SAVE DRAFT.";

    }

}

// Load Contact Draft

function loadDraft() {

    try {

        const savedDraft = localStorage.getItem(draftKey);

        if (savedDraft) {

            const draft = JSON.parse(savedDraft);

            contactName.value = draft.name || "";
            contactCompany.value = draft.company || "";
            contactEmail.value = draft.email || "";
            contactMessage.value = draft.message || "";

            contactStatus.style.color = "var(--primary-color)";
            contactStatus.textContent = "> PREVIOUS DRAFT RESTORED.";

        }

    } catch (error) {

        contactStatus.style.color = "#ff4d4d";
        contactStatus.textContent = "> UNABLE TO RESTORE DRAFT.";

    }

}

// Clear Contact Draft

function clearDraft() {

    contactForm.reset();

    try {

        localStorage.removeItem(draftKey);

        contactStatus.style.color = "var(--primary-color)";
        contactStatus.textContent = "> DRAFT CLEARED.";

    } catch (error) {

        contactStatus.style.color = "#ff4d4d";
        contactStatus.textContent = "> UNABLE TO CLEAR DRAFT.";

    }

}

// Contact Form Event Listeners

contactForm.addEventListener("input", saveDraft);

clearDraftButton.addEventListener("click", clearDraft);



// Validate Contact Form
function validateContactForm() {
    const fields = [
        [contactName, "Full name is required."],
        [contactCompany, "Company name is required."],
        [contactEmail, "Email address is required."],
        [contactMessage, "Message cannot be empty."]
    ];
    fields.forEach(([field]) => field.removeAttribute("aria-invalid"));
    for (const [field, message] of fields) {
        let error = "";
        if (!field.value.trim()) error = message;
        else if (field === contactEmail && !field.validity.valid) error = "Invalid email address.";
        if (error) {
            field.setAttribute("aria-invalid", "true");
            contactStatus.style.color = "#ff4d4d";
            contactStatus.textContent = `> ERROR: ${error}`;
            field.focus();
            return false;
        }
    }
    return true;
}

function emailErrorMessage(error) {
    const status = Number(error?.status);
    if (status === 429) return "Too many requests. Please wait before trying again.";
    if (status === 401 || status === 403) return "Email service authorization failed. Please contact me through LinkedIn.";
    if (status === 400 || status === 404 || status === 422) return "Email service rejected the request. Please contact me through LinkedIn.";
    if (status >= 500) return "Email service temporarily unavailable. Please try again later.";
    if (!navigator.onLine || error instanceof TypeError || status === 0) return "Connection failed. Check your internet connection and try again.";
    return "Message could not be sent. Please try again or use LinkedIn.";
}

// Send Contact Message

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (isSending) {
        return;
    }

    if (!validateContactForm()) return;

    if (typeof emailjs === "undefined") {
        contactStatus.style.color = "#ff4d4d";
        contactStatus.textContent = "> ERROR: Email service could not load. Refresh or use LinkedIn.";
        return;
    }

    isSending = true;

    sendMessageButton.disabled = true;
    clearDraftButton.disabled = true;
    sendMessageButton.textContent = "Sending...";

    contactStatus.style.color = "var(--primary-color)";
    contactStatus.textContent = "> TRANSMITTING MESSAGE...";

    emailjs.sendForm(
        emailServiceID,
        emailTemplateID,
        contactForm
    )

        .then(() => {

            clearDraft();

            contactStatus.style.color = "var(--primary-color)";
            contactStatus.textContent =
                "> MESSAGE SENT SUCCESSFULLY.";

        })

        .catch(error => {

            contactStatus.style.color = "#ff4d4d";
            contactStatus.textContent =
                `> TRANSMISSION FAILED: ${emailErrorMessage(error)}`;

            console.error("EmailJS Error:", error);

        })

        .finally(() => {

            isSending = false;

            sendMessageButton.disabled = false;
            clearDraftButton.disabled = false;
            sendMessageButton.textContent = "Send Message";

        });

});


// Enable custom validation only after the submit handler is installed.
contactForm.noValidate = true;
contactForm.addEventListener("input", event => {
    event.target.removeAttribute("aria-invalid");
});
contactForm.addEventListener("reset", () => {
    [contactName, contactCompany, contactEmail, contactMessage].forEach(field => field.removeAttribute("aria-invalid"));
});

// Restore Draft on Page Load

loadDraft();


// Digital Business Card

const downloadContactButton = document.querySelector("#download-contact");

// Download Contact Information

function downloadContactCard() {

    const vCard = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "N:Zekkas;Harry;;;",
        "FN:Harry Zekkas",
        "ADR:;;New York City;New York;;;United States",
        "URL:https://github.com/Harroldz",
        "NOTE:LinkedIn - https://www.linkedin.com/in/harry-zekkas-ab7244247/",
        "END:VCARD"
    ].join("\r\n") + "\r\n";

    const file = new Blob([vCard], {
        type: "text/vcard;charset=utf-8"
    });

    const fileURL = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = fileURL;
    link.download = "Harry-Zekkas.vcf";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(fileURL);
    }, 1000);

}

// Business Card Event Listener

downloadContactButton.addEventListener("click", downloadContactCard);


// =========================
// Matrix Introduction
// =========================

const matrixIntro = document.querySelector("#matrix-intro");
const matrixCanvas = document.querySelector("#matrix-canvas");
const skipIntroButton = document.querySelector("#skip-intro");

const matrixContext = matrixCanvas.getContext("2d");

const matrixCharacters =
    "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";

const fontSize = 16;

let columns;
let drops = [];

let matrixInterval;
let introTimeout;

function resizeMatrix() {

    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;

    columns = Math.ceil(matrixCanvas.width / fontSize);

    drops = Array.from(
        { length: columns },
        () => Math.random() * -100
    );

}

function drawMatrix() {

    matrixContext.fillStyle = "rgba(0, 0, 0, 0.08)";

    matrixContext.fillRect(
        0,
        0,
        matrixCanvas.width,
        matrixCanvas.height
    );

    matrixContext.fillStyle = "#00ff41";
    matrixContext.font = `${fontSize}px monospace`;

    drops.forEach((drop, index) => {

        const character = matrixCharacters[
            Math.floor(Math.random() * matrixCharacters.length)
        ];

        const x = index * fontSize;
        const y = drop * fontSize;

        matrixContext.fillText(character, x, y);

        if (
            y > matrixCanvas.height &&
            Math.random() > 0.975
        ) {
            drops[index] = 0;
        }

        drops[index]++;

    });

}

function endMatrixIntro() {

    matrixIntro.classList.remove("active");

    clearInterval(matrixInterval);
    clearTimeout(introTimeout);

    matrixIntro.inert = true;
    matrixIntro.setAttribute("aria-hidden", "true");

    window.removeEventListener("resize", resizeMatrix);

    try {
        sessionStorage.setItem("matrixIntroPlayed", "true");
    } catch (error) {
        console.error("SessionStorage Error:", error);
    }

}

function startMatrixIntro() {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let introPlayed = false;

    try {
        introPlayed = sessionStorage.getItem("matrixIntroPlayed");
    } catch (error) {
        console.error("SessionStorage Error:", error);
    }

    if (reducedMotion || introPlayed || !matrixContext) {
        return;
    }

    matrixIntro.inert = false;
    matrixIntro.setAttribute("aria-hidden", "false");
    matrixIntro.classList.add("active");

    resizeMatrix();

    matrixInterval = setInterval(drawMatrix, 40);

    introTimeout = setTimeout(endMatrixIntro, 3000);

    window.addEventListener("resize", resizeMatrix);

}

skipIntroButton.addEventListener("click", endMatrixIntro);

startMatrixIntro();


// =========================
// Hero Matrix Background
// =========================

const heroSection = document.querySelector("#home");

const heroCanvas = document.querySelector(
    "#hero-matrix-canvas"
);

const heroContext = heroCanvas.getContext("2d");

const heroFontSize = 16;

let heroColumns;
let heroDrops = [];
let heroInterval = null;


// Resize Hero Canvas

function resizeHeroMatrix() {

    heroCanvas.width = heroSection.clientWidth;
    heroCanvas.height = heroSection.clientHeight;

    heroColumns = Math.ceil(
        heroCanvas.width / heroFontSize
    );

    heroDrops = Array.from(
        { length: heroColumns },
        () => Math.random() *
            (heroCanvas.height / heroFontSize)
    );

}


// Draw Hero Matrix

function drawHeroMatrix() {

    heroContext.fillStyle = "rgba(5, 8, 5, 0.08)";

    heroContext.fillRect(
        0,
        0,
        heroCanvas.width,
        heroCanvas.height
    );

    heroContext.font = `${heroFontSize}px monospace`;

    heroDrops.forEach((drop, index) => {

        const character = matrixCharacters[
            Math.floor(
                Math.random() * matrixCharacters.length
            )
        ];

        const x = index * heroFontSize;
        const y = drop * heroFontSize;

        heroContext.fillStyle =
            Math.random() > 0.97
                ? "#baffca"
                : "#00ff41";

        heroContext.fillText(character, x, y);

        if (
            y > heroCanvas.height &&
            Math.random() > 0.975
        ) {
            heroDrops[index] = 0;
        }

        heroDrops[index]++;

    });

}


// Start Hero Animation

function startHeroMatrix() {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || heroInterval !== null || !heroContext) {
        return;
    }

    heroInterval = setInterval(drawHeroMatrix, 60);

}


// Stop Hero Animation

function stopHeroMatrix() {

    clearInterval(heroInterval);

    heroInterval = null;

}


// Observe Hero Visibility

const heroObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            startHeroMatrix();

        } else {

            stopHeroMatrix();

        }

    });

}, {
    threshold: 0
});


// Initialize Hero Background

resizeHeroMatrix();

heroObserver.observe(heroSection);

window.addEventListener("resize", resizeHeroMatrix);
