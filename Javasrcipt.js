function Login(){
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    if(email=="admin@12345" && password=="12345")
    {
        window.location="Index.html"
        alert("login successfull");
    }
    else{
        alert("Invalid email or password");
    }
}
function SignUp(){
    window.location="Login.html"
}