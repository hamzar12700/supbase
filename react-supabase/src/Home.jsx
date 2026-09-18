import React, { useEffect, useState } from 'react'
import { supabase } from './Supabase/supabaseClient';

const Home = () => {
const [user, setUser] = useState(null)

useEffect(() => {
    getUser();
}, [])


      async function getUser() {

        
const { data } = await supabase.auth.getSession()
console.log(data)

    const { data1, error } = await supabase.auth.getUser()

    if (data1?.user) {
        // console.log('hello world');
      setUser(data1.user)
    }
  }



  console.log(user);
  

  return (
    <div>
        <h1>Hello welcome to our home page</h1>
        <h2>{user?.email}</h2>
    </div>
  )
}

export default Home