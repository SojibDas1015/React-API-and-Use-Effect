import { Suspense, useEffect, useState } from 'react'
import './App.css'
import ShowData from './ShowData';
const dataLoad = async() =>{
  const load = await fetch('https://jsonplaceholder.typicode.com/users');
  return load.json();
}
function App() {
  const data = dataLoad()
  return (
    <>
      <Suspense fallback={<h3>Loading....</h3>}>
        <ShowData data={data}></ShowData>
      </Suspense>
    </>
  )
}

export default App
