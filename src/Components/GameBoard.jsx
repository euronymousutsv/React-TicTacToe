import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
function GameBoard({ onSelectSquare, activePlayerSymbol }) {
  const [gameBoard, setGameBoard] = useState(initialGameBoard);
  function handleSelectSquare(rowIndex, colIndex) {
    setGameBoard((prevGameBoard) => {
      //   prevGameBoard[rowIndex][colIndex] = "X"; This method is not the best practice instead create a deep copy and update the value
      const updatedBoard = [
        ...prevGameBoard.map((innerArray) => [...innerArray]),
      ];
      updatedBoard[rowIndex][colIndex] = activePlayerSymbol;
      return updatedBoard; //Update in immutable way
    });
    onSelectSquare();
  }
  return (
    <>
      {/* Rendering multiDimensional List */}
      <ol id="game-board">
        {gameBoard.map((row, rowIndex) => (
          <li key={rowIndex}>
            <ol>
              {row.map((PlayerSymbol, colIndex) => (
                <li key={colIndex}>
                  <button onClick={handleSelectSquare(rowIndex, colIndex)}>
                    {PlayerSymbol}
                  </button>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </>
  );
}

export default GameBoard;
