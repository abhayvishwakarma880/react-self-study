import { useEffect, useState } from 'react'
// import './App.css'
import Objectss from './Objectss'
import ToggleSwitch from './Projects/ToggleSwitch/ToggleSwitch'

function App() {
  // const [number, setNumber] = useState(0)
  // const handleChange = (e) =>{
  //   setNumber(e.target.value)
  // } 
  // console.log(number)
  // useEffect(()=>{
  //   setCount(number)
  // },[number])
  // const [count, setCount] = useState(0)
  // const clickk = () =>{
  //   setCount(count+number)
  // }
  
  return (
    <>
      {/* <input type="number" placeholder='Enter Number' value={number} onChange={handleChange}  />
      <h1>{number}</h1>
      <h1>{count}</h1>
      <button onClick={clickk}>Increase</button> */}
      {/* <Objectss /> */}
      <ToggleSwitch />
    </>
  )
}

export default App
