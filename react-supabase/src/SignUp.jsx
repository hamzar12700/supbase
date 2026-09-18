import React, { useState } from 'react'
import { supabase } from './Supabase/supabaseClient';
import { useNavigate } from "react-router-dom"

const SignUp = () => {

 const [form, setForm] = useState({name : "", email : "", password:""})
const navigate = useNavigate()


  async function submitHandler() {
    console.log('btn has been clicked');

    const {error , data}= await supabase.auth.signUp({
      email : form.email,
      password : form.password,
      options: {
    emailRedirectTo: "http://localhost:5173/home"
  }
    })

    if (!error) {
      console.log(data,"====>> user data");
      navigate("/home")
    }else{
      console.log(error,"====>> error");
    }
    console.log(form.email);
    console.log(form.password);
    
  }


  return (
    <div>
        <h1>Registration Form</h1>

   <input type="text" onChange={(e)=>setForm({...form , name : e.target.value})} placeholder="enter your username" /><br /><br />
   <input type="email" onChange={(e)=>setForm({...form , email : e.target.value})}  placeholder="enter your email" /><br /><br />
   <input type="password" onChange={(e)=>setForm({...form , password : e.target.value})}  placeholder="enter your password" /><br /><br />
   <button onClick={submitHandler}>Submit</button>
    </div>
  )
}

export default SignUp