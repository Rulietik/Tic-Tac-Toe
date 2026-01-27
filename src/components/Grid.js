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
  const [isAscending, setIsAscending] = useState(true);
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

  function onToggleButtonClick() {
    setIsAscending(!isAscending);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (isAscending){
    if (move > 0) {
      description = "Go to move: " + move;
      description = `Go to move: ${move}`;
    } else {
      description = "Go to game start";
    }
    return (
      <ul key={move}>
        {move === history.length - 1 ? (
          <a>You are at the move {move}</a>
        ) : (
          <button onClick={() => jumpTo(move)}>{description}</button>
        )}
      </ul>
    );
  }
  else {
    const re_move = history.length-move-1;

    if (re_move > 0) {
      
      description = `Go to move: ${re_move}`;
    } else {
      description = "Go to game start";
    }
    return (
      <ul key={move}>
        {move === 0? (
          <a>You are at the move {re_move}</a>
        ) : (
          <button onClick={() => jumpTo(re_move)}>{description}</button>
        )}
      </ul>
    );
  }

});

  return (
    <>
      <div className="game">
        <Grid X={X} squares={curSquares} onPlay={handlePlay} />
      </div>
      <div className="info">
        <ol>{moves}</ol>
        <button className="toggleButton" onClick={onToggleButtonClick}>
          Toggle
        </button>
      </div>
    </>
  );
 }
