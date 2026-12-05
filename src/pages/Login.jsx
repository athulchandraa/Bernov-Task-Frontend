import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { LoginUserAPI } from '../Axios/apiService';


function Login() {
    const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigation=useNavigate()

  console.log(formData);
  

      const handleSubmit = async(e) => {
      e.preventDefault();
  
        const{email,password}=formData
      if(!email || !password){
        alert("Fill the form")
      }else{
        const response=await LoginUserAPI(formData)
        if(response.status==200){
          sessionStorage.setItem('user',JSON.stringify(response.data.data))
          if(response.data.data.role=="admin"){
            navigation('/admin')
          }else{
            navigation('/user-dashboard')
          }
        }else{
          alert("Login Failed")
        }
      }
    };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}

        <div className="hidden md:flex flex-col justify-between bg-indigo-700 text-white p-12">

          <h1 className="text-3xl font-bold">
            TaskFlow<span className="text-indigo-300">.</span>
          </h1>

          <div>
            <h2 className="text-4xl font-bold leading-tight">
              Manage your work.
              <br />
              Achieve more.
            </h2>

            <p className="text-indigo-200 mt-5 leading-7">
              Organize tasks, collaborate with your team
              and track progress all in one place.
            </p>
          </div>

          <p className="text-sm text-indigo-200">
            © 2026 TaskFlow. All rights reserved.
          </p>

        </div>

        {/* Right Section */}

        <div className="p-8 md:p-12">

          <div className="md:hidden text-2xl font-bold text-indigo-700 mb-8">
            TaskFlow.
          </div>

          <h2 className="text-3xl font-bold text-slate-800">
            Welcome back!
          </h2>

          <p className="text-gray-500 mt-2 mb-8">
            Please enter your details to sign in.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>

              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full p-3.5 border border-gray-200 rounded-xl outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value
                  })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>

              <input
                type="password"
                required
                placeholder="Enter your password"
                className="w-full p-3.5 border border-gray-200 rounded-xl outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                value={formData.password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password: e.target.value
                  })
                }
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              Sign In
            </button>

          </form>

          <p className="text-center text-gray-500 mt-8">
            New employee?{" "}
            <Link
              to="/register"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Create account
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login