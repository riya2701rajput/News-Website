window.addEventListener("load", () => fetchNews("India"));

function reload() {
    window.location.reload();
}

async function fetchNews(query) {
    const cardsContainer = document.getElementById("cards-container");

    cardsContainer.innerHTML = "<h3>Loading news...</h3>";

    try {
        const response = await fetch(
            `https://news-website-3rfm.onrender.com/api/news?q=${encodeURIComponent(query)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch news.");
        }

        bindData(data.results);
    } catch (error) {
        console.error("News error:", error);

        cardsContainer.innerHTML =
            "<h3>Failed to fetch news. please check the backend connection.</h3>";
    }
}

function bindData(articles) {
    const cardsContainer = document.getElementById("cards-container");
    const newsCardTemplate = document.getElementById("template-news-card");

    cardsContainer.innerHTML = "";

    if (!articles || articles.length === 0) {
        cardsContainer.innerHTML = "<h3>No news found!</h3>";
        return;
    }

    articles.forEach((article) => {
        const cardClone = newsCardTemplate.content.cloneNode(true);
        fillDataInCard(cardClone, article);
        cardsContainer.appendChild(cardClone);
    });
}

function fillDataInCard(cardClone, article) {
    const newsImg = cardClone.querySelector("#news-img");
    const newsTitle = cardClone.querySelector("#news-title");
    const newsSource = cardClone.querySelector("#news-source");
    const newsDesc = cardClone.querySelector("#news-desc");

    if (article.image_url) {
    newsImg.src = article.image_url;
    newsImg.style.display = "block";
} else {
    newsImg.style.display = "none";
}
    newsImg.alt = article.title || "News image";

    newsTitle.textContent = article.title || "Untitled news";
    newsDesc.textContent = article.description || "No description available.";

    const date = article.pubDate
        ? new Date(article.pubDate).toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata"
          })
        : "Date unavailable";

    newsSource.textContent =
        `${article.source_name || "Unknown source"} · ${date}`;

    cardClone.firstElementChild.addEventListener("click", () => {
        if (article.link) {
            window.open(article.link, "_blank", "noopener,noreferrer");
        }
    });
}

let curSelectedNav = null;

function onNavItemClick(id) {
    fetchNews(id);

    const navItem = document.getElementById(id);

    curSelectedNav?.classList.remove("active");
    curSelectedNav = navItem;
    curSelectedNav?.classList.add("active");
}

const searchButton = document.getElementById("search-button");
const searchText = document.getElementById("search-text");

searchButton.addEventListener("click", () => {
    const query = searchText.value.trim();

    if (!query) return;

    fetchNews(query);

    curSelectedNav?.classList.remove("active");
    curSelectedNav = null;
});

searchText.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchButton.click();
    }
});

// Dark Mode Toggle
const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
} else {
    themeToggle.textContent = "🌙 Dark Mode";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});