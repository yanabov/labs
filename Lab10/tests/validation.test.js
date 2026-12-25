import { validateRegister, findUser } from "../src/validation";

const users = [{ id: 1, email: "a@mail.ru", password: "123456", name: "A" }];
const ok = { name: "Иван", email: "i@mail.ru", password: "123456" };

describe("validateRegister", () => {
  test("корректные данные проходят", () => expect(validateRegister(ok, users)).toBe(""));
  test("короткое имя", () => expect(validateRegister({ ...ok, name: "И" }, users)).toBe("Введите имя"));
  test("плохой email", () => expect(validateRegister({ ...ok, email: "abc" }, users)).toBe("Некорректный email"));
  test("короткий пароль", () => expect(validateRegister({ ...ok, password: "123" }, users)).toMatch(/минимум 6/));
  test("занятый email", () => expect(validateRegister({ ...ok, email: "a@mail.ru" }, users)).toMatch(/уже зарегистрирован/));
});

describe("findUser", () => {
  test("находит по email и паролю", () => expect(findUser(users, " A@Mail.ru ", "123456")).toBe(users[0]));
  test("неверный пароль", () => expect(findUser(users, "a@mail.ru", "000000")).toBeUndefined());
});
