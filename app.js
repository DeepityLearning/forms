

function formSubmit(event) {
    event.preventDefault();    
    const myForm = document.getElementById("myForm");
    console.log(myForm.checkValidity());
 
    const data = new FormData(myForm);
    console.log(data.get("name"));
    console.log(data.get("surname"));
}

function getPokemon(event){
    event.preventDefault();
    const pForm = document.getElementById("pokeform");
    console.log(pForm);
    const pData = new FormData(pForm);
    console.log(pData);
    const pokemonName = pData.get ("search-string");
    console.log(pokemonName);

    const apiUrl = "https://pokeapi.co/api/v2/pokemon/" + pokemonName;
    fetch (apiUrl)
    .then (res => res.json())
    // .then (result => console.log(result))
    .then (result => displayPokemon (result))
    .catch (error => displayPokemon (null));
}

function displayPokemon(pokemon){
    const pokeDiv = document.getElementById("pokemon-container");
    
    if (pokemon === null){
        const errorMessage = "Pokemon non trovato!";
        pokeDiv.innerText = errorMessage;
    }else{
        const pokeCard = `
    <h2>${pokemon.name}</h2>
    <img src="${pokemon.sprites.front_default}" alt="">
    `;
        pokeDiv.innerHTML = pokeCard;
    }
}