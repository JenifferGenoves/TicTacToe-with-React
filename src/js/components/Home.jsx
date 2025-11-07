import React, { useState } from "react";
import StartScreen from "./StartScreen";
import GameBoard from "./GameBoard";

const Home = () => {

	const [gameStarted, setGameStarted] = useState(false);
	const [players, setPlayers] = useState(null)

	const handleStart = (data) => {
		setPlayers(data);
		setGameStarted(true);
	};

	// Función para volver a la portada
 const handleGoBack = () => {
    setGameStarted(false);
    setPlayers({});
  };


	return (
		<div className="Home">
            {!gameStarted ? (
				<StartScreen onStart={handleStart} />
			) : (
				<GameBoard playersData={players} onReset={handleGoBack} />
			)}
		</div>
	);
};

export default Home;















{/*  <h2>¡Hola {players.player1} y {players.player2}! Comencemos con {players.symbol}</h2>*/}