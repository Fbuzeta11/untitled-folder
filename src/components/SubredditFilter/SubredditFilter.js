import React from "react";
import { SUBREDDITS } from "../../features/subreddits/subreddits";

export default function SubredditFilter({ selected, onSelect }) {
  return (
    <div className="chips" role="list">
      {SUBREDDITS.map((s) => (
        <button
          key={s.id}
          className={`chip ${selected === s.id ? "chip--active" : ""}`}
          onClick={() => onSelect(s.id)}
          type="button"
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}