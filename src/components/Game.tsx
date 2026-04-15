import { useState } from "react";
import Board from "./Board";
import type { BlockColor, BoardType } from "../types";

function generateBoard(): BoardType {
  const colors: BlockColor[] = ["red", "blue", "green", "yellow", "purple"];
  const allBlocks = colors.flatMap((color) => [color, color, color]);

  allBlocks.sort(() => Math.random() - 0.5);

  return [
    allBlocks.slice(0, 3),
    allBlocks.slice(3, 6),
    allBlocks.slice(6, 9),
    allBlocks.slice(9, 12),
    allBlocks.slice(12, 15),
    [],
  ];
}

function checkWin(board: BoardType): boolean {
  return board.every((column) => {
    if (column.length === 0) return true;

    if (column.length !== 3) return false;

    return column.every((color) => color === column[0]);
  });
}

function Game() {
  const initialBoard = generateBoard();

  const [board, setBoard] = useState<BoardType>(initialBoard);
  const [selectedColumn, setSelectedColumn] = useState<number | null>(null);
  const [moves, setMoves] = useState<number>(0);
  const [hasWon, setHasWon] = useState<boolean>(false);
  
  function handleColumnClick(index: number) {
    if (hasWon) return;

    if (selectedColumn === null) {
      setSelectedColumn(index);
    } else {
      const newBoard = board.map((column) => [...column]);
      const fromColumn = newBoard[selectedColumn];
      const toColumn = newBoard[index];

      if (selectedColumn === index) {
        setSelectedColumn(null);
        return;
      }

      if (!fromColumn || !toColumn) return;

      const movedBlock = fromColumn[fromColumn.length - 1];

      if (toColumn.length >= 4) {
        setSelectedColumn(null);
        return;
      }

      const topTo = toColumn[toColumn.length - 1];

      if (toColumn.length > 0 && topTo !== movedBlock) {
        setSelectedColumn(null);
        return;
      }

      if (!movedBlock) return;

      fromColumn.pop();
      toColumn.push(movedBlock);

      setBoard(newBoard);
      setMoves((prev) => prev + 1);

      if (checkWin(newBoard)) {
        setHasWon(true);
      }

      setSelectedColumn(null);
    }
  }

  return (
    <main className="game-page">
      <section className="game-container">
        <h1>Color Columns Puzzle</h1>
        <div className="moves-box">
          Movimentos: <span>{moves}</span>
        </div>
        <button
          className="reset-button"
          onClick={() => {
            setBoard(generateBoard());
            setSelectedColumn(null);
            setHasWon(false);
            setMoves(0);
          }}
        >
          Resetar
        </button>
        {hasWon && <h2 className="win-message">Parabéns! Você venceu!</h2>}
        <Board
          board={board}
          onColumnClick={handleColumnClick}
          selectedColumn={selectedColumn}
        />
      </section>
    </main>
  );
}

export default Game;