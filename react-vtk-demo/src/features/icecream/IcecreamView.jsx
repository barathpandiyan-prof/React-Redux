import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {ordered,restocked} from './icecreamSlice'

export const IcecreamView = () => {

  const numbofIcecreams = useSelector((state) => state.icecream.numberOfIcecreams)
  const dispatch = useDispatch()
  const [count, setCount] = React.useState(1)

  return (
    <div>
        <h2> Number of ice creams - {numbofIcecreams}</h2>
        <button onClick={()=>dispatch(ordered())}> Order ice cream </button>
        <input type="number" value={count} onChange={(e) => setCount(parseInt(e.target.value))} />

        <button onClick={()=>dispatch(restocked(count))}> Restock ice creams </button>
    </div>
  )
}
