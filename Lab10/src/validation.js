export const validateRegister = ({ name, email, password }, users) => {
  if (name.trim().length < 2) return "Введите имя";
  if (!/^\S+@\S+\.\S+$/.test(email)) return "Некорректный email";
  if (password.length < 6) return "Пароль — минимум 6 символов";
  if (users.some(u => u.email === email)) return "Такой email уже зарегистрирован";
  return "";
};
export const findUser = (users, email, password) =>
  users.find(u => u.email === email.trim().toLowerCase() && u.password === password);
