import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTask } from "../context/TaskContext";

const Dashboard = () => {
  const { tasks, getTasks } = useTask();

  useEffect(() => {
    getTasks();
  }, []);


  const getStatusBadge = (status = "Todo") => {
    const colors = {
      Todo: "bg-yellow-100 text-yellow-700",
      "In Progress": "bg-blue-100 text-blue-700",
      Completed: "bg-green-100 text-green-700",
    };
    return (
      <span
        className={`text-xs font-medium px-3 py-1 rounded-full ${colors[status] || colors.Todo}`}
      >
        {status}
      </span>
    );
  };

  return (
   <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
  
  <div className="max-w-7xl mx-auto">
  
    <div className="flex flex-col sm:flex-row justify-between items-center mb-10 px-4">
      <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-0">
        My Dashboard
      </h1>
      <Link
        to="/addtask"
        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2.5 rounded-xl shadow-lg hover:from-blue-600 hover:to-indigo-700 transform hover:scale-105 transition duration-200"
      >
        Add Task
      </Link>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
      {tasks && tasks.length > 0 ? (
        tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 border border-gray-100"
          >
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-xl font-semibold text-gray-800 truncate">
                {task.title}
              </h2>
              {getStatusBadge(task.status)}
            </div>
            {task.description && (
              <p className="text-sm text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                {task.description}
              </p>
            )}
            <div className="flex justify-end">
              <Link
                to={`/taskdetail/${task._id}`}
                className="bg-indigo-500 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-600 hover:shadow-md transform hover:scale-105 transition duration-200"
              >
                View Details
              </Link>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full text-center py-14 bg-white rounded-2xl shadow-md border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-700 mb-3">
            No tasks yet 🚀
          </h2>
          <p className="text-gray-500 mb-6">
            Stay productive by creating your first task now.
          </p>
          <Link
            to="/addtask"
            className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2.5 rounded-xl shadow-lg hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition duration-200"
          >
            + Create Task
          </Link>
        </div>
      )}
    </div>
  </div>
</div>

  );
};

export default Dashboard;
