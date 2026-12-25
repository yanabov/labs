// Задание 1. Дан год. Определить, високосный это год или нет. Вывести в консоль соответствующую надпись, а также количество дней в году.
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function ask(q){ return new Promise(res=>rl.question(q, ans=>res(ans.trim()))); }

(async()=>{
  const year = Number(await ask("Введите год: "));
  const leap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  console.log("Год: " + year);
  console.log("Високосный: " + (leap ? "да" : "нет"));
  console.log("Количество дней в году: " + (leap ? 366 : 365));
  rl.close();
})();
