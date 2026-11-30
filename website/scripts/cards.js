function createCard(p) {
    const article = document.createElement("article");

    const h3 = document.createElement("h3");
    h3.textContent = p.title;

    const desc = document.createElement("p");
    desc.textContent = p.description;

    const links = document.createElement("div");
    for (const [label, href] of [["Post", p.post], ["Source", p.source]]) {
        if (!href) continue;
        const a = document.createElement("a");
        a.className = "card";
        a.href = href;
        a.textContent = label;
        links.append(a);
    }

    article.append(h3, desc, links);
    return article;
}

async function loadProjectsCards() {
    const container = document.getElementById("cards");
    if (!container) return;

    const featuredOnly = container.hasAttribute("data-featured");

    try {
        const res = await fetch("./projects/cards.json");
        if (!res.ok) throw new Error(res.status);

        const projects = (await res.json())
            .filter(p => !featuredOnly || p.featured);

        if (projects.length === 0) {
            showMessage(container, "Nothing here yet.");
            return;
        }

        container.append(...projects.map(createCard));
    } catch (err) {
        showMessage(container, "Could not load projects.");
        console.error(err);
    }
}

function showMessage(container, text) {
    const p = document.createElement("p");
    p.textContent = text;
    container.append(p);
}

loadProjectsCards();