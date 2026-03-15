import React from 'react'
import axios from 'axios'
import "./App.css"
import { useEffect } from 'react';
const App = () => {
  let url="http://localhost:3000/app/notes";
  async function dataFetch(){
    let data=await axios.get(url);
    console.log(data)
  }

  useEffect(()=>{
    dataFetch()
  },[]);

  return (
    <div>
        <h1>Hello</h1>
    </div>
  )
}

export default App
