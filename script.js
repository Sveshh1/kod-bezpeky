// ===============================
// НАЛАШТУВАННЯ
// ===============================

// Тут змінюється пароль
const CODE = "4179";


// ===============================
// ПЕРЕВІРКА КОДУ
// ===============================

function checkPassword(){

    let password = document.getElementById("password").value;

    if(password === CODE){

        document.getElementById("login").classList.add("hidden");
        document.getElementById("page1").classList.remove("hidden");

    }else{

        document.getElementById("error").innerHTML =
        "Невірний код доступу.";

    }

}



// ===============================
// НАСТУПНА СТОРІНКА
// ===============================

function nextPage(){

    document.getElementById("page1").classList.add("hidden");

    document.getElementById("page2").classList.remove("hidden");

}



// ===============================
// ЗАВЕРШЕННЯ
// ===============================

function finish(){

    document.getElementById("page2").classList.add("hidden");

    document.getElementById("finish").classList.remove("hidden");

}



// ===============================
// ENTER
// ===============================

document.addEventListener("DOMContentLoaded", function(){

    document
    .getElementById("password")
    .addEventListener("keypress", function(e){

        if(e.key === "Enter"){

            checkPassword();

        }

    });

});