import { useState } from "react"

function HomePage() {
  const [username,setUsername] = useState("gisaro")
  return (
    <div className="flex items-center justify-center font-mono text-white text-4xl bg-amber-300 h-screen gap-8">
        <input type="text" value={username} className="bg-white text-black rounded-lg p-3 outline-none" onChange={e => setUsername(e.target.value)} />
        <button  className="bg-red-500 p-3 rounded-md disabled:opacity-50 disabled:cursor-not-allowed" disabled = {username.length === 0}>Add</button>
    </div>
  )
}

export default HomePage