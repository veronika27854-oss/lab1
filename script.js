const Btn1 = document.querySelector("#Btn1");
const Btn2 = document.querySelector("#Btn2");
const Btn3 = document.querySelector("#Btn3");

Btn1.addEventListener("click", function () {
    let number =
    document.querySelector("#numberInput").value;

    if(number === ""){
        alert("Введіть число");
        return;
    }

    let digits = number.split("");
    let sum = 0;
    let product = 1;

    for(let digit of digits){
        sum += Number(digit);
        product *= Number(digit);
    }

    document.querySelector("#result1").innerHTML =
    `Сума цифр: ${sum}<br>Добуток цифр: ${product}`;
});

Btn2.addEventListener("click", function(){
    let random =
    Math.floor(Math.random() * 100) + 1;

    document.querySelector("#result2").innerHTML =
    `Випадкове число: ${random}`;
});

Btn3.addEventListener("click", function(){
    let text =
    document.querySelector("#textInput").value;

    if(text.trim() === ""){
        alert("Введіть текст");
        return;
    }

    document.querySelector("#result3").innerHTML =
    `Кількість символів: ${text.length}`;
});