import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
function Login() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      
      {/* Left Side */}
      <motion.div
  initial={{ opacity: 0, x: -50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="hidden md:flex w-1/2 bg-slate-900 items-center justify-center"
  
>
        <div>

  <div className="flex items-center gap-3 mb-6">

    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-2xl shadow-lg">
      🛡️
    </div>

    <h1 className="text-5xl font-bold">
      CodeGuardian AI
    </h1>

  </div>

          <p className="text-slate-400 text-xl leading-relaxed">
  Write Better Code.
  <br />
  Ship Faster.
  <br />
  Learn Smarter.
</p>

<div className="mt-10 space-y-4 text-slate-300">

  <div>
    ✨ AI-powered code reviews
  </div>

  <div>
    🔒 Security vulnerability detection
  </div>

  <div>
    🚀 Multi-language support
  </div>

</div>
        </div>
      </motion.div>

      {/* Right Side */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-slate-950">

        <div className="w-full max-w-md">

  <motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-8 shadow-2xl"
>

    <h2 className="text-3xl font-bold mb-8">
      Sign In
    </h2>

    <form

className="space-y-5"

onSubmit={async(e)=>{

e.preventDefault();
console.log("Login clicked");

try{

const response = await fetch(
"http://localhost:8080/api/auth/login",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(formData)

});


if (response.ok) {

  const user = await response.json();

  console.log(user);

  // Save logged-in user
  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );

  alert("Login successful");

  navigate("/dashboard");

}
else{

alert("Invalid email or password");

}

}

catch(error){
console.log(error);

}

}}

>

      <div>
        <label className="block mb-2 text-slate-300">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter email"
          value={formData.email}

onChange={(e)=>setFormData({

...formData,

email:e.target.value

})}
          className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
  <label className="block mb-2 text-slate-300">
    Password
  </label>

  <div className="relative">

    <input
      type={showPassword ? "text" : "password"}
      placeholder="Enter password"
      value={formData.password}

onChange={(e)=>setFormData({

...formData,

password:e.target.value

})}
      className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button
  type="button"
  onClick={() => setShowPassword(!showPassword)}
  className="absolute right-3 top-3 text-slate-400 hover:text-white"
>
  {showPassword ? "Hide" : "Show"}
</button>

  </div>
</div>
<div className="flex justify-end text-sm">
  <span className="text-blue-500 cursor-pointer hover:text-blue-400">
    Forgot Password?
  </span>
</div>

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 p-3 rounded-lg font-semibold"
      >
        Sign In
      </button>

      <p className="text-center text-slate-400">
  Don't have an account?

  <span
    onClick={() => navigate("/register")}
    className="text-blue-500 ml-1 cursor-pointer hover:text-blue-400"
  >
    Sign Up
  </span>
</p>
    </form>

  </motion.div>

</div>

      </div>

    </div>
  );
}

export default Login;
