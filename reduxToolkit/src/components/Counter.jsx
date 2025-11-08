import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { decrement, increment } from '../app/features/counter/counterSlice'

const Counter = () => {
  //Read data from the store
 const count = useSelector((state)=> state.counter.value)

  //changing data by sending actions to store
  const dispatch = useDispatch()
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=> dispatch(increment())}>+</button>
      <button onClick={()=> dispatch(decrement())}>-</button>
    </div>
  )
}

export default Counter