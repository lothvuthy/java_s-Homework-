function Login(){
    let username=document.getElementById(`username`).value
    let password=document.getElementById(`password`).value

    if(username==="admin"&&password==="1234"){
        alert("login success👌")
        window.location.href="https://www.youtube.com/@bbgamer67"
    }else{
        alert("wrong user name or password😒")
    }

}