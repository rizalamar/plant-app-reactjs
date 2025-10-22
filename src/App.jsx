import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchInput from "./components/SearchInput";
import PlantList from "./components/PlantList";
import PlantModal from "./components/PlantModal";
import { getPlants } from "./services/api";
import useDebounce from "./hooks/useDebounce";

function App() {
	const [query, setQuery] = useState("");
	const [plants, setPlants] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [selectedPlantId, setSelectedPlantId] = useState(null);
	const debouncedQuery = useDebounce(query, 500);

	//initial laod
	useEffect(() => {
		async function load() {
			setLoading(true);
			setError(null);

			try {
				const data = await getPlants("", 1);
				setPlants(data);
			} catch {
				setError("Failed to load plants.");
			} finally {
				setLoading(false);
			}
		}

		load();
	}, []);

	//search when debounced query changes
	useEffect(() => {
		async function search() {
			if (!debouncedQuery) {
				//optionally reload default list or clear
				//keep current plants or fetch default page again:
				setLoading(true);

				try {
					const data = await getPlants("", 1);
					setPlants(data);
				} catch {
					setError("Failed to load plants.");
				} finally {
					setLoading(false);
				}

				return;
			}

			setLoading(true);
			setError(null);

			try {
				const data = await getPlants(debouncedQuery, 1);
				setPlants(data);
			} catch {
				setError("Search failed.");
			} finally {
				setLoading(false);
			}
		}

		search();
	}, [debouncedQuery]);
	return (
		<div id="app" className="container">
			<Header />
			<SearchInput value={query} onChange={(v) => setQuery(v)} />
			{loading && <p className="muted">Loading...</p>}
			{error && <p className="error">{error}</p>}
			<PlantList
				plants={plants}
				onSelect={(id) => setSelectedPlantId(id)}
			/>
			<PlantModal
				plantId={selectedPlantId}
				onClose={() => setSelectedPlantId(null)}
			/>
		</div>
	);
}

export default App;
