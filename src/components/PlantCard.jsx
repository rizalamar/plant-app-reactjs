import React from "react";

export default function PlantCard(props) {
	const { plant, onClick } = props;

	const thumb = plant.default_image?.thumbnail || "";
	const common = plant.common_name || plant.scientific_name || "No Name";

	return (
		<div
			className="plant-card"
			role="button"
			onClick={onClick}
			tabIndex={0}
		>
			{thumb ? (
				<img src={thumb} alt={common} className="plant-thumb" />
			) : (
				<div className="no-thumb">No Image</div>
			)}

			<p className="plant-name">{common}</p>
		</div>
	);
}
