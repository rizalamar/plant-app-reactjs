const API_KEY = import.meta.env.VITE_PERENUAL_KEY;
const BASE_URL =
	import.meta.env.VITE_PERENUAL_BASE || "https://perenual.com/api/v2";

async function safeFetch(url) {
	const res = await fetch(url);

	if (!res.ok) {
		const text = await res.text();
		console.log("🚀 ~ sefeFetch ~ text:", text);

		//try parse json, else throw text
		try {
			const json = JSON.parse(text);
			console.log("🚀 ~ safeFetch ~ json:", json);
			throw new Error(json.message || "API Error");
		} catch {
			throw new Error(`Non-JSON response: ${res.status}`);
		}
	}

	return res.json();
}

export async function getPlants(query = "", page = 1) {
	try {
		const q = query ? `q=${encodeURIComponent(query)}` : "";
		const url = `${BASE_URL}species-list?page=${page}&key=${API_KEY}&${q}`;
		const json = await safeFetch(url);
		return json.data || [];
	} catch (err) {
		console.error("Error fetching plants: ", err);
		throw err;
	}
}

export async function getPlantDetail(plantId) {
	try {
		const url = `${BASE_URL}species/detail/${plantId}?key=${API_KEY}`;
		const json = await safeFetch(url);
		return json;
	} catch (err) {
		console.error("Error fetching plant detail: ", err);
		throw err;
	}
}
