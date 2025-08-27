import React from 'react'
import Tiktaktoe from './components/Tictaktoe'
import { useState } from 'react';
const App = () => {
  const [result, setResult] = useState("");
  return (
    <div className='w-full h-screen bg-blue-950 flex flex-col items-center justify-center'>
      <h1 className='text-[10vw] md:text-[5vw] font-bold mb-10 text-zinc-200 '>TIC TAC TOE </h1>
       <p className='text-[5vw] md:text-[5vw] font-bold text-zinc-200 min-h-[24px] '>{result || ""}</p>   
      <Tiktaktoe setResult={setResult}/>
    </div>
  )
}

export default App