"use strict";
// ============ Завдання 1 ============
// Задайте правильні ts типи для класичних js:
// let age = 50;
// let name = 'Max';
// let toggle = true;
// let empty = null;
// let notInitialize = undefined;
// let callback = (a) => { return 100 + a };
let age = 50;
let userName = "Max";
let toggle = true;
let empty = null;
let notInitialize = undefined;
let callback = (a) => {
    return 100 + a;
};
// ============ Завдання 2 ============
// Задайте тип для змінної, в яку можна зберегти будь-яке значення.
// let anything = -20;
// anything = 'Text';
// anything = {};
let anything = -20;
anything = "Text";
anything = {};
// ============ Завдання 3 ============
// Виправте код зі змінною unknown, щоб у нього можна було зберегти змінну з текстом.
// let some:unknown;
// some = 'Text';
// let str: string;
// str = some;
let some;
some = "Text";
let str;
if (typeof (some) === "string") {
    str = some;
}
// ============ Завдання 4 ============
// Зробіть незмінний масив із суворо описаними типами. Масив для прикладу.
// let person = ['Max', 21];
let person = ["Max", 21];
// ============ Завдання 6 ============
// Опишіть enum умову наступну: він повинен відображати статус завантаження. Завантажується (LOADING) та завантажена (READY).
var LoadingStatus;
(function (LoadingStatus) {
    LoadingStatus[LoadingStatus["LOADING"] = 0] = "LOADING";
    LoadingStatus[LoadingStatus["READY"] = 1] = "READY";
})(LoadingStatus || (LoadingStatus = {}));
const one = {
    status: LoadingStatus.READY,
};
// ============ Завдання 7 ============
// Зробіть змінну, яка може приймати або рядок, або число.
let variable;
variable = "Hello world!";
variable = 2027;
// ============ Завдання 8 ============
// Зробіть змінну, яка може приймати лише одне значення з двох: 'enable' або 'disable'
let isEnable;
isEnable = "enable";
// ============ Завдання 9 ============
// Вкажіть типи для наступних функцій
// function showMessage(message) {
//   console.log(message);
// }
// function calc(num1, num2) {
//   return num1 + num2;
// }
// function customError() {
//   throw new Error("Error");
// }
function showMessage(message) {
    console.log(message);
}
function calc(num1, num2) {
    return num1 + num2;
}
calc(7, 5);
function customError() {
    throw new Error("Error");
}
const page1 = {
    title: "The awesome page",
    likes: 100,
    accounts: ["Max", "Anton", "Nikita"],
    status: "open",
    details: {
        createAt: new Date("2021-01-01"),
        updateAt: new Date("2021-05-01"),
    },
};
const page2 = {
    title: "Python or Js",
    likes: 5,
    accounts: ["Alex"],
    status: "close",
};
//# sourceMappingURL=tasks.js.map