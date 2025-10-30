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

function startATM(){
    let balance = 10000;
    let choose;
    let money = 0; //Временная переменная для хранения денег для счёта/списания денег
    while(true){
        choose = Number(prompt("Выберите цифру одного из действий:\n1. Показать баланс\n2. Снять деньги со счёта\n3. Пополнить счёт\n4. Выход"));
        switch(choose){
            case 1:
                showBalance(balance);
                break;
            case 2:
                money = Number(prompt("Введите сумму: "));
                balance = withdrawMoney(balance, money);
                break;
            case 3:
                money = Number(prompt("Введите сумму: "));
                balance = topUpCard(balance, money);
                break;
            case 4:
                alert("Выход . . .");
                break;
            default:
                alert("Ошибка: неправильный номер действия");
        }

        if(choose == 4){
            break;
        }
    }
}

startATM();