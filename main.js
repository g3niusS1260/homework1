"use strict";

function showBalance(balance){
    alert(`Ваш баланс : ${balance}`);
}

function withdrawMoney(balance, money){
    if(money <= balance){
        balance -= money;
        alert(`Списано со счёта : ${money}\nВаш баланс: ${balance}`);
    } else if(money > balance){
        alert("Недостаточно средств для списания");
    } else{
        alert("Неправильно введены данные");
    }

    return balance;
}

function topUpCard(balance, money){
    if(money > 0){
        balance += money;
        alert(`Пополнение : ${money}\nВаш баланс: ${balance}`);
    } else{
        alert("Неправильно введены данные");
    }

    return balance;
}
