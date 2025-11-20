import React, { useEffect, useState } from "react";
import { listRestaurants } from "../api/api";
import { RestaurantCard } from "./RestaurantCard";
import type { Restaurant } from "../types/restaurant.model";
import { SearchBar } from "./SearchBar";
import { Filters } from "./Filters";

export const RestaurantList: React.FC = () => {
  const [q, setQ] = useState("");
  const [data, setData] = useState<Restaurant[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [perPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);

  const cuisines = ["Indian","Chinese","Italian","Japanese"]; // static for demo

  const fetchList = async () => {
    setLoading(true);
    try {
      const params: any = { q, page, limit: perPage };
      if (selectedCuisines.length) params.cuisine = selectedCuisines.join(",");
      if (minRating) params.minRating = minRating;
      const res = await listRestaurants(params);
      setData(res.data ?? []);
      setTotal(res.total ?? 0);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchList(); }, [q, page, selectedCuisines, minRating]);

  const toggleCuisine = (c: string) => {
    setPage(1);
    setSelectedCuisines(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  };

  return (
    <div>
      <SearchBar value={q} onChange={(v) => { setQ(v); setPage(1); }} />
      <Filters cuisines={cuisines} selected={selectedCuisines} onToggleCuisine={toggleCuisine} minRating={minRating} onMinRatingChange={(r)=> { setMinRating(r); setPage(1); }} />
      {loading ? <div>Loading...</div> : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 12 }}>
            {data.map(r => <RestaurantCard key={r._id} r={r} />)}
          </div>

          <div style={{ marginTop: 16 }}>
            <button disabled={page <= 1} onClick={() => setPage(p => p-1)}>Prev</button>
            <span style={{ margin: "0 8px" }}>Page {page} — {total} results</span>
            <button disabled={page * perPage >= total} onClick={() => setPage(p => p+1)}>Next</button>
          </div>
        </>
      )}
    </div>
  );
};
