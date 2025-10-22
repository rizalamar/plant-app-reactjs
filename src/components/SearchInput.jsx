import React from "react";

export default function SearchInput(props) {
	const { value, onChange } = props;
	return (
		<div style={{ marginBottom: 16 }}>
			<input
				type="text"
				id="search"
				className="search-input"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				placeholder="Type a plant here..."
				aria-label="Search plant"
			/>
		</div>
	);
}
