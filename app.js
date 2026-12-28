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

// Fetch GitHub Profile

function fetchProfile() {

    githubStatus.textContent = "Loading GitHub profile...";

    fetch(apiURL)

        .then(response => {

            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            return response.json();

        })

        .then(user => {

            console.log(user);

            githubStatus.textContent = "";

            renderProfile(user);

        })

        .catch(error => {

            githubStatus.textContent = "Unable to load GitHub profile.";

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


// Repository DOM Elements

const githubRepositories = document.querySelector("#github-repositories");
const repositoriesStatus = document.querySelector("#repositories-status");

// Fetch GitHub Repositories

function fetchRepositories() {

    repositoriesStatus.textContent = "Loading repositories...";

    fetch(`${apiURL}/repos?per_page=100`)

        .then(response => {

            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            return response.json();

        })

        .then(repositories => {

            console.log(repositories);

            repositoriesStatus.textContent = "";

            renderRepositories(repositories);

        })

        .catch(error => {

            repositoriesStatus.textContent = "Unable to load repositories.";

            console.error(error.message);

        });

}

// Render GitHub Repositories

function renderRepositories(repositories) {

    githubRepositories.textContent = "";

    const sortedRepositories = repositories

        .filter(repo => !repo.fork)

        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    if (sortedRepositories.length === 0) {

        repositoriesStatus.textContent = "No repositories found.";

        return;

    }

    sortedRepositories.forEach(repo => {

        githubRepositories.appendChild(createRepositoryCard(repo));

    });

}

// Create Repository Card

function createRepositoryCard(repo) {

    const { name, description, language,
        stargazers_count, updated_at, html_url } = repo;

    const card = document.createElement("div");
    card.classList.add("repository-card");

    const heading = document.createElement("h4");
    heading.textContent = name;

    const details = document.createElement("p");
    details.textContent = description || "No description available.";
    details.classList.add("repository-description");

    const stats = document.createElement("p");
    stats.classList.add("repository-stats");
    stats.textContent = `${language || "Not specified"} | Stars: ${stargazers_count}`;

    const updated = document.createElement("p");
    updated.classList.add("repository-date");
    updated.textContent = `Updated: ${new Date(updated_at).toLocaleDateString()}`;

    const link = document.createElement("a");
    link.textContent = "View Repository";
    link.href = html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.appendChild(heading);
    card.appendChild(details);
    card.appendChild(stats);
    card.appendChild(updated);
    card.appendChild(link);

    return card;

}


// Activity DOM Elements

const githubActivity = document.querySelector("#github-activity");
const activityStatus = document.querySelector("#activity-status");

// Fetch GitHub Activity

function fetchActivity() {

    activityStatus.textContent = "Loading recent activity...";

    fetch(`${apiURL}/events/public?per_page=30`)

        .then(response => {

            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            return response.json();

        })

        .then(events => {

            console.log(events);

            activityStatus.textContent = "";

            renderActivity(events);

        })

        .catch(error => {

            activityStatus.textContent = "Unable to load recent activity.";

            console.error(error.message);

        });

}

// Render GitHub Activity

function renderActivity(events) {

    githubActivity.textContent = "";

    const recentEvents = events

        .filter(event =>
            event.type === "PushEvent" ||
            event.type === "CreateEvent" ||
            event.type === "PullRequestEvent" ||
            event.type === "IssuesEvent"
        )

        .slice(0, 10);

    if (recentEvents.length === 0) {

        activityStatus.textContent = "No recent public development activity.";

        return;

    }

    recentEvents.forEach(event => {

        githubActivity.appendChild(createActivityCard(event));

    });

}

// Determine Event Description

function getActivityDescription(event) {

    if (event.type === "PushEvent") {
        return "Pushed commits";
    }

    if (event.type === "CreateEvent") {
        return `Created a ${event.payload.ref_type || "resource"}`;
    }

    if (event.type === "PullRequestEvent") {
        return `Pull request: ${event.payload.action}`;
    }

    if (event.type === "IssuesEvent") {
        return `Issue: ${event.payload.action}`;
    }

    return "GitHub activity";

}

// Create Activity Card

function createActivityCard(event) {

    const { repo, created_at } = event;

    const card = document.createElement("div");
    card.classList.add("activity-card");

    const indicator = document.createElement("span");
    indicator.classList.add("activity-indicator");
    indicator.textContent = ">";

    const content = document.createElement("div");
    content.classList.add("activity-content");

    const action = document.createElement("h4");
    action.textContent = getActivityDescription(event);

    const repository = document.createElement("a");
    repository.textContent = repo.name;
    repository.href = `https://github.com/${repo.name}`;
    repository.target = "_blank";
    repository.rel = "noopener noreferrer";

    const date = document.createElement("p");
    date.classList.add("activity-date");

    date.textContent = new Date(created_at).toLocaleString();

    content.appendChild(action);
    content.appendChild(repository);
    content.appendChild(date);

    card.appendChild(indicator);
    card.appendChild(content);

    return card;

}

// Initialize GitHub Integration

fetchProfile();
fetchRepositories();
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

emailjs.init({
    publicKey: emailPublicKey
});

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



// Send Contact Message

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (isSending) {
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
                "> TRANSMISSION FAILED. Please try again.";

            console.error("EmailJS Error:", error);

        })

        .finally(() => {

            isSending = false;

            sendMessageButton.disabled = false;
            clearDraftButton.disabled = false;
            sendMessageButton.textContent = "Send Message";

        });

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
