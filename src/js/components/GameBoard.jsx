import React, { useState } from "react";
import "../../styles/index.css"

const GameBoard = () => {

// Tablero con posiciones
  const [table, setTable] = useState([
  [undefined, undefined, undefined],
  [undefined, undefined, undefined],
  [undefined, undefined, undefined]
])

// Turnos de jugadores

const [turn, setTurn] = useState("X");

// Función para cartel de ganador
const [won, setWon] = useState(false);

// Función para cambiar turno, si el turno es X cambiarlo a O

const changeTurn = () => setTurn(turn === "X" ? "O" : "X")

// Función que captura el evento del click

const handleClick = (i, j) => {
  if (typeof table [i][j] == "undefined") {
      let aux = table;
      aux[i][j] = turn;
      setTable(aux);
      checkWinner()
      changeTurn();
  }
  else {
    alert ("This place is taken ... try somewhere else")
  }
}

// Función para calcular el ganador
const checkWinner = () => {
  table.forEach((rowArr, i) => 
    rowArr.forEach((cellValue, j) => {
      
      if (
        typeof table[i][j] != "undefined" && 
        j > 0 && j < 2 &&
        table[i][j] == table[i][j + 1] &&
        table[i][j] == table[i][j - 1]

      ) {
          console.log("ganó")
          setWon(true);
      }
      
      if (
        typeof table[i][j] != "undefined" &&
        i > 0 && i < 2 &&
        table[i][j]  == table[i + 1][j] &&
        table[i][j]  == table[i - 1][j] 
      ) {
        console.log("ganó")
        setWon(true);
      }
        if  (
          typeof table[1][1] != "undefined" &&
          table[0][0] == table[1][1] &&
          table[0][0] == table[2][2]
        ) {
          console.log("gano")
          setWon(true);
        }
        if (
          typeof table[1][1] != "undefined" &&
          table[0][2] == table[1][1] &&
          table[0][2] == table[2][0]
        ) {
          console.log("ganó")
          setWon(true);
        }

    })
  )
}

const reset = () => {
  setTable([
    [undefined, undefined, undefined],
    [undefined, undefined, undefined],
    [undefined, undefined, undefined]
  ]);
  setWon(false);
}

  return (
    <div className="text-center d-flex flex-column w-50 mx-auto my-5">

      <h1>
        TIC TAC TOE
        <br/>
        It's {turn} turn </h1>
      
      <h2 className= {won ? "show" : "hide" }>Congrats player {turn}, you won!!!</h2>
      
      
      <table>
        <tbody>
          {/* Mapear la matriz principal para crear Filas (<tr>) */}
          {table.map((rowArr, i) => (
            <tr key={i}> 
              {/* Mapear cada fila para crear Celdas col (<td>) */}
              {rowArr.map((cellValue, j) => (
                <td 
                  key={j} 
                  // Pasar la función con las coordenadas de la celda (i, j)
                  onClick={() => handleClick(i, j)} 
                  // Clase para el estilo visual de la celda
                  className="game-cell" 
                >
                  {cellValue} {/* 4. Muestra el contenido (X, O, o vacío) */}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn btn-primary" onClick={reset}>Play Again</button>
    </div>

  )
}



export default GameBoard;
