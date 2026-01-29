import { useState } from "react";
import "./Grid.css";
import Square from "./Square.js";

export default function Grid({ X, squares, onPlay }) {
  const [squareClassname, setSquareClassname] = useState(
    Array(9).fill("square"), // [ "square", "square", ... ]
  );
  function handleClick(i) {
    let temp = squareClassname;
    temp[i] = "square highlighted";
    setSquareClassname(temp);
    if (squares[i] || winner) {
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
    status = "Winner: " + squares[winner[0]];
    let temp = squareClassname;
    temp[winner[0]] = "square won";
    temp[winner[1]] = "square won";
    temp[winner[2]] = "square won";
  } else {
    status = "Next player: " + (X ? "X" : "O");
    // console.log(winner);
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="box">
        {squares.map((square, index) => (
          <Square
            key={index}
            className={squareClassname[index]}
            value={square}
            onSquareClick={() => handleClick(index)}
          />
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
    if (
      squares[a] !== null &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      if (squares[a] == "X" || squares[a] == "O") {
        console.log(a, b, c);
        // let temp = squareClassname;
        // temp[a] = "square won";
        // setSquareClassname(temp);
      }
      // return squares[a];
      return [a, b, c];
    }
  }
  return null;
}
