import React, { useState } from "react";
import "../../styles/StartScreen.css"

const StartScreen = ({ onStart }) => {

    //Creación de los 3 estados
    const [player1, setPlayer1] = useState("");
    const [player2, setPlayer2] = useState("");
    const [weapon, setWeapon] = useState("");
    

    // Creación de la función de validación
    const handleStart = () => {
        if (!player1 || !player2 || !weapon) {
            alert("Please complete all fields before starting");
        return;
        }
        onStart({ player1, player2, weapon})
    };


    return (
        <main className="start-screen">
            <h1>TicTacToe in React</h1>
            <p><strong>Intructions:</strong> Write the players' names and pick your weapon</p>
            <div className="container">
                <div className="inputs">
                    <input
                    className="form-control"
                    type="text"
                    placeholder="Player username 1"
                    value={player1}
                    onChange={(e) => setPlayer1(e.target.value)}
                    />
                
                    <input
                    className="form-control"
                    type="text"
                    placeholder="Player username 2"
                    value={player2}
                    onChange={(e) => setPlayer2(e.target.value)}
                    />
                </div>
                <div className="weapons">
                    <button
                    className={`weapons-btn x ${weapon === "X" ? "selected" : ""}`}
                    onClick={() => setWeapon("X")}
                    >X</button>
                    <button
                    className={`weapons-btn o ${weapon === "O" ? "selected" : ""}`}
                    onClick={() => setWeapon("O")}
                    >O</button>
                </div>
            </div>
            <button
            className="start-btn"
            onClick={handleStart}>Start game</button>
        </main>
    ); 
       
};

export default StartScreen;