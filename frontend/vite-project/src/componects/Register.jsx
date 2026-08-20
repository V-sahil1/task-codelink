function Register(){
    return(
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-96 p-6 shadow-lg rounded-lg">
                <h1 className=" font-bold text-xl mb-5">Create Account</h1>
                <input type="text"
                placeholder="Enter Your Name"
                className="border-2 w-full p-2 mb-3" />
                 <input type="text"
                placeholder="Enter Your Email"
                className="border-2 w-full p-2 mb-3" />
                 <input type="text"
                placeholder="Enter Your Password"
                className="border-2 w-full p-2 mb-3" />

                 <input type="text"
                placeholder="Confirm Your password"
                className="border-2 w-full p-2 mb-3" />
                <button className="w-full bg-gray-300 p-2 font-semibold">Register</button>

            </div>
        </div>

    )
}

export default Register;