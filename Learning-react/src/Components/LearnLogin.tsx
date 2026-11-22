function LearnLogin() {
    function signUp(formData:FormData){
        const email = formData.get("password")
        console.log(email)
    }
  return (
    <div className="bg-indigo-950 h-screen relative text-indigo-900">
        <form action={signUp} className="bg-white absolute h-[50%] w-[30%] left-112 top-40 rounded-lg">
            <div className="px-14 pt-20 flex gap-2">
                <label htmlFor="email" className="text-md font-semibold bg-cyan-400 px-2 py-1 rounded-md">Email:</label>
                <input type="email" name="email" placeholder="gisaroblanks@gmail.com" className="bg-cyan-200 rounded-md outline-none pl-4" />
            </div>
            <div className="px-14 pt-5 flex gap-2">
                <label htmlFor="password" className="text-md font-semibold bg-cyan-400 px-2 py-1 rounded-md">Password:</label>
                <input type="password" name="password" className="bg-cyan-200 rounded-md outline-none pl-4" />
            </div>
            <button className="bg-cyan-400 px-2 py-1 rounded-md mt-8 flex mx-40"> Login</button>
        </form>
    </div>
  )
}

export default LearnLogin