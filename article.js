const newsContainer = document.getElementById("news");

async function loadNews() {
    try{
        const res = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json");
        const storyIds = await res.json();

        const top10 = storyIds.slice(0, 10);
        newsContainer.innerHTML = "";

        for (let id of top10) {
            const storyRes = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
            const story = await storyRes.json();

             const card = document.createElement("div");
          card.className = "card";

          card.innerHTML = `
            <h2>${story.title}</h2>
            <p class="meta">👤 ${story.by} | ⭐ ${story.score}</p>
            <a href="${story.url}" target="_blank">Read Article →</a>
          `;

          newsContainer.appendChild(card);
          
        }
    } catch (error) {
        newsContainer.innerHTML =
          "<p class='loading'>Failed to load news 😢</p>";
        console.error(error);
    }
    
}
    loadNews();