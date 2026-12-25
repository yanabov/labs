// Задание 4. Дана строка. Поделить строку на фрагменты по 3 символа в каждой.
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function ask(q){ return new Promise(res=>rl.question(q, ans=>res(ans.trim()))); }

(async()=>{
  const str = await ask("Введите строку: ");
  const result=[];
  for(let i=0;i<str.length;i+=3) result.push(str.slice(i,i+3));
  console.log(result);
  rl.close();
})();
