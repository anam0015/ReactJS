import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Classcomp1 } from './Classcomp/Classcomp1'
import { Classcomp2 }  from './Classcomp/Classcomp2'
import Classcomp3 from './Classcomp/Classcomp3'
import Classcomp4 from './Classcomp/Classcomp4'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Class Comp Session</h1>
      {/* <Classcomp1 />
      <Classcomp2/>
      <Classcomp3/> */}
      <Classcomp4/>
    </>
  )
}

export default App
