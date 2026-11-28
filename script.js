
// ==========================================
// KAZICONNECT GROWTH - JAVASCRIPT
// ==========================================

// 1. HELPER FUNCTION
function getElement(id) {
    return document.getElementById(id);
}

// 2. LEARNING RESOURCES
const resources = [
    {
        title: "Computer Basics",
        provider: "GCFGlobal",
        type: "Hard skills",
        topic: "Digital literacy",
        desc: "Learn computer basics, email and Microsoft Office.",
        url: "https://edu.gcfglobal.org/"
    },
    {
        title: "Learn Programming",
        provider: "freeCodeCamp",
        type: "Hard skills",
        topic: "Coding",
        desc: "Free courses in HTML, CSS, JavaScript and Python.",
        url: "https://www.freecodecamp.org/learn/"
    },
    {
        title: "Graphic Design",
        provider: "Canva Design School",
        type: "Hard skills",
        topic: "Graphic design",
        desc: "Learn graphic design and digital creativity.",
        url: "https://www.canva.com/design-school/"
    },
    {
        title: "Digital Marketing",
        provider: "Google Skillshop",
        type: "Hard skills",
        topic: "Digital marketing",
        desc: "Learn digital marketing and online advertising.",
        url: "https://skillshop.withgoogle.com/"
    },
    {
        title: "Business Skills",
        provider: "OpenLearn",
        type: "Hard skills",
        topic: "Business",
        desc: "Learn business, entrepreneurship and finance.",
        url: "https://www.open.edu/openlearn/"
    },
    {
        title: "Communication Skills",
        provider: "OpenLearn",
        type: "Soft skills",
        topic: "Communication",
        desc: "Improve communication and listening skills.",
        url: "https://www.open.edu/openlearn/"
    },
    {
        title: "Leadership Skills",
        provider: "OpenLearn",
        type: "Soft skills",
        topic: "Leadership",
        desc: "Learn leadership and teamwork.",
        url: "https://www.open.edu/openlearn/"
    },
    {
        title: "Problem Solving",
        provider: "OpenLearn",
        type: "Soft skills",
        topic: "Problem-solving",
        desc: "Develop critical thinking and decision-making.",
        url: "https://www.open.edu/openlearn/"
    },
    {
        title: "Career Readiness",
        provider: "OpenLearn",
        type: "Career readiness",
        topic: "Career readiness",
        desc: "Learn about CV writing and preparing for employment.",
        url: "https://www.open.edu/openlearn/employability-hub"
    }
];

// 3. JOB AND OPPORTUNITY SOURCES
const jobs = [
    {
        title: "Jobs in Kenya",
        provider: "BrighterMonday",
        type: "Jobs",
        desc: "Explore job opportunities across Kenya.",
        url: "https://www.brightermonday.co.ke/jobs"
    },
    {
        title: "Employment Opportunities",
        provider: "Fuzu",
        type: "Jobs",
        desc: "Find jobs, career advice and learning opportunities.",
        url: "https://www.fuzu.com/kenya"
    },
    {
        title: "Available Jobs",
        provider: "JobsToApply",
        type: "Jobs",
        desc: "Explore additional job advertisements.",
        url: "https://jobstoapply.com/"
    },
    {
        title: "Remote Opportunities",
        provider: "BrighterMonday",
        type: "Remote work",
        desc: "Search for remote and work-from-home positions.",
        url: "https://www.brightermonday.co.ke/jobs"
    },
    {
        title: "Internships",
        provider: "Fuzu",
        type: "Internships",
        desc: "Explore internships and entry-level opportunities.",
        url: "https://www.fuzu.com/kenya"
    },
    {
        title: "Refugee Employment Pathways",
        provider: "UNHCR Kenya",
        type: "Refugee pathways",
        desc: "Explore official refugee employment and education pathways.",
        url: "https://help.unhcr.org/kenya/"
    }
];

// 4. SAFE TEXT DISPLAY
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}

// 5. DISPLAY LEARNING RESOURCES
let selectedSkill = "All";

