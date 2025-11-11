import React, { useState } from "react";
import "../../styles/index.css"

const GameBoard = () => {

  // Crear table 3x3 con valores null
const [table, setTable] = useState(Array(3).fill().map(() => Array(3).fill(null)));
const [turn, setTurn] = useState("X");
const [winner, setWinner] = useState(null);
const [isDraw, setIsDraw] = useState(false);


// Cambiar turno

const changeTurn = () => setTurn(turn === "X" ? "O" : "X");

// Verificar ganador

const checkWinner = (board) => {
  const combos = [
    // Filas ganadoras
    [[0,0], [0,1],[0,2]],
    [[1,0], [1,1],[1,2]],
    [[2,0], [2,1],[2,2]],
    // columnas
    [[0,0],[1,0],[2,0]],
    [[0,1],[1,1],[2,1]],
    [[0,2],[1,2],[2,2]],
    //Diagonales
    [[0,0],[1,1],[2,2]],
    [[0,2],[1,1],[2,0]],
  ];

  for(const combo of combos) {
    const [a, b, c] = combo;
    const val = board[a[0]][a[1]];
    if (val && val === board [b[0]][b[1]] && val === board[c[0]][c[1]]) {
      setWinner(val); // devuelve "X" o "O"
      setIsDraw(false) // reinicio empate
      return true;
    }
  }
  // Si nadie ganó revisar si tablero esta lleno
const isFull = board.every(row => row.every(cell => cell !== null));

  if (isFull) {
    setIsDraw(true);
  }
  return false;
};



// Cuando el jugador hace click
  const handleClick = (i, j) => {
    if (winner || isDraw) return; // no permitir seguir jugando si ya terminó
    if (!table[i][j]) {
      const newTable = table.map(row => [...row]); // copia 
      newTable[i][j] = turn;
      setTable(newTable);
      if (!checkWinner(newTable)) changeTurn();
    }
  };

  // Reiniciar juego
  const reset = () => {
    setTable(Array(3).fill().map(() => Array(3).fill(null)));
    setTurn("X");
    setWinner(null);
    setIsDraw(false);
  };

  return (
    <div className="text-center d-flex flex-column w-50 mx-auto my-5">
      <h1 className="my-3">TIC TAC TOE</h1>

      {/* Estado del juego */}
      {!winner && !isDraw && <h3>It's {turn}'s turn</h3>}
      {winner && <h2>🎉 Congrats player {winner}, you won!!! 🎉</h2>}
      {isDraw && !winner && <h2>🤝 It's a draw! 🤝</h2>}

      {/* Tablero */}
      <table>
        <tbody>
          {table.map((rowArr, i) => (
            <tr key={i}>
              {rowArr.map((cellValue, j) => (
                <td
                  key={j}
                  onClick={() => handleClick(i, j)}
                  className="game-cell"
                >
                  {cellValue || ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button className="btn btn-primary mt-3" onClick={reset}>
        Play Again
      </button>
    </div>
  );
};



export default GameBoard;
