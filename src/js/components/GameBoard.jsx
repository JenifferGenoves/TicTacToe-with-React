import React, { useState } from "react";


function checkWinner(board) {
  const combos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (const [a,b,c] of combos) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]; // "X" o "O"
    }
  }
  return null;
}

const GameBoard = ({ playersData, onReset }) => {
  // playersData viene de App: { player1, player2, weapon }
  const { player1, player2, weapon } = playersData;

  // Determinación de qué símbolo usa cada jugador
  const symbolOfPlayer1 = weapon === "X" ? "X" : "O";
  const symbolOfPlayer2 = symbolOfPlayer1 === "X" ? "O" : "X";

  // Estados del juego
  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState("X"); // X inicia por convención
  const [winner, setWinner] = useState(null); // null | "X" | "O" | "draw"

  function handleClick(index) {
    if (winner) return; // si ya hay ganador, no hacer nada
    if (board[index]) return; // casilla ocupada

    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    const found = checkWinner(newBoard);
    if (found) {
      setWinner(found);
      return;
    }

    // chequeo de empate
    if (newBoard.every(cell => cell !== null)) {
      setWinner("draw");
      return;
    }

    // cambiar turno
    setTurn(prev => (prev === "X" ? "O" : "X"));
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setWinner(null);
    // Si querés volver a la portada en vez de resetear, podés llamar onReset()
  }

  return (
    <div className="game-screen">
      <h1>TicTacToe in React</h1>
      <div className="info">
        <div className="players">
          <span className="player">{player1} ({symbolOfPlayer1})</span>
          <span className="vs">vs</span>
          <span className="player">{player2} ({symbolOfPlayer2})</span>
        </div>

        <div className="status">
          {winner === null ? (
            <p>Turn: <strong>{turn}</strong></p>
          ) : winner === "draw" ? (
            <p>Draw 🤝</p>
          ) : (
            <p>Win: <strong>{winner === symbolOfPlayer1 ? player1 : player2} ({winner}) 🎉</strong></p>
          )}
        </div>
      </div>

      <div className="board">
        {board.map((cell, idx) => (
          <button
            key={idx}
            className={`cell ${cell ? "filled" : ""} ${cell === "X" ? "x-symbol" : cell === "O" ? "o-symbol" : ""}`}
            onClick={() => handleClick(idx)}
            aria-label={`Cell ${idx}`}
          >
            {cell}
          </button>
        ))}
      </div>

      <div className="controls">
        <button onClick={resetGame} className="btn-reset">Restart</button>
        <button onClick={onReset} className="btn-back">Back to homepage</button>
      </div>
    </div>
  );
}

export default GameBoard;