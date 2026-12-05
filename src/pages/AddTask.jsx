import React, { useEffect } from 'react'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addTaskAPI, allUsersAPI } from '../Axios/apiService';

function AddTask() {

    const navigate = useNavigate();
        const [task, setTask] = useState({
            title: "",
            description: "",
            priority: "",
            assignedTo: ""
        });

        console.log(task);
        
        
        const [employeeMail,setEmployeMail]=useState([])        

        useEffect(()=>{
          allUsers()
        },[])

        // All Users
        const allUsers=async()=>{
          const response=await allUsersAPI()
          const allEmployees=response.data.data
          const mails=allEmployees.map((employee)=>employee.email)
          setEmployeMail(mails)
          
        }

        const handleSubmit = async(e) => {
            e.preventDefault();
            const{title,description,priority,assignedTo}=task

            if(!title || !description || !priority || !assignedTo){
              alert("Fill the form")
            }else{
              const response=await addTaskAPI(task)
              console.log(response);
              
              if(response.status==201){
                alert("Task Created success")
              }else{
                alert("Something went wrong")
              }
              
              
            }
        };


  return (
    <div className="min-h-screen bg-slate-100 p-5 md:p-10">

      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">

          <button
            onClick={() => navigate("/admin")}
            className="bg-white px-4 py-2 rounded-lg shadow-sm text-slate-700 hover:bg-slate-200"
          >
            ← Back
          </button>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Create Task
            </h1>
            <p className="text-slate-500 text-sm">
              Add a new task and assign it to an employee.
            </p>
          </div>

        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                Task Title
              </label>

              <input
                type="text"
                required
                value={task.title}
                onChange={(e) =>
                  setTask({ ...task, title: e.target.value })
                }
                placeholder="Enter task title"
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-600"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                Description
              </label>

              <textarea
                rows="4"
                required
                value={task.description}
                onChange={(e) =>
                  setTask({ ...task, description: e.target.value })
                }
                placeholder="Enter task description"
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-600 resize-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                Priority
              </label>

              <select
                required
                value={task.priority}
                onChange={(e) =>
                  setTask({ ...task, priority: e.target.value })
                }
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-600"
              >
                <option value="">Select Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-2">
                Assign Employee
              </label>

              <select
                required
                value={task.assignedTo}
                onChange={(e) =>
                  setTask({ ...task, assignedTo: e.target.value })
                }
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-600"
              >
                {
                  employeeMail.map(item=>(
                    <option value={item}>{item}</option>
                  ))
                }
              </select>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-3">

              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
              >
                Create Task
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin")}
                className="border border-slate-300 text-slate-600 px-6 py-3 rounded-xl font-semibold hover:bg-slate-100 transition"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </div>
    </div>
  )
}

export default AddTask