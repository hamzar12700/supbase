import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

let supabaseUrl = 'https://viwrrvsppoicztwiuekd.supabase.co'
const supabaseKey = "sb_publishable_BXelkvJe52Xi9AUQDzLeRw_Ppc6xqlv"

const supabaseClient = createClient(supabaseUrl, supabaseKey)

console.log(supabaseClient)
console.log('hamza raza')



document.querySelector("button").addEventListener("click", signUp)


function foo() {
    console.log('signUp btn clicked........');    
}

async function signUp() {
    let name = document.querySelector('.name').value;
    let email = document.querySelector('.email').value;
    let password = document.querySelector('.password').value;


    const { data , error } = await supabaseClient
  .from('student')
  .insert([{ name : name , email : email , password : password  }])

if (error) {
    console.log('==========>> err', error);    
}else{
    console.log('signup success');
}
}


document.querySelector(".loginBtn").addEventListener("click", loginBtn)



async function loginBtn() {
    let email = document.querySelector(".loginEmail");
    let password = document.querySelector(".loginPassword");


    console.log("email ===", email.value , 'password ===', password.value) ;
    
const { data, error } = await supabaseClient
    .from('student')
    .select("*")
    .eq('email', email.value)
    .eq('password', password.value)

if (error) {
    console.log("Login failed", error)
    return
}

if (data.length === 0) {
    console.log("Wrong email or password")  // galat credentials
} else {
    console.log("Login success", data[0])   // sahi credentials
    console.log(data);
    
}

}



