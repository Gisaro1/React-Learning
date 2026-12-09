import { Link } from "react-router-dom"
function NotFound() {
  return (
    <div className='bg-black h-screen text-white font-mono text-2xl flex items-center justify-center transition-all duration-1000 hover:bg-red-700 hover:text-black flex-col gap-3'>
        <div>404 Not Found</div>
        <Link to={'/'} className="bg-white p-3 text-lime-700 rounded-lg hover:bg-cyan-700 transition-all duration-700 hover:text-fuchsia-950">HomePage</Link>
    </div>
  )
}

export default NotFound