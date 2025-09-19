import React, { useState } from 'react'
import './ToggleSwitch.css'
import { IoIosSwitch } from "react-icons/io";

const ToggleSwitch = () => {
  const [isOn, setIsOn] = useState(false)

  const handleToggleSwitch =() =>{
    setIsOn(!isOn)
  }
  return (
    <>    
    <h1 style={{color:"#fff", textAlign:"center"}}>Toggle Switch <IoIosSwitch /></h1>
    <div className='toggle-switch' onClick={handleToggleSwitch} style={{background:isOn ? "#4caf50" : "#f44336"}}>
      <div className={`switch ${isOn ? "on" : "off"}`}>
        <span className='switch-state'>{isOn ? "On" : "Off"}</span>
      </div>
    </div>
    </>

  )
}

export default ToggleSwitch
