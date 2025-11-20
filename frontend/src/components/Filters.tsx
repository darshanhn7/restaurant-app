import React from "react";

type Props = {
  cuisines: string[];
  selected: string[];
  onToggleCuisine: (c: string) => void;
  minRating: number;
  onMinRatingChange: (r: number) => void;
};

export const Filters: React.FC<Props> = ({ cuisines, selected, onToggleCuisine, minRating, onMinRatingChange }) => {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
      <div>
        <strong>Cuisine</strong>
        <div style={{ display: "flex", gap: 8 }}>
          {cuisines.map(c => (
            <label key={c}>
              <input type="checkbox" checked={selected.includes(c)} onChange={() => onToggleCuisine(c)} /> {c}
            </label>
          ))}
        </div>
      </div>
      <div>
        <strong>Min Rating</strong>
        <select value={minRating} onChange={(e) => onMinRatingChange(parseFloat(e.target.value))}>
          <option value={0}>Any</option>
          <option value={3}>3+</option>
          <option value={4}>4+</option>
        </select>
      </div>
    </div>
  );
};
