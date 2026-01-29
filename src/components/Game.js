import { useState } from "react";
import "./Grid.css";
import Grid from "./Grid.js";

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

  const moves = history.map((_, move) => {
    let description;
    if (isAscending) {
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
    } else {
      const re_move = history.length - move - 1;

      if (re_move > 0) {
        description = `Go to move: ${re_move}`;
      } else {
        description = "Go to game start";
      }
      return (
        <ul key={move}>
          {move === 0 ? (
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
