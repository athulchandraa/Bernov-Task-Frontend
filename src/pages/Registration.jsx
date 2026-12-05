import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { registerUserAPI } from '../Axios/apiService';


function Registration() {

    const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const navigation=useNavigate()

  console.log(formData);
  

    const handleSubmit = async(e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }else{
      const response=await registerUserAPI({name:formData.name,email:formData.email,password:formData.password})
      if(response.data.success==true){
        navigation('/login')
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
              Work smarter.
              <br />
              Grow together.
            </h2>

            <p className="text-indigo-200 mt-5 leading-7">
              Join your team, manage your tasks and
              achieve your goals with TaskFlow.
            </p>
          </div>

          <p className="text-sm text-indigo-200">
            © 2026 TaskFlow. All rights reserved.
          </p>

        </div>

        {/* Right Section */}
        <div className="p-8 md:p-12">

          <div className="md:hidden text-2xl font-bold text-indigo-700 mb-6">
            TaskFlow.
          </div>

          <h2 className="text-3xl font-bold text-slate-800">
            Create an account
          </h2>

          <p className="text-gray-500 mt-2 mb-7">
            Enter your details to get started.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>

              <input
                type="text"
                required
                placeholder="Enter your full name"
                className="w-full p-3.5 border border-gray-200 rounded-xl outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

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
                  setFormData({ ...formData, email: e.target.value })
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
                minLength={6}
                placeholder="Create a password"
                className="w-full p-3.5 border border-gray-200 rounded-xl outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                required
                minLength={6}
                placeholder="Confirm your password"
                className="w-full p-3.5 border border-gray-200 rounded-xl outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.target.value
                  })
                }
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              Create Account
            </button>

          </form>

          <p className="text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Registration