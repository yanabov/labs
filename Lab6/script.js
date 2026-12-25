const form=document.getElementById('readerForm');
const requiredFields=['surname','name','birthdate','gender','tel','email','address','card','regdate','category','password'];
function setError(id,msg){const e=document.getElementById('err-'+id);const f=document.getElementById(id);if(e)e.textContent=msg||'';if(f)f.classList.toggle('invalid',!!msg);return !msg;}
function validateField(id){
  const f=document.getElementById(id);const v=(f.value||'').trim();
  if(requiredFields.includes(id)&&!v)return setError(id,'Заполните обязательное поле');
  if(id==='surname'||id==='name'||id==='patronymic'){if(v&&!/^[А-Яа-яЁёA-Za-z -]{2,}$/.test(v))return setError(id,'Только буквы, дефис и пробел, минимум 2 символа');}
  if(id==='birthdate'&&v){if(new Date(v)>new Date())return setError(id,'Дата рождения не может быть в будущем');}
  if(id==='regdate'&&v){if(new Date(v)>new Date())return setError(id,'Дата регистрации не может быть в будущем');}
  if(id==='tel'&&v&&!/^(\+7|8)?[\s\-\(]?\d{3}[\)\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/.test(v))return setError(id,'Введите телефон в формате +7 (___) ___-__-__');
  if(id==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))return setError(id,'Введите корректный email');
  if(id==='card'&&v&&!/^[0-9]{4,10}$/.test(v))return setError(id,'Номер билета: 4-10 цифр');
  if(id==='password'&&v&&v.length<6)return setError(id,'Минимум 6 символов');
  if(id==='books'&&v){const n=Number(v);if(isNaN(n)||n<0||n>20)return setError(id,'От 0 до 20');}
  return setError(id,'');
}
requiredFields.concat(['patronymic','books']).forEach(id=>{const f=document.getElementById(id);if(f){f.addEventListener('blur',()=>validateField(id));f.addEventListener('input',()=>validateField(id));}});
form.addEventListener('submit',function(e){
  e.preventDefault();
  let ok=true;const firstInvalid=[];
  requiredFields.concat(['patronymic','books']).forEach(id=>{if(!validateField(id)){ok=false;firstInvalid.push(id);}});
  const err=document.getElementById('formError');
  if(!ok){err.textContent='Исправьте выделенные поля и попробуйте снова.';document.getElementById(firstInvalid[0]).focus();return;}
  err.textContent='';
  const data=new FormData(form);const list=document.getElementById('resultList');list.innerHTML='';
  const labels={surname:'Фамилия',name:'Имя',patronymic:'Отчество',birthdate:'Дата рождения',gender:'Пол',tel:'Телефон',email:'Email',address:'Адрес',card:'Номер билета',regdate:'Дата регистрации',category:'Категория',books:'Книг на руках',genre:'Любимый жанр',comment:'Комментарий',format:'Формат билета'};
  Object.keys(labels).forEach(k=>{let v=data.get(k);if(v!==null&&v!==''&&v!==undefined){const dt=document.createElement('dt');dt.textContent=labels[k];const dd=document.createElement('dd');dd.textContent=v;list.append(dt,dd);}});
  document.getElementById('result').hidden=false;
  form.reset();
  document.querySelectorAll('.invalid').forEach(el=>el.classList.remove('invalid'));
  document.querySelectorAll('.error').forEach(el=>el.textContent='');
  document.getElementById('result').scrollIntoView({behavior:'smooth'});
});
form.addEventListener('reset',function(){setTimeout(()=>{document.querySelectorAll('.error').forEach(el=>el.textContent='');document.querySelectorAll('.invalid').forEach(el=>el.classList.remove('invalid'));document.getElementById('formError').textContent='';document.getElementById('result').hidden=true;},0);});
function preview(){const out=document.getElementById('output');out.textContent=(document.getElementById('surname').value+' '+document.getElementById('name').value).trim()||'Введите данные';}
