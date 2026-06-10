const API = "https://pokeapi.co/api/v2/";

async function get() {
	const reponse = await fetch(API + "pokemon?offset=0&limit=151");
	const data = await reponse.json();
	return data;
}

async function get_by_name(name) {
	const reponse = await fetch(API + `pokemon/${name}`);
	const data = await reponse.json();
	return data;
}

async function call_create_card(data) {
	const name = data.name;
	const data_name = await get_by_name(name);
	const id = data.url.split("/")[data.url.split("/").length - 2];
	const card = create_card(
		data_name.sprites.front_default,
		id,
		name,
		data_name,
	);
	return card;
}

function add_stat(name, value) {
	const div = document.createElement("div");
	const h3 = document.createElement("h3");
	const label = document.createElement("label");
	const progress = document.createElement("progress");

	h3.textContent = name;
	label.textContent = value;
	progress.setAttribute("max", "300");
	progress.setAttribute("value", value);
	progress.setAttribute("id", name);
	label.setAttribute("for", name);

	div.classList.add("stat-row");
	h3.classList.add("stat-label");
	label.classList.add("stat-val");
	progress.classList.add("stat-bar-bg");

	div.append(h3, label, progress);

	return div;
}

function create_card(url, id, name, data_name) {
	const btn = document.createElement("button");
	const img = document.createElement("img");
	const p = document.createElement("p");
	const h4 = document.createElement("h4");

	btn.classList.add("poke-card");
	p.classList.add("poke-id");
	h4.classList.add("poke-name");

	img.src = url;
	let id_text = id;
	for (let i = 0; id_text.length < 3 && i < 100; i++) {
		id_text = "0" + id_text;
	}
	id_text = "#" + id_text;
	p.textContent = id_text;
	h4.textContent = name;

	btn.append(img, p, h4);

	btn.addEventListener("click", () => {
		$detail_empty.style.display = "none";
		$detail_content.classList.add("visible");

		const $detail_img = document.getElementById("detail-img");
		const $detail_id = document.getElementById("detail-id");
		const $detail_name = document.getElementById("detail-name");
		const $detail_types = document.getElementById("detail-types");
		const $d_height = document.getElementById("d-height");
		const $d_weight = document.getElementById("d-weight");
		const $d_ability = document.getElementById("d-ability");
		const $detail_stats = document.getElementById("detail-stats");

		let tipe = "";
		for (let i = 0; i < data_name.types.length; i++) {
			tipe += data_name.types[i].type.name + " ";
		}
		tipe = tipe.toUpperCase();

		$detail_img.src = data_name.sprites.other["official-artwork"].front_default;

		$detail_id.textContent = id_text;
		$detail_name.textContent = name;
		$detail_types.textContent = tipe;

		$d_height.textContent = data_name.height + " M";
		$d_weight.textContent = data_name.weight + " KG";
		$d_ability.textContent = data_name.abilities[0].ability.name;

		$detail_stats.innerHTML = "";
		for (let i = 0; i < data_name.stats.length; i++) {
			$detail_stats.appendChild(
				add_stat(stat_name_small[i], data_name.stats[i].base_stat),
			);
		}
	});

	return btn;
}

function actualise_count_badge() {
	count_badge = document.querySelectorAll(".poke-card").length;
	$count_badge.textContent = count_badge + " Pokémon";
}

const $detail_content = document.getElementById("detail-content");
const $detail_empty = document.getElementById("detail-empty");
const $detail_stats = document.getElementById("detail-stats");
const $pokemon_grid = document.getElementById("pokemon-grid");
const $count_badge = document.getElementById("count-badge");
const $search = document.getElementById("search");

let count_badge = 0;
let stat_name_small = ["HP", "ATK", "DEF", "SPA", "SPD", "SPD"];

$search.addEventListener("input", async () => {
	const data = await get();
	const value = $search.value;
	$pokemon_grid.innerHTML = "";
	for (let i = 0; i < data.results.length; i++) {
		if (data.results[i].name.includes(value)) {
			$pokemon_grid.appendChild(await call_create_card(data.results[i]));
			actualise_count_badge();
		}
	}
});

document.addEventListener("DOMContentLoaded", async () => {
	const data = await get();
	for (let i = 0; i < data.results.length; i++) {
		$pokemon_grid.appendChild(await call_create_card(data.results[i]));
		actualise_count_badge();
	}
});
