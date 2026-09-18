import { useState } from "react"
import { supabase } from "./Supabase/supabaseClient";
import SignUp from "./SignUp";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";

function App() {

  return (
    <>
    <Routes>
    <Route path="/signup"  element={<SignUp/>} />
    <Route path="/home"  element={<Home/>} />
    </Routes>
    </>
  )
}

export default App
