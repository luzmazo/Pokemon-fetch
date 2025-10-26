/*async function obtenerPersonaje(id) {
  try {
    let res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
    if (!res.ok) {
      throw new Error("Personaje no encontrado");
    }
    let data = await res.json();
    console.log(data);
  } catch (error) {
    console.error(error.message);
  }
}
obtenerPersonaje(2)
*/
document.getElementById("searchBtn").addEventListener("click", async () => {
    const nombre = document.getElementById("characterName").value.toLowerCase();
    const card = document.getElementById("characterCard");
    const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';

    card.style.display = "block";

    
    if (!nombre) {
        card.innerHTML = `<p>Por favor, ingresa el nombre de un Pokémon.</p>`;
        return;
    }

    try {
        const res = await fetch(`${POKEAPI_BASE_URL}${nombre}`);
        

        if (!res.ok) {
            if (res.status === 404) {
                throw new Error("¡Pokémon no encontrado!");
            } else {
                throw new Error(`Error en la petición: ${res.status} ${res.statusText}`);
            }
        }

        const data = await res.json();

        const habilidades = data.abilities
            .map(item => `<li>${item.ability.name} ${item.is_hidden ? '(oculta)' : ''}</li>`)
            .join('');

        const tipos = data.types
            .map(item => `<span style="font-weight: bold; color: blue;">${item.type.name}</span>`)
            .join(', ');

        card.innerHTML = `
            <h2>${data.name.toUpperCase()} (#${data.id})</h2>
            <img src="${data.sprites.front_default}" alt="${data.name}"/>
            <p><strong>Altura:</strong> ${data.height / 20} m</p>
            <p><strong>Peso:</strong> ${data.weight / 10} kg</p>
            <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(', ')}</p>
            <p><strong>Habilidades:</strong> ${data.abilities.map(a => a.ability.name).join(', ')}</p>
            <p><strong>Experiencia Base:</strong> ${data.base_experience}</p>
       
          
        `;
        
    } catch (error) {
        console.error(error, "Error de búsqueda:");
        card.innerHTML = `<p style="color: red;">${error.message}</p>`;
    }
});


document.getElementById("searchTypeBtn").addEventListener("click", async () => {
  const type = document.getElementById("pokemonType").value.trim().toLowerCase();
  const infoDiv = document.getElementById("typeInfo");

  if (!type) {
    infoDiv.innerHTML = "<p style='color:red;'>Por favor ingresa un tipo de Pokémon.</p>";
    return;
  }

  infoDiv.innerHTML = "<p>Cargando...</p>";

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
    if (!res.ok) throw new Error("Tipo de Pokémon no encontrado");

    const data = await res.json();

    const name = data.name;
    const damageRelations = data.damage_relations;
    const pokemonList = data.pokemon.slice(0, 10).map(p => p.pokemon.name).join(", ");

    
    const doubleDamageTo = damageRelations.double_damage_to.map(t => t.name).join(", ") || "Ninguno";
    const doubleDamageFrom = damageRelations.double_damage_from.map(t => t.name).join(", ") || "Ninguno";

    infoDiv.innerHTML = `
      <h2>Tipo: ${name}</h2>
      <p><strong>Ventaja contra:</strong> ${doubleDamageTo}</p>
      <p><strong>Débil contra:</strong> ${doubleDamageFrom}</p>
      <p><strong>Algunos Pokémon de este tipo:</strong> ${pokemonList}</p>
    `;
  } catch (error) {
    infoDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
});



// Obtener la lista de los primeros 50 Pokémon
async function getFirst50Pokemons() {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50');
  const data = await response.json();
  return data.results;
}


async function showPokemonList() {
  const listContainer = document.getElementById('pokemonList');
  listContainer.innerHTML = '<p>Cargando Pokémon...</p>';

  try {
    const pokemons = await getFirst50Pokemons();
    listContainer.innerHTML = '';

    for (const pokemon of pokemons) {
      const response = await fetch(pokemon.url);
      const data = await response.json();

      const card = document.createElement('div');
      card.classList.add('pokemon-card');

      card.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <h3>${data.name}</h3>
      `;

      listContainer.appendChild(card);
    }
  } catch (error) {
    listContainer.innerHTML = `<p>Error al cargar los Pokémon: ${error.message}</p>`;
  }
}

showPokemonList();