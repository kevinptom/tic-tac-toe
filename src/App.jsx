import React, { useState } from 'react';
import './App.css'; // Make sure this matches your CSS filename

// Square Component: Renders individual buttons for the grid
function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}

// Main Game Component
export default function TicTacToe() {
  // State: An array of 9 nulls (representing the 3x3 board)
  const [squares, setSquares] = useState(Array(9).fill(null));
  // State: Tracks whose turn it is
  const [xIsNext, setXIsNext] = useState(true);

  // Determine if there's a winner or a draw
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);

  // Determine the status message
  let status;
  if (winner) {
    status = `🎉 Winner: ${winner} 🎉`;
  } else if (isDraw) {
    status = "It's a Draw!";
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`;
  }

  // Handle a user clicking a square
  function handleClick(i) {
    // Return early if the square is already filled OR if the game is won
    if (squares[i] || winner) {
      return;
    }

    // Create a copy of the squares array to modify
    const nextSquares = [...squares];
    nextSquares[i] = xIsNext ? 'X' : 'O';
    
    // Update state
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  // Reset the game state
  function restartGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="game-container">
      <h1>Tic-Tac-Toe</h1>
      <div className="status">{status}</div>
      
      <div className="board">
        <div className="board-row">
          <Square value={squares[0]} onClick={() => handleClick(0)} />
          <Square value={squares[1]} onClick={() => handleClick(1)} />
          <Square value={squares[2]} onClick={() => handleClick(2)} />
        </div>
        <div className="board-row">
          <Square value={squares[3]} onClick={() => handleClick(3)} />
          <Square value={squares[4]} onClick={() => handleClick(4)} />
          <Square value={squares[5]} onClick={() => handleClick(5)} />
        </div>
        <div className="board-row">
          <Square value={squares[6]} onClick={() => handleClick(6)} />
          <Square value={squares[7]} onClick={() => handleClick(7)} />
          <Square value={squares[8]} onClick={() => handleClick(8)} />
        </div>
      </div>

      <button className="restart-btn" onClick={restartGame}>
        Restart Game
      </button>
    </div>
  );
}

// Helper function to check all winning combinations
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    // If the squares match and aren't null, we have a winner
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}