function displayResources() {
    const container = getElement("resourceGrid");

    if (!container) return;

    const search = getElement("skillSearch");
    const topic = getElement("topicFilter");

    const searchText = search ? search.value.toLowerCase() : "";
    const selectedTopic = topic ? topic.value : "";

    const filtered = resources.filter(function (item) {
        const matchesType =
            selectedSkill === "All" ||
            item.type === selectedSkill;

        const matchesTopic =
            !selectedTopic ||
            item.topic === selectedTopic;

        const matchesSearch =
            (item.title + item.provider + item.desc + item.topic)
            .toLowerCase()
            .includes(searchText);

        return matchesType && matchesTopic && matchesSearch;
    });

    container.innerHTML = filtered.map(function (item) {
        return `
            <div class="resource-card">
                <span class="tag">${escapeHTML(item.type)}</span>
                <h3>${escapeHTML(item.title)}</h3>
                <p><strong>${escapeHTML(item.provider)}</strong></p>
                <p>${escapeHTML(item.desc)}</p>
                <a class="btn green"
                   href="${escapeHTML(item.url)}"
                   target="_blank"
                   rel="noopener noreferrer">
                   Start Learning →
                </a>
            </div>
        `;
    }).join("");

    if (filtered.length === 0) {
        container.innerHTML = "<p>No learning resources found.</p>";
    }
}

// 6. SKILLS FILTER BUTTONS
const skillTabs = getElement("skillTabs");

if (skillTabs) {
    skillTabs.addEventListener("click", function (event) {
        const button = event.target.closest("[data-type]");

        if (!button) return;

        selectedSkill = button.dataset.type;

        document.querySelectorAll("#skillTabs button")
            .forEach(function (tab) {
                tab.classList.remove("selected");
            });

        button.classList.add("selected");

        displayResources();
    });
}

// 7. DISPLAY JOB OPPORTUNITIES
function displayJobs() {
    const container = getElement("jobGrid");

    if (!container) return;

    const search = getElement("jobSearch");
    const type = getElement("jobType");

    const searchText = search ? search.value.toLowerCase() : "";
    const selectedType = type ? type.value : "";

    const filtered = jobs.filter(function (job) {
        const matchesType =
            !selectedType || job.type === selectedType;

        const matchesSearch =
            (job.title + job.provider + job.desc)
            .toLowerCase()
            .includes(searchText);

        return matchesType && matchesSearch;
    });

    container.innerHTML = filtered.map(function (job) {
        return `
            <div class="job-card">
                <span class="tag">${escapeHTML(job.type)}</span>
                <h3>${escapeHTML(job.title)}</h3>
                <p><strong>${escapeHTML(job.provider)}</strong></p>
                <p>${escapeHTML(job.desc)}</p>
                <a class="btn green"
                   href="${escapeHTML(job.url)}"
                   target="_blank"
                   rel="noopener noreferrer">
                   Explore Opportunity →
                </a>
            </div>
        `;
    }).join("");

    if (filtered.length === 0) {
        container.innerHTML = "<p>No opportunities found.</p>";
    }
}

// 8. DISPLAY HOMEPAGE OPPORTUNITIES
function displayHomeJobs() {
    const container = getElement("homeJobs");

    if (!container) return;

    container.innerHTML = jobs.slice(0, 3).map(function (job) {
        return `
            <div class="job-card">
                <span class="tag">${escapeHTML(job.type)}</span>
                <h3>${escapeHTML(job.title)}</h3>
                <p>${escapeHTML(job.provider)}</p>
                <p>${escapeHTML(job.desc)}</p>
                <a class="btn green"
                   href="${escapeHTML(job.url)}"
                   target="_blank"
                   rel="noopener noreferrer">
                   Explore →
                </a>
            </div>
        `;
    }).join("");
}

// 9. DISPLAY JOB PLATFORM SOURCES
function displaySources() {
    const container = getElement("sourceGrid");

    if (!container) return;

    const sources = [
        {
            name: "BrighterMonday",
            url: "https://www.brightermonday.co.ke/jobs"
        },
        {
            name: "Fuzu Kenya",
            url: "https://www.fuzu.com/kenya"
        },
        {
            name: "JobsToApply",
            url: "https://jobstoapply.com/"
        },
        {
            name: "UNHCR Kenya",
            url: "https://help.unhcr.org/kenya/"
        }
    ];

    container.innerHTML = sources.map(function (source) {
        return `
            <div class="source-card">
                <h3>${escapeHTML(source.name)}</h3>
                <a class="btn green"
                   href="${escapeHTML(source.url)}"
                   target="_blank"
                   rel="noopener noreferrer">
                   Visit Platform →
                </a>
            </div>
        `;
    }).join("");
}

