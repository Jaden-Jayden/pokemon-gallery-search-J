async function getpokemon() {
	const name = "url";

	const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=151,name`);

	const data = await response.json();
	console.log(data);
}

getpokemon();
