import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../Supabase/supabaseClient'

export const Login = ({ setData }) => {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const navigate = useNavigate();

  async function submitHandler(e) {
    e.preventDefault();

    if (!formData.email || !formData.password) return alert("Invalid Credentials!");
    if (formData.password.length < 8) return alert("Password must be 8+ characters");

    const { error, data } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    })

    if (error) return alert(error.message);

    localStorage.setItem("user", JSON.stringify(data?.user))
    setData(data.user)
    navigate("/Profile")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-6">Welcome Back</h1>

        <form onSubmit={submitHandler} className="space-y-4">

          <input
            type="email"
            placeholder="Enter email"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Enter password"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          <button className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition">
            Login
          </button>

        </form>

        <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <Link className="text-green-600" to="/">Sign Up</Link>
        </p>

      </div>
    </div>
  )
}