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

loadWatching();
