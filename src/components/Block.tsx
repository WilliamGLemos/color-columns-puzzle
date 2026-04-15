import type { BlockColor } from "../types";

type Props = {
  color: BlockColor;
};

function Block({ color }: Props) {
  return <div className="block" style={{ background: color }} />;
}

export default Block;