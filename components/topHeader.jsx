import React from 'react'
import "./singleProduct.css"
export default function topHeader() {
  return (
    <div className='topHeader'>
      <h1>Where is Your Product ?</h1>
      <p onClick={()=>{
        document.body.classList.toggle("darkMode")
      }}>Dark mode</p>
    </div>
  )
}
