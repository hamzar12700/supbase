import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

const supabase = createClient('https://otoysbqewlztkhtweogd.supabase.co', 'sb_publishable_CTRut5bMTljVUs6uc-CHTQ_qt13GOoY')

console.log(supabase);


document.querySelector("button").addEventListener("click", signup)

async function signup() {

    let username = document.querySelector("#username").value
    let email = document.querySelector("#email").value
    let password = document.querySelector("#password").value


console.log(username ,"=====>> username");
console.log(email , "========>> email");
console.log(password , "=======>> password");




    const { error , data } = await supabase
    .from('students')
    .insert([{name : username , email , password}])


    if (error) {
        console.log(error);
    }else {
        console.log(data);
        
    }
    
}