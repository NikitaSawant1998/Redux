import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount} from './counter/counterSlice'
import type { RootState } from './redux/store'
import './App.css'
import Navbar from './components/Navbar'

function App() {
 const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()
   return (
    
      <div>
        <Navbar />

        <button onClick={() => dispatch(increment())}>+</button><br></br>
        currently count is {count}
        <br></br><button onClick={() => dispatch(decrement())}>-</button><br></br>
      
        </div>

    
  )
}

export default App
