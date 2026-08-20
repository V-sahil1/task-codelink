function Login(){
    return(
        <div className="flex justify-center items-center min-h-screen">
            <div className="w-96 p-6 shadow-lg rounded-lg">
                <h1 className="text-2xl font-bold text-black mb-5 m-7">Login</h1>
                
                <input type="email"
                placeholder="Enter Your Email"
                className="w-full border-2 p-2 m-3 " />
                  <input type="password"
                placeholder="Enter Your password"
                className="w-full border-2 p-2 m-3 " />
                <button className=" w-full bg-gray-300 p-2 m-3 font-bold shadow-xl">Login</button>

            </div>

        </div>
    )
}

export default Login;