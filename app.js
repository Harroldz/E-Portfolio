// GitHub API Configuration

const username = "Harroldz";
const apiURL = `https://api.github.com/users/${username}`;

// DOM Elements

const githubStatus = document.querySelector("#github-status");
const githubProfile = document.querySelector("#github-profile");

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

// Initialize GitHub Integration

fetchProfile();
fetchRepositories();
