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



async function loadWatched() {

    const response = await fetch('./data/watched.json');

    const data = await response.json();

    const container = document.getElementById('watched-container');

    container.innerHTML = '';

    // Preferite
    data.favorites.forEach(show => {

        const li = document.createElement('li');

        li.textContent = `⭐ ${show.title} (${show.rating}/10)`;

        container.appendChild(li);

    });

    // Piaciute
    data.liked.forEach(show => {

        const li = document.createElement('li');

        li.textContent = `👍 ${show.title} (${show.rating}/10)`;

        container.appendChild(li);

    });

}

loadWatching();
loadWatchlist();
loadWatched();
