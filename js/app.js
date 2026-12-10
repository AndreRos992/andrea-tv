function getPlatformClass(platform) {

    const p = platform.toLowerCase();

    if (p.includes('netflix')) return 'netflix';

    if (p.includes('prime')) return 'prime';

    if (p.includes('disney')) return 'disney';

    if (p.includes('paramount')) return 'paramount';

    if (p.includes('dazn')) return 'dazn';

    if (p.includes('apple')) return 'apple';

    return 'sky';

}

async function loadWatching() {

    const response = await fetch('./data/watching.json');
    const data = await response.json();

    const container = document.getElementById('watching-list');

    container.innerHTML = '';

    data.watching.forEach(show => {

        const li = document.createElement('li');

        li.textContent = show.title;

        container.appendChild(li);

    });
}



async function loadWatchlist() {

    const response = await fetch('./data/watchlist.json');

    const data = await response.json();

    const container = document.getElementById('watchlist-container');

    container.innerHTML = '';

    data.watchlist.forEach(title => {

        const li = document.createElement('li');

        li.textContent = title;

        container.appendChild(li);

    });

}

async function loadRecommendations() {

    const response = await fetch('./data/recommendations.json');

    const data = await response.json();

    const container = document.getElementById('recommendations-container');

    container.innerHTML = '';

    data.recommendations.forEach(item => {

        const li = document.createElement('li');

        li.textContent =
            `${item.title} • ${item.platform} • Score ${item.score}`;

        container.appendChild(li);

    });

}

async function loadLive() {

    const response = await fetch('./data/live.json');

    const data = await response.json();

    const container = document.getElementById('live-container');

    container.innerHTML = '';

    data.live.forEach(item => {

        let icon = "📺";

        if (item.type === "SPORT") {
            icon = "⚽";
        }

        if (item.type === "MOVIE") {
            icon = "🎬";
        }

        const card = document.createElement('div');

        card.className = 'item-card';

        card.innerHTML = `
            <div class="item-title">
                ${icon} ${item.title}
            </div>

            <div class="item-info">
                ${item.channel}
            </div>

            <div class="badge">
                ${item.time}
            </div>
        `;

        container.appendChild(card);

    });

}

async function loadSeries() {

    const response = await fetch('./data/series.json');

    const data = await response.json();

    const container = document.getElementById('series-container');

    container.innerHTML = '';

    data.series.slice(0, 5).forEach(item => {

        const card = document.createElement('div');

        card.className = 'item-card';

        const platformClass =
    getPlatformClass(item.platform);

card.innerHTML = `
    <div class="item-title">${item.title}</div>

    <div class="platform-badge ${platformClass}">
        ${item.platform}
    </div>

    <div class="score">
        ⭐ ${item.score}
    </div>
`;

        container.appendChild(card);

    });

}


async function loadMovies() {

    const response = await fetch('./data/movies.json');

    const data = await response.json();

    const container = document.getElementById('movies-container');

    container.innerHTML = '';

    data.live.slice(0, 8).forEach(item => {

        const card = document.createElement('div');

        card.className = 'item-card';

       const platformClass =
    getPlatformClass(item.platform);

card.innerHTML = `
    <div class="item-title">${item.title}</div>

    <div class="platform-badge ${platformClass}">
        ${item.platform}
    </div>

    <div class="score">
        ⭐ ${item.score}
    </div>
`;

        container.appendChild(card);

    });

}
loadWatching();
loadWatchlist();
loadRecommendations();
loadLive();
loadSeries();
loadMovies();
