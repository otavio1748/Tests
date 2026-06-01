function login() {

    let login = document.getElementById('name').value;
    let senha = document.getElementById('pass').value;

    alert(login + "" + senha)
    if (login === "tutor" && senha === "123456") {
        window.open("tutor.html")

    }
    else if (login=== "ong" && senha === "ong$-135"){
        window.open("ong.html")
    }
    else{
        alert("Usuario ou senha invalidos !!!")
        return
    }
}

