import React from "react";
import PlantCard from "./PlantCard";

export default function PlantList(props) {
	const { plants = [], onSelect } = props;

	if (!plants || plants.length === 0) {
		return <p>No plants found.</p>;
	}

	return (
		<div id="plants" className="grid">
			{plants.map((p) => (
				<PlantCard
					key={p.id}
					plant={p}
					onCLick={() => onSelect(p.id)}
				/>
			))}
		</div>
	);
}
