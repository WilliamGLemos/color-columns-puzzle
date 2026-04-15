import type { ColumnType } from "../types";
import Block from "./Block";

type Props = {
  column: ColumnType;
  onClick: () => void;
  isSelected: boolean;
};

function Column({ column, onClick, isSelected }: Props) {
  return (
  <div className={`column ${isSelected ? "selected" : ""}`} onClick={onClick}>
        {column.map((color, index) => (
        <Block key={index} color={color} />
        ))}
    </div>
    );
}

export default Column;