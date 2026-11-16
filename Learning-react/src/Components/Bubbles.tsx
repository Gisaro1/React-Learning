import {Add} from '../Components/Assets/index'
import {Sub} from '../Components/Assets/index'
import { useState } from 'react'
function Bubbles() {
  const [count,setCount] = useState(0)
  return (
    <div className="bg-[#191d24] h-screen relative">
        <div className="bg-[#ffffff] absolute object w-[12.5%] h-[25%] left-[42%] top-[33%] rounded-full flex items-center justify-center">
            <h1 className='font-mono font-semibold text-6xl text-gray-950'>{count}</h1>
        </div>
        <div className="bg-[#ea0d0d] absolute object w-[6.25%] h-[12.5%] left-[37%] top-[33%] rounded-full flex items-center justify-center ">
            <img src={Sub} alt="" onClick={() => setCount(count - 1)} />
        </div>
        <div className="bg-[#0b95e0] absolute object w-[6.25%] h-[12.5%] right-[40.7%] top-[33%] rounded-full flex items-center justify-center">
            <img src={Add} alt=""onClick={() => setCount(count + 1)} />
        </div>
    </div>
  )
}

export default Bubbles