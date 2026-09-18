const { createClient } = supabase;

console.log(supabase);


let supabaseUrl = 'https://otoysbqewlztkhtweogd.supabase.co';
let supabaseKey = 'sb_publishable_CTRut5bMTljVUs6uc-CHTQ_qt13GOoY';

const supabaseClient = createClient(supabaseUrl, supabaseKey);

document.querySelector("button").addEventListener("click", foo)

async function foo() {
    // let username = document.querySelector("#username").value
    let email = document.querySelector("#email").value.trim();
    let password = document.querySelector("#password").value

    // console.log(username, email, password);

    console.log('EMAIL ====>>', email);
    console.log('PASSWORD ====>>', password);
    

    if (!email || !password) {
        alert("empty fields not allowed ❌")
        return;
    } else if (password.length < 8) {
        alert("password must be 8 character long ❌");
        return;
    } else {

        try {
            const { data, error } = await supabaseClient.auth.signUp({
                email,
                password
            });

            console.log(data)

            console.log('login clicked');

            if (error) {
                console.log(error, '======>> error');
            } else {
                console.log('login success');
            }
        } catch (error) {
            console.log(error, '===== error');

        }
    }
}


