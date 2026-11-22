import { useReducer } from "react"
import {Add} from '../Components/Assets/index'
import {Sub} from '../Components/Assets/index'


interface State{
        count:number
        error:string | null
}
interface Action{
        type:"increment" | "decrement"
}
function User() {
    function reducer(state:State,action:Action){
        const {type} = action

        switch(type){
            case "increment":{
                const newNum = state.count + 1
                const hasError = newNum > 5
                return{...state ,
                    count:hasError ? state.count:newNum,
                    error:hasError ? "Reached Maximum number" :null
                }
            } case "decrement":{
                const newNum = state.count - 1
                const hasError = newNum < 0
                return{...state ,
                    count:hasError ? state.count:newNum,
                    error:hasError ? "Reached minmum number" :null
                }
            }
            default:
                return state
        }
    }
    const [state,dispatch] = useReducer(reducer,{count:0,error:null})
  return (
    <div className="bg-pink-700 font-mono text-indigo-100 h-screen relative">
        <div className="bg-[#ffffff] absolute w-[12.5%] h-[25%] left-[42%] top-[33%] rounded-full flex items-center justify-center">
            {state.error && <div className="text-white bg-red-700 rounded p-3 absolute top-42 font-bold overflow-hidden shadow-lg w-96 flex items-center justify-center"><p>{state.error}</p></div>}
                <h1 className='font-mono font-semibold text-6xl text-gray-950' >{state.count}</h1>
                </div>
                <div className="bg-[#ea0d0d] absolute object w-[6.25%] h-[12.5%] left-[37%] top-[33%] rounded-full flex items-center justify-center shadow-lg">
                    <img src={Sub} alt="" onClick={() => dispatch({type:"decrement"})} />
                </div>
                <div className="bg-[#0b95e0] absolute object w-[6.25%] h-[12.5%] right-[40.7%] top-[33%] rounded-full flex items-center justify-center shadow-lg">
                    <img src={Add} alt="" onClick={() => dispatch({type:"increment"})} />
                </div>
    </div>
  )
}

export default User