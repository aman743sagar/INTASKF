import {  createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";




const client =axios.create({
    baseURL:'http://localhost:8000'
})


const AuthContext=createContext();


export const AuthProvider=({ children })=>{
    const navigate= useNavigate();
    const [user,setUser]=useState(null)
    axios.defaults.withCredentials = true;


    const register=async ({name,email,password,username})=>{
        try {
            const res=await client.post("/User/register",{
                name,
                username,
                email,
                password
            })
         return res.data
        } catch (error) {
            console.log(error);
            return false
        }

    }
    const login = async (email, password) => {
    try {
      const res = await client.post("/User/login", {
        email,
        password,
      } , { withCredentials: true }  );
      setUser(res.data.user);
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    }
  };
  const logout =  async() => {
   try {
       await client.post("/User/logout");
       setUser(null)
       navigate('/')
   } catch (err) {
     console.error("Logout failed:", err.response?.data || err.message);

   }
  };
  const fetchProfile=async()=>{
    try {
      const res=await client.get('/User/getProfile',{
        withCredentials: true,
      })
      setUser(res.data)
    } catch (error) {
      console.log(error);
    }
  }


  const updateProfile = async (updatedData) => {
    try {
      const res = await client.put(
        "/User/updateprfile",
        updatedData,
        { withCredentials: true }
      );
      setUser(res.data); 
      return res.data;
    } catch (error) {
      console.error("Update profile error:", error);
      return null;
    }
  };

  useEffect(()=>{
    fetchProfile()
  },[])


    return (
        <AuthContext.Provider value={{user, register,login, logout,updateProfile}}>
            {children}
        </AuthContext.Provider>
    )

}
export const useAuth=()=>useContext(AuthContext);