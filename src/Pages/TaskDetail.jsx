import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTask } from "../context/TaskContext";

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTask, deleteTask } = useTask();

  const [task, setTask] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      const data = await getTaskById(id);
      setTask(data);
      setTitle(data.title);
      setDescription(data.description);
    };
    fetchTask();
  }, [id, getTaskById]);

  const handleUpdate = async () => {
    if (!title) return alert("Title is required");
    const updated = await updateTask(id, String(title), String(description));
    if (updated) {
      setTask(updated);
      setIsEditing(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await deleteTask(id);
      navigate("/dashboard");
    }
  };

  if (!task) return <p className="p-4 text-center text-gray-600">Loading task...</p>;

  return (
    <div className="m-auto inset-0 bg-gradient-to-br from-gray-50 via-white  to-gray-100 flex justify-center overflow-auto p-6">
      <div className="m-auto w-full max-w-xl bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8
                      max-h-[90vh] overflow-y-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
          Task Details
        </h1>

        {isEditing ? (
          <div className="space-y-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              placeholder="Task Title"
            />
            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              placeholder="Task Description"
            />
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={handleUpdate}
                className="bg-green-500 text-white px-5 py-2 rounded-xl shadow hover:bg-green-600 transform hover:scale-[1.02] transition duration-200"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-300 text-gray-800 px-5 py-2 rounded-xl shadow hover:bg-gray-400 transform hover:scale-[1.02] transition duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-800">{task.title}</h2>
            <p className="text-gray-600 whitespace-pre-line leading-relaxed">{task.description}</p>
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-yellow-400 text-white px-5 py-2 rounded-xl shadow hover:bg-yellow-500 transform hover:scale-[1.02] transition duration-200"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-5 py-2 rounded-xl shadow hover:bg-red-600 transform hover:scale-[1.02] transition duration-200"
              >
                Delete
              </button>
              <Link
                to="/dashboard"
                className="bg-indigo-500 text-white px-5 py-2 rounded-xl shadow hover:bg-indigo-600 transform hover:scale-[1.02] transition duration-200 text-center"
              >
                Back
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDetail;