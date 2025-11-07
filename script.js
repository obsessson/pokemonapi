const resultElement = document.getElementById('results');
const navigationElement = document.querySelector('nav');
const sortForm = document.getElementById('sort-form');
navigationElement.style.display = 'none';

let pokemons = [];
let sortedPokemons = [];
let order = 1;

// --- Завантаження всіх покемонів ---
fetch('https://pokeapi.co/api/v2/pokemon')
    .then(response => response.json())
    .then(data => {
        const promises = data.results.map(pokemon => fetch(pokemon.url).then(res => res.json()));
        return Promise.all(promises);
    })
    .then(results => {
        pokemons = results;
        sortedPokemons = [...pokemons].sort((a, b) => a.id - b.id);
        sortedPokemons.forEach(pokemon => drawPokemon(pokemon));
        navigationElement.style.display = 'block';
    })
    .catch(error => console.error('Помилка завантаження:', error));


// --- Функції відображення ---
function drawPokemon(pokemon) {
    const pokemonElement = document.createElement('div');
    pokemonElement.classList.add('pokemon');
    pokemonElement.innerHTML = `
        <p>ID: #${pokemon.id}</p>
        <hr>
        <h1>${pokemon.name}</h1>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        <div class="stats">
            <p class="hp">&#10084; ${pokemon.stats[0].base_stat}</p>
            <p class="attack">&#9876; ${pokemon.stats[1].base_stat}</p>
            <p class="defense">&#128737; ${pokemon.stats[2].base_stat}</p>
        </div>
    `;

    const typeList = document.createElement('ul');
    populateListWithTypes(pokemon.types, typeList);
    pokemonElement.appendChild(typeList);
    resultElement.appendChild(pokemonElement);
}

function populateListWithTypes(types, ul) {
    types.forEach(type => {
        const li = document.createElement('li');
        li.innerText = type.type.name;
        ul.appendChild(li);
    });
}

function reDrawSortedPokemons() {
    resultElement.innerHTML = '';
    sortedPokemons.forEach(pokemon => drawPokemon(pokemon));
}

// --- Сортування ---
sortForm.addEventListener('change', function(event) {
    if (event.target.name === 'order') {
        order = event.target.value === 'upsc' ? 1 : -1;
    }

    const sortBy = sortForm['sort'].value;

    switch (sortBy) {
        case 'id':
            sortedPokemons.sort((a, b) => (a.id - b.id) * order);
            break;
        case 'name':
            sortedPokemons.sort((a, b) => a.name.localeCompare(b.name) * order);
            break;
        case 'hp':
            sortedPokemons.sort((a, b) => (a.stats[0].base_stat - b.stats[0].base_stat) * order);
            break;
        case 'attack':
            sortedPokemons.sort((a, b) => (a.stats[1].base_stat - b.stats[1].base_stat) * order);
            break;
        case 'defense':
            sortedPokemons.sort((a, b) => (a.stats[2].base_stat - b.stats[2].base_stat) * order);
            break;
    }

    reDrawSortedPokemons();
});
