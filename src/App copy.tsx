import { useState } from "react";

function App() {
  const initialBoard = [
    ["red", "blue", "green"],
    ["green", "red", "blue"],
    ["blue", "green", "red"],
    [],
  ];

  const [board, setBoard] = useState(generateBoard);
  const [moves, setMoves] = useState(0);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [errorColumn, setErrorColumn] = useState(null);
  const [hasWon, setHasWon] = useState(false);

  function generateBoard() {
  const colors = ["red", "blue", "green", "purple"];
  const blocksPerColor = 3;

  let allBlocks = [];

  colors.forEach((color) => {
    for (let i = 0; i < blocksPerColor; i++) {
      allBlocks.push(color);
    }
  });

  allBlocks.sort(() => Math.random() - 0.5);

  return [
    allBlocks.slice(0, 3),
    allBlocks.slice(3, 6),
    allBlocks.slice(6, 9),
    allBlocks.slice(9, 12),
    [], // coluna vazia
  ];
}
  
  function handleReset() {
    setMoves(0);
    setBoard(generateBoard());
    setHasWon(false);
  }

  function moveBlock(index) {
    const maxBlocks = 4;

    if (selectedColumn === null) {
      setSelectedColumn(index);
      console.log("Selected column:", index);
    } else {
      if (selectedColumn === index) {
        setSelectedColumn(null);
        return;
      }
      const newBoard = [...board];
      const fromColumn = [...newBoard[selectedColumn]];
      const toColumn = [...newBoard[index]];

      const movedBlock = fromColumn[fromColumn.length - 1];
      const topTo = toColumn[toColumn.length - 1];

      if (!movedBlock) {
        setSelectedColumn(null);
        return;
      }

      if (toColumn.length >= maxBlocks) {
        setErrorColumn(index);
        setSelectedColumn(null);

        setTimeout(() => {
          setErrorColumn(null);
        }, 300);

        return;
      }

      if (toColumn.length > 0 && topTo !== movedBlock) {
        setErrorColumn(index);
        setSelectedColumn(null);

        setTimeout(() => {
          setErrorColumn(null);
        }, 300);

        return;
      }

      if (movedBlock) {
        fromColumn.pop();
        toColumn.push(movedBlock);

        newBoard[selectedColumn] = fromColumn;
        newBoard[index] = toColumn;

        setBoard(newBoard);
        setMoves((prev) => prev + 1);

        if (checkWin(newBoard)) {
           setHasWon(true);
        }
      }

      setSelectedColumn(null);
    }
  }

  function checkWin(board) {
    const maxBlocks = 3;

    return board.every((column) => {
      if (column.length === 0) return true;
      if (column.length !== maxBlocks) return false;

      return column.every((color) => color === column[0]);
    });
  }

  return (
    <main className="game-page">
      <section className="game-container">
        <header className="game-header">
          <div>
            <h1 className="game-title">Color Columns Puzzle</h1>
            <p className="game-subtitle">
              Organize as colunas para alinhar as cores.
            </p>
          </div>

          <div className="game-info">
            <div className="moves-box">
              Movimentos: <span>{moves}</span>
            </div>

            <button className="reset-button" type="button" onClick={handleReset}>
              Resetar
            </button>
          </div>
        </header>
        <section>
            {hasWon && <h2 className="win-message">🎉 Você venceu!</h2>}
        </section>
        <section className="board">
          {board.map((column, index) => (
            <div key={index} 
            className={`column ${selectedColumn === index ? "selected" : ""}
            ${errorColumn === index ? "error" : ""}`}                   
            onClick={() => {
              moveBlock(index);
            }}>
              {column.map((color, i) => (
                <div key={i} 
                  className="block" 
                  style={{ background: color }}/>
              ))}
            </div>
          ))}
        </section>
      </section>
    </main>
  );
}

export default App;