import { Link,Outlet } from "react-router-dom"
function Profilespages() {
  const profiles:number[] = [1,2,3,4,5]
  return (
    <div className='bg-black h-screen text-white font-mono text-2xl flex items-center justify-center transition-all duration-1000 hover:bg-red-700 hover:text-black flex-col gap-4'>
        {profiles.map(profile => (
            <Link className="bg-amber-600 p-3 rounded-md hover:bg-amber-400 transition-all duration-700 hover:text-cyan-400" key={profile} to= {`/profiles/${profile}`}>
                Profile {profile}
            </Link>
        ))}
        <Outlet></Outlet>
    </div>
  )
}

export default Profilespages