import {Add} from '../Components/Assets/index'
import {Sub} from '../Components/Assets/index'
import React, { useState,useEffect,useRef} from 'react'
function Bubbles() {
  const [count,setCount] = useState(0)
  const inputRef = useRef<HTMLInputElement| null>(null)
  useEffect(()=> {
    inputRef.current?.focus()
  })
  // const countRef = useRef(0)
  // function HandleAddition(){
  //   setCount(prev => prev + 1)
  //   countRef.current++
  //   console.log("state:",count)
  //   console.log("Ref:",countRef)
  // }
  const [array,setArray] = useState<string[]>(() =>{
  const saved  = localStorage.getItem('myList')
    if(saved){
      return JSON.parse(saved)
    }
  })
  const [text,setText] = useState('')
  function HandleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if(!text.trim()) return;
    setArray((prevArr) => [...prevArr,text.trim()])
    setText('')
  }
  function HandleSub(e?:React.FormEvent | React.MouseEvent){
    e?.preventDefault()
    if(!text.trim()) return;
    setArray((prev) => prev.filter(item => item !== text.trim()))
    setText('')
  }
  useEffect(() => {
  localStorage.setItem("myList", JSON.stringify(array))
}, [array])
  return (
    <div className="bg-[#191d24] h-screen relative">
        <div className="bg-[#ffffff] absolute w-[12.5%] h-[25%] left-[42%] top-[33%] rounded-full flex items-center justify-center">
            <h1 className='font-mono font-semibold text-6xl text-gray-950' >{count}</h1>
        </div>
        <div className="bg-[#ea0d0d] absolute object w-[6.25%] h-[12.5%] left-[37%] top-[33%] rounded-full flex items-center justify-center ">
            <img src={Sub} alt="" onClick={() => setCount(count => count - 1)} />
        </div>
        <div className="bg-[#0b95e0] absolute object w-[6.25%] h-[12.5%] right-[40.7%] top-[33%] rounded-full flex items-center justify-center">
            <img src={Add} alt="" />
        </div>
        <form onSubmit={HandleAdd}>
          <div className='bg-yellow-950 w-[75%] h-[12%] absolute text-white left-35 top-12 flex items-center'>
            <button type="submit" className='absolute right-0'><img src={Add} alt="Add" /></button> 
            <input ref={inputRef} type="text" placeholder='waguan' className='absolute left-112 flex items-center justify-center border-0 outline-none w-fit' value={text} onChange={e => setText(e.target.value)}/> 
            <img src={Sub} alt="" onClick={HandleSub} />

          </div>
        <ul className='text-white text-xl absolute bottom-32 left-148 list-disc'>{array.map((arr,index) => (<li key={index}>{arr}</li>))}</ul>
        </form>
        
    </div>
  )
}

export default Bubbles