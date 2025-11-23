// -------------
// -- Constantes
// -------------
const
   URL = "https://pokeapi.co/api/v2/egg-group/",
   contPrincipal = document.getElementById("contPrincipal");

const //Botones
   btnPlanta   = document.getElementById("planta"),
   btnAgua     = document.getElementById("agua"),
   btnVuelo    = document.getElementById("vuelo"),
   btnMonstruo = document.getElementById("monstruo"),
   btnDragon   = document.getElementById("dragon");

// --------------------
// -- AddEventListeners
// --------------------

btnPlanta.addEventListener("click", function(){
   obtenerListaPK(URL + "plant/")
})

btnAgua.addEventListener("click", function(){
   obtenerListaPK(URL + "water1/")
})

btnVuelo.addEventListener("click", function(){
   obtenerListaPK(URL + "flying/")
})

btnMonstruo.addEventListener("click", function(){
   obtenerListaPK(URL + "monster/")
})

btnDragon.addEventListener("click", function(){
   obtenerListaPK(URL + "dragon/")
})

// ------------
// -- Funciones
// ------------ 

// crea cada tarjeta con la informacion del pokemon y la muestra en el contenedor principal
function mostrarPokemon(especie, pokemon){
   const 
      tarjeta = document.createElement("div"),
      texto = especie.flavor_text_entries.filter(elemento => elemento.language.name == "es");
   
   tarjeta.className = "col";

   tarjeta.innerHTML = 
      `
         <div class="card h-100">
            <img src="${pokemon.sprites.front_default}" class="card-img-top">
            <div class="card-body">
            <h5 class="card-title">${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h5>
            <p class="card-text">${texto[0].flavor_text}</p>
            </div>
         </div>
      `;
   
   contPrincipal.appendChild(tarjeta)
}

// obtiene la infomacion de la especie y del propio pokemon
async function obtenerYmostrarPokemon(especieUrl, pokemonUrl){
   try {
      const 
         especie = await (await fetch(especieUrl)).json(),
         pokemonUrlObj = await (await fetch(pokemonUrl)).json();

      mostrarPokemon(especie, pokemonUrlObj);

   } catch (error) {
      console.error("Ocurrió un error:", error);
   }
}


// Obtiene la lista de pokemons segun el tipo
async function obtenerListaPK(url){
   try {
      const especie = await (await fetch(url)).json();

      contPrincipal.innerHTML = "";

      especie.pokemon_species.forEach(pokemonEspecie => {
         let pokemonUrl = pokemonEspecie.url.replace("-species", "");
         obtenerYmostrarPokemon(pokemonEspecie.url, pokemonUrl);
      });

   } catch (error) {
      console.error("Ocurrió un error:", error);
   }
}