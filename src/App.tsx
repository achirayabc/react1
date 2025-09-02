import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ButtonAdd } from "./components/ButtonAdd"; 
import HeaderTxt from './components/HeaderTxt';

function App() {
  const [count, setCount] = useState(0)
  const title: string = "CS-MJU"
  const status: boolean = false; //true =เขียว, false = แดง

  return (
    <>
      <div>
        <HeaderTxt title="Header Computer Scince"  txtsize="100" status={true}/>
        <HeaderTxt title="Header Meajo University" txtsize="50" status={false}/>
        <HeaderTxt title="Header Computer Scince"  txtsize="100" status={true}/>
        <HeaderTxt title="Header Meajo University" txtsize="50" status={false}/>

        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <ButtonAdd />
        <ButtonAdd />
        <ButtonAdd />
        <ButtonAdd />
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
