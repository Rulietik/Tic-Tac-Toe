import { useState } from "react";
import "./Grid.css";

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Grid({ X, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (X) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (X ? "X" : "O");
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="box">
        {squares.map((square, index) => (
          <Square value={square} onSquareClick={() => handleClick(index)} />
        ))}
        {/*     <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} /> */}
      </div>
    </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [curMove, setCurMove] = useState(0);
  const X = curMove % 2 === 0;
  const curSquares = history[curMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, curMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move: " + move;
      description = `Go to move: ${move}`;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        {move === history.length - 1 ? (
          <a>You are at the move {move}</a>
        ) : (
          <button onClick={() => jumpTo(move)}>{description}</button>
        )}
      </li>
    );
  });

  return (
    <>
      <div className="game">
        <Grid X={X} squares={curSquares} onPlay={handlePlay} />
      </div>
      <div className="info">
        <ol>{moves}</ol>
      </div>
    </>
  );
}
