import React from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export const SearchBar: React.FC<Props> = ({ value, onChange }) => {
  return (
    <input
      placeholder="Search restaurants..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: 8, width: "100%", marginBottom: 12 }}
    />
  );
};
