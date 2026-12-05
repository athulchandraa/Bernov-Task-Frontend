import React from 'react'

function AdminDashboard() {
  return (
     <div className="min-h-screen bg-slate-100 p-5 md:p-10">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your employees and tasks
          </p>
        </div>

        <div className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-xl font-semibold">
          Admin
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="text-indigo-600 text-2xl mb-3">♙</div>
          <h3 className="text-slate-500 font-medium">Total Users</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="text-green-600 text-2xl mb-3">▦</div>
          <h3 className="text-slate-500 font-medium">Total Tasks</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="text-blue-600 text-2xl mb-3">✓</div>
          <h3 className="text-slate-500 font-medium">Completed Tasks</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="text-amber-600 text-2xl mb-3">◷</div>
          <h3 className="text-slate-500 font-medium">Pending Tasks</h3>
        </div>

      </div>

      {/* Actions */}
      <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">

        <h2 className="text-xl font-bold text-slate-800 mb-2">
          Task Management
        </h2>

        <p className="text-slate-500 mb-7">
          Create new tasks and manage existing tasks.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">

          <button
            onClick={() => window.location.href = "/add-task"}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            + Create Task
          </button>

          <button
            onClick={() => window.location.href = "/view-tasks"}
            className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition"
          >
            View Tasks
          </button>

        </div>

      </div>

    </div>
  )
}

export default AdminDashboard