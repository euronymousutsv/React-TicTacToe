import { useState } from "react";
import GameBoard from "./Components/GameBoard";
import Player from "./Components/Player";

function App() {
  //Lifting State up
  //States are set on the ancestor which is closest to child element which needs the state
  const [activePlayer, setActivePlayer] = useState("X");
  function handleSelectSquare() {
    setActivePlayer((curActivePlayer) => {
      curActivePlayer === "X" ? "O" : "X";
    });
  }
  return (
    <main>
      <div id="game-container">
        Players
        <ol id="players" className="highlight-player">
          <Player
            initialName="Player 1"
            symbol="X"
            isActive={activePlayer === "X"}
          />
          <Player
            initialName="Player 2"
            symbol="O"
            isActive={activePlayer === "O"}
          />
        </ol>
        <GameBoard
          onSelectSquare={handleSelectSquare}
          activePlayerSymbol={activePlayer}
        />
      </div>
      Log
    </main>
  );
}

export default App;
