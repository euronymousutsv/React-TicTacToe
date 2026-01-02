import React from "react";

function GameOver({ Winner, ...props }) {
  return (
    <div id="game-over">
      <h2>GameOver!</h2>
      {Winner && <p>{Winner}</p>}
      {!Winner && <p>It's a draw!</p>}
      <p>
        <button {...props}>Rematch</button>
      </p>
    </div>
  );
}

export default GameOver;