// 10. WEBSITE NAVIGATION
function navigateToPage() {
    const page = location.hash.substring(1) || "home";

    document.querySelectorAll(".page").forEach(function (section) {
        section.classList.toggle("active", section.id === page);
    });

    const navigation = getElement("nav");

    if (navigation) {
        navigation.classList.remove("open");
    }
}

window.addEventListener("hashchange", navigateToPage);

// 11. MOBILE MENU
const menuButton = getElement("menuBtn");

if (menuButton) {
    menuButton.addEventListener("click", function () {
        const navigation = getElement("nav");

        if (navigation) {
            navigation.classList.toggle("open");
        }
    });
}

// 12. SEARCH AND FILTER EVENTS
if (getElement("skillSearch")) {
    getElement("skillSearch").addEventListener("input", displayResources);
}

if (getElement("topicFilter")) {
    getElement("topicFilter").addEventListener("change", displayResources);
}

if (getElement("jobSearch")) {
    getElement("jobSearch").addEventListener("input", displayJobs);
}

if (getElement("jobType")) {
    getElement("jobType").addEventListener("change", displayJobs);
}

// 13. COORDINATOR DEMO LOGIN
let loggedIn = false;

const loginForm = getElement("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        loggedIn = true;

        getElement("loginPanel").hidden = true;
        getElement("dashboard").hidden = false;

        displayAdminResources();
    });
}

const logoutButton = getElement("logout");

if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        loggedIn = false;

        getElement("loginPanel").hidden = false;
        getElement("dashboard").hidden = true;
    });
}

// 14. COORDINATOR RESOURCE MANAGEMENT
let customResources = JSON.parse(
    localStorage.getItem("kc_growth_resources") || "[]"
);

function displayAdminResources() {
    const container = getElement("adminResources");

    if (!container) return;

    const allResources = [...resources, ...customResources];

    getElement("resourceCount").textContent = allResources.length;
    getElement("jobCount").textContent = jobs.length;

    getElement("hardCount").textContent =
        allResources.filter(item => item.type === "Hard skills").length;

    getElement("softCount").textContent =
        allResources.filter(item => item.type === "Soft skills").length;

    container.innerHTML = customResources.map(function (item, index) {
        return `
            <div class="admin-row">
                <span>
                    <strong>${escapeHTML(item.title)}</strong>
                    - ${escapeHTML(item.type)}
                </span>
                <button onclick="deleteResource(${index})">
                    Delete
                </button>
            </div>
        `;
    }).join("");

    if (customResources.length === 0) {
        container.innerHTML = "<p>No additional resources yet.</p>";
    }
}

// 15. ADD A LEARNING RESOURCE
const addResourceForm = getElement("addResource");

if (addResourceForm) {
    addResourceForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const newResource = {
            title: getElement("rTitle").value.trim(),
            provider: getElement("rProvider").value.trim(),
            type: getElement("rType").value,
            topic: getElement("rTopic").value.trim(),
            url: getElement("rUrl").value.trim(),
            desc: getElement("rDesc").value.trim()
        };

        if (!/^https?:\/\//i.test(newResource.url)) {
            alert("Please enter a valid website link.");
            return;
        }

        customResources.push(newResource);

        localStorage.setItem(
            "kc_growth_resources",
            JSON.stringify(customResources)
        );

        addResourceForm.reset();

        displayResources();
        displayAdminResources();

        alert("Learning resource added successfully!");
    });
}

// 16. DELETE A LEARNING RESOURCE
function deleteResource(index) {
    if (!confirm("Are you sure you want to delete this resource?")) {
        return;
    }

    customResources.splice(index, 1);

    localStorage.setItem(
        "kc_growth_resources",
        JSON.stringify(customResources)
    );

    displayResources();
    displayAdminResources();
}

// 17. START THE WEBSITE
displayResources();
displayJobs();
displayHomeJobs();
displaySources();
navigateToPage();

// Show the saved coordinator resources if already logged in.
if (loggedIn) {
    displayAdminResources();
}

console.log("KaziConnect Growth website loaded successfully!");
