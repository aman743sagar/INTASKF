import { createContext, useContext, useState } from "react";
import axios from "axios";



const client =axios.create({
    baseURL:'http://localhost:8000'
})
const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);


  const createTask = async (title, description) => {
    try {
      const res = await client.post(
        "/task/create",
        { title, description },
        { withCredentials: true }
      );
      setTasks((prev) => [res.data.task, ...prev]);
      return res.data.task;
    } catch (error) {
      console.error("Create task error:", error);
      throw error;
    }
  };


  const getTasks = async () => {
    try {
      const res = await client.get("/task/getTask", {
        withCredentials: true,
      });
      setTasks(res.data);
      return res.data;
    } catch (error) {
      console.error("Get tasks error:", error);
    }
  };

 
  const getTaskById = async (id) => {
    try {
      const res = await client.get(`/task/getTaskBy/${id}`, {
        withCredentials: true,
      });
      return res.data;
    } catch (error) {
      console.error("Get task by ID error:", error);
    }
  };

 
  const updateTask = async (id, title, description) => {
  try {
    const res = await client.put(
      `/task/updateTask/${id}`,
      {
        title: title,
        description: description
      },
      { withCredentials: true }
    );

    setTasks((prev) =>
      prev.map((t) => (t._id === id ? res.data.task : t))
    );

    return res.data.task;
  } catch (error) {
    console.error("Update task error:", error);
  }
};


  const deleteTask = async (id) => {
    try {
      await client.delete(`/task/delete/${id}`, {
        withCredentials: true,
      });

      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Delete task error:", error);
    }
  };

  return (
    <TaskContext.Provider
      value={{ tasks, createTask, getTasks, getTaskById, updateTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => useContext(TaskContext);
