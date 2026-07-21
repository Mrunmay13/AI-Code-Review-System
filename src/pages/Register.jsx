import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
function Register() {

  

  const navigate = useNavigate();


  const [formData, setFormData] = useState({

    name: "",
    email: "",
    password: ""

  });
const [error, setError] = useState("");
  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-black">


      <motion.div

        initial={{ opacity: 0, y: 50 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ duration: 0.8 }}

        className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-8 shadow-2xl w-full max-w-md"

      >


        <h2 className="text-3xl font-bold mb-8 text-center">

          Create Account

        </h2>


        <form 
  className="space-y-5"
 onSubmit={async(e)=>{

e.preventDefault();


try{

const response = await fetch(
"http://localhost:8080/api/auth/register",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(formData)

});


if(response.ok){

alert("Account created successfully");

navigate("/login");

}

else{

alert("Registration failed");

}

}
catch(error){

alert("Backend not connected");

}

}} 
>


          <input

            type="text"

            placeholder="Full Name"
            value={formData.name}

onChange={(e)=>setFormData({
  ...formData,
  name:e.target.value
})}

            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"

          />


          <input

            type="email"

            placeholder="Email"
            value={formData.email}

onChange={(e)=>setFormData({
 ...formData,
 email:e.target.value
})}

            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"

          />


          <input

            type="password"

            placeholder="Password"
            value={formData.password}

onChange={(e)=>setFormData({
 ...formData,
 password:e.target.value
})}

            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"

          />
{error && (<p className="text-red-500 text-sm">{error}</p>)}

          <button
  type="submit"
  className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 p-3 rounded-lg font-semibold"
>

          

            Create Account

          </button>


          <p className="text-center text-slate-400">


            Already have an account?


            <span

              onClick={() => navigate("/login")}

              className="text-blue-500 ml-1 cursor-pointer hover:text-blue-400"

            >

              Sign In

            </span>


          </p>


        </form>


      </motion.div>


    </div>

  );

}


export default Register;