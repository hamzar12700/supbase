import React, { useState } from 'react'
import { supabase } from '../Supabase/supabaseClient';
import { Link, useNavigate } from 'react-router-dom';

const Signup = ({ setData }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    cPassword: ""
  })

  const [files, setFiles] = useState(null)

  const navigate = useNavigate();

  async function imageUpload(file) {
    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from('merIBucket')
      .upload(fileName, file);

    if (error) {
      console.log(error.message);
      return null;
    }

    const { data } = supabase.storage
      .from('meriBucket')
      .getPublicUrl(fileName);

    return data.publicUrl;
  }


  async function submitHandler(e) {
    e.preventDefault();

    if (!formData.email || !formData.password)
      return alert("Invalid Credentials!");

    if (formData.password !== formData.cPassword)
      return alert("Passwords not match");

    if (formData.password.length < 8)
      return alert("Password must be 8+ characters");

    let imageUrl = "";

    if (files) {
      imageUrl = await imageUpload(files);
    }

    const { error, data } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
    });

    if (error) return alert(error.message);

    const user = {
      ...data?.user,
      image: imageUrl,
    };

    localStorage.setItem("user", JSON.stringify(user));
    setData(user);

    navigate("/Profile");
  }




  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-6">Create Account</h1>

        <form onSubmit={submitHandler} className="space-y-4">

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Enter password"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          <input
            type="password"
            placeholder="Confirm password"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setFormData({ ...formData, cPassword: e.target.value })}
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFiles(e.target.files[0])}
            className="w-full p-3 border rounded-lg"
          />

          <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition">
            Sign Up
          </button>

        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <Link className="text-blue-600" to="/login">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Signup