import React, { useState } from 'react';

const Tiktaktoe = ({ setResult }) => {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);

  const toggle = (index) => {
    if (lock || board[index] !== "") return;

    const newBoard = [...board];
    newBoard[index] = count % 2 === 0 ? "X" : "O"
    setBoard(newBoard);
    setCount(count + 1)
    checkWinner(newBoard);
  }
  const checkWinner = (board) => {
    const combos = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let [a, b, c] of combos) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setLock(true);
        setResult(`${board[a]} wins`)
        return
      }
    }
    if (!board.includes("")) {
      setLock(true)
      setResult("Match draw")
    }
  }


  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setCount(0)
    setLock(false);
    setResult("");
  }

  return (
    <div className='w-[90vw] md:w-[50vw] h-[70vh] md:h-[65vh] rounded-lg bg-amber-300 flex flex-col items-center justify-center'>
      <div className='grid grid-cols-3 gap-1'>
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => toggle(index)}
            className='w-[25vw] md:w-[8vw] h-[25vw] md:h-[8vw] rounded-lg bg-zinc-900 text-white text-[15vw] md:text-[5vw]'
          >
            {value}
          </button>
        ))}
      </div>
      <button
        onClick={resetGame}
        className='w-[25vw] md:w-[10vw] p-1 mt-10 md:mt-5 bg-blue-800 text-[5vw] md:text-[2vw] text-zinc-200 font-bold rounded-full'
      >
        Reset
      </button>
    </div>
  );
};

export default Tiktaktoe;
