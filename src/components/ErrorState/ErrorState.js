import React from "react";

export default function ErrorState({ title = "Something went wrong", message, onRetry }) {
  return (
    <div className="card error">
      <h3>{title}</h3>
      {message ? <p className="muted">{message}</p> : null}
      {onRetry ? (
        <button className="btn btn--primary" onClick={onRetry} type="button">
          Try again
        </button>
      ) : null}
    </div>
  );
}