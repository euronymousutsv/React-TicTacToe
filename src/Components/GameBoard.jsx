import { useState } from "react";

function GameBoard({ onSelectSquare, board }) {
  // const [gameBoard, setGameBoard] = useState(initialGameBoard);

  // function handleSelectSquare(rowIndex, colIndex) {
  //   setGameBoard((prevGameBoard) => {
  //     //   prevGameBoard[rowIndex][colIndex] = "X"; This method is not the best practice instead create a deep copy and update the value
  //     const updatedBoard = [
  //       ...prevGameBoard.map((innerArray) => {
  //         return [...innerArray];
  //       }),
  //     ];
  //     updatedBoard[rowIndex][colIndex] = activePlayerSymbol;
  //     return updatedBoard; //Update in immutable way
  //   });
  //   onSelectSquare();
  // }
  return (
    <>
      {/* Rendering multiDimensional List */}
      <ol id="game-board">
        {board.map((row, rowIndex) => (
          <li key={rowIndex}>
            <ol>
              {row.map((playerSymbol, colIndex) => (
                <li key={colIndex}>
                  <button
                    onClick={() => onSelectSquare(rowIndex, colIndex)}
                    disabled={playerSymbol !== null}
                  >
                    {playerSymbol}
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
