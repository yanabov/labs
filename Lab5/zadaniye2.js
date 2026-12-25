// Задание 2. Часть А: сумму элементов массива между первым и последним элементами, удовлетворяющими условию: модуль разности квадратного и кубического корня из этого числа не превосходит 10-5. Часть Б: Используя методы объекта Array, удалите из массива все элементы, модуль целой части которых - это число, сумма цифр которого чётная.
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function ask(q){ return new Promise(res=>rl.question(q, ans=>res(ans.trim()))); }

(async()=>{
  const inputStr = await ask("Введите элементы массива через пробел: ");
  const arr = inputStr.trim().split(/\s+/).map(Number).filter(x=>!isNaN(x));
  let first=-1,last=-1;
  for(let i=0;i<arr.length;i++){ const x=arr[i]; if(x<0) continue; if(Math.abs(Math.sqrt(x)-Math.cbrt(x))<=1e-5){ if(first===-1) first=i; last=i; } }
  let sum=0; if(first!==-1) for(let i=first;i<=last;i++) sum+=arr[i];
  function sumDigits(n){ let s=0; n=Math.abs(Math.trunc(n)); if(n===0) return 0; while(n>0){ s+=n%10; n=Math.floor(n/10); } return s; }
  console.log("Исходный массив:",arr);
  console.log("Часть А, сумма:",sum);
  console.log("Часть Б, массив после удаления:",arr.filter(x=>sumDigits(x)%2!==0));
  rl.close();
})();
