import type { BoardType } from "../types";
import Column from "./Column";

type Props = {
  board: BoardType;
  onColumnClick: (index: number) => void;
  selectedColumn: number | null;
};

function Board({ board, onColumnClick, selectedColumn }: Props) {
  return (
    <section className="board">
      {board.map((column, index) => (
        <Column
          key={index}
          column={column}
          onClick={() => onColumnClick(index)}
          isSelected={selectedColumn === index}
        />
      ))}
    </section>
  );
}

export default Board;