import React, { useEffect, useState } from 'react'
import { getMyTaskAPI } from '../Axios/apiService'

function User() {

    const[myTask,setMyTask]=useState([])

    const allTask=async()=>{
        const user=JSON.parse(sessionStorage.getItem('user'))
        const email=user.email
        console.log(email);
        
        const response=await getMyTaskAPI(email)
        console.log(response.data);
        
    }

    useEffect(()=>{
        allTask()
    },[])


  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-700">
          TaskFlow.
        </h1>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700">
            <i className="fa-solid fa-user"></i>
          </div>

          <button className="text-sm text-red-600 font-semibold">
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">

        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800">
            My Dashboard
          </h2>
          <p className="text-slate-500 mt-2">
            Manage your tasks and track your progress.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          {[
            { title: "Total Tasks", icon: "fa-list-check", color: "text-indigo-600", bg: "bg-indigo-50" },
            { title: "Pending", icon: "fa-clock", color: "text-yellow-600", bg: "bg-yellow-50" },
            { title: "In Progress", icon: "fa-spinner", color: "text-blue-600", bg: "bg-blue-50" },
            { title: "Completed", icon: "fa-circle-check", color: "text-green-600", bg: "bg-green-50" }
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border shadow-sm">
              <div className="flex justify-between items-center">
                <p className="text-slate-500 text-sm">{item.title}</p>
                <div className={`${item.bg} ${item.color} p-3 rounded-lg`}>
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-slate-800 mt-4">—</h3>
            </div>
          ))}

        </div>

        {/* Tasks Section */}
        <div className="bg-white rounded-xl border shadow-sm">

          <div className="p-6 border-b flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-800">
                My Tasks
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                View and manage your assigned tasks.
              </p>
            </div>

            <select className="border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500">
              <option>All Tasks</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          {/* Empty Tasks Area */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-sm">
                <tr>
                  <th className="px-6 py-4">Task</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Due Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td colSpan="5" className="text-center py-16">
                    <div className="text-slate-300 text-4xl mb-3">
                      <i className="fa-solid fa-clipboard-list"></i>
                    </div>
                    <p className="text-slate-600 font-medium">
                      No tasks available
                    </p>
                    <p className="text-sm text-slate-400 mt-1">
                      Your assigned tasks will appear here.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

      </main>
    </div>
  )
}

export default User