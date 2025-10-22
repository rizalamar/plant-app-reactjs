import React, { useEffect, useState } from "react";
import { getPlantDetail } from "../services/api";

export default function PlantModal(props) {
	const { plantId, onClose } = props;
	const [detail, setDetail] = useState(null);
	const [loading, setLoading] = useState(false);
	const [err, setErr] = useState(null);

	useEffect(() => {
		let mounted = true;
		if (!plantId) {
			setDetail(null);
			setErr(null);
			return;
		}

		setLoading(true);
		setErr(null);

		getPlantDetail(plantId)
			.then((data) => {
				if (!mounted) return;
				setDetail(data);
			})
			.catch(() => {
				if (!mounted) return;
				setErr("Failed to load detail.");
			})
			.finally(() => {
				if (!mounted) return;
				setLoading(false);
			});

		return () => {
			mounted = false;
		};
	}, [plantId]);

	if (!plantId) return null;

	return (
		<div
			className="modal"
			role="dialog"
			aria-modal="true"
			onClick={(e) => {
				if (e.target.classList.contains("modal")) onClose();
			}}
		>
			<div className="modal-content">
				<button
					className="close-btn"
					onClick={onClose}
					aria-label={"Close"}
				>
					&times;
				</button>

				{loading && <p className="muted">Loading...</p>}
				{err && <p className="error">{err}</p>}

				{detail && (
					<div id="plant-detail">
						<h2 className="text-center">{detail.common_name}</h2>
						{detail.default_image?.original_url ? (
							<img
								src={detail.default_image.original_url}
								alt={detail.common_name}
								className="modal-img"
								width="240"
							/>
						) : null}
						<p>
							<strong>Scientific Name: </strong>
							{Array.isArray(detail.scientific_name)
								? detail.scientific_name[0]
								: detail.scientifi_name || ""}
						</p>

						<p>
							<strong>Cycle: </strong>
							{detail.cycle || "-"}
						</p>
						<p>
							<strong>Watering: </strong>
							{detail.watering || "-"}
						</p>
					</div>
				)}
			</div>
		</div>
	);
}
