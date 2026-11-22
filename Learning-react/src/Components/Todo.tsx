import {Add} from '../Components/Assets/index'
import {useState, type FormEvent} from 'react'

function Todo() {
    const [array,setArray] = useState<string[]>(() => {
        const saved = localStorage.getItem("List_Items")
        return saved ? JSON.parse(saved) : []
    })
    const [text,setText] = useState<string>('')
    function HandleAdd(e:React.FormEvent<HTMLFormElement>){
        e.preventDefault()
        if(!text.trim()) return;
        setArray((prev) => [...prev,text.trim()])
        setText('')
    }
  return (
    <div className="bg-slate-900 h-screen text-slate-200 relative">
        <div className="bg-slate-600 w-[50%] absolute left-[23%] top-[22%] py-2 rounded-lg flex items-center">
            <form action="" className='flex justify-around items-center w-full px-2' onSubmit={HandleAdd}>
                <input type="text" placeholder="Typin whatever you want!!1" className="outline-none w-full pl-4" value={text} onChange={e => setText(e.target.value)} />
                <button><img src={Add} alt="" className='h-5' /></button>
                <ul className='w-[50%] mt-4 space-y-2'>{array.map((arr,index) => (<li key={index} className='bg-slate-800 px-4 py-2 rounded-lg'>{arr}</li>))}</ul>
            </form>
        </div>
    </div>
  )
}

export default Todo