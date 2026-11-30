const EMOJI = ["./emoji/cat_face_3D.svg",
    "./emoji/cat_with_tears_of_joy_3D.svg",
    "./emoji/cat_with_wry_smile_3D.svg",
    "./emoji/crying_cat_3D.svg",
    "./emoji/grinning_cat_with_smiling_eyes_3D.svg",
    "./emoji/kissing_cat_3D.svg",
    "./emoji/pouting_cat_3D.svg",
    "./emoji/smiling_cat_with_heart-eyes_3D.svg",
    "./emoji/weary_cat_3D.svg"];

function el(tag, text, attrs = {}) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
}

function renderList(items) {
    const list = el("ul");
    items.forEach(item => list.appendChild(el("li", item)));
    return list;
}

function renderParagraphs(content) {
    const items = Array.isArray(content) ? content : [content];
    return items.map(text => el("p", text));
}

// Builds a <section>; paragraphs unless { as: "list" } is passed
function renderSection(id, heading, content, { as = "p" } = {}) {
    const section = el("section", null, { id });
    section.appendChild(el("h2", heading));

    if (as === "list") {
        section.appendChild(renderList([].concat(content)));
    } else {
        section.append(...renderParagraphs(content));
    }
    return section;
}

// Hero section: title + optional summary
function renderHero({ title, summary }) {

    const index = Math.floor(Math.random() * EMOJI.length);
    const image = document.createElement("img");
    image.src = EMOJI.at(index);
    image.classList.add("emoji");
    const heading = el("h1", title + " ");
    heading.appendChild(image);
    const hero = el("section", null, { id: "hero" });
    hero.appendChild(heading);
    if (summary) hero.appendChild(el("p", summary));
    return hero;
}

// Hero-styled section holding a plain message (not found, errors)
function renderMessage(text) {
    return el("section", text, { id: "hero" });
}

// Full project page content
function renderProject(project) {
    return [
        renderHero(project),
        renderSection("motivation", "Motivation", project.motivation),
        renderSection("production", "Production", project.production),
        renderSection("learned", "What I learned", project.learned),
        renderSection("recap", "Personal takeaways", project.recap, { as: "list" }),
    ];
}

async function loadProject() {
    const main = document.getElementById("project");
    const slug = new URLSearchParams(window.location.search).get("slug");

    try {
        const response = await fetch("./projects/posts.json");
        if (!response.ok) throw new Error("Could not load project data");
        const projects = await response.json();

        const project = projects.find(p => p.slug === slug);
        if (!project) {
            main.appendChild(renderMessage("Project not found."));
            return;
        }

        document.title = project.title;
        main.append(...renderProject(project));
    } catch (err) {
        main.appendChild(renderMessage("Something went wrong loading this project."));
        console.error(err);
    }
}

loadProject();