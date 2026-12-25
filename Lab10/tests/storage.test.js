import { load, save } from "../src/storage";

beforeEach(() => localStorage.clear());

test("save и load сохраняют объект", () => {
  save("k", { a: 1 });
  expect(load("k", null)).toEqual({ a: 1 });
});
test("load возвращает значение по умолчанию", () => expect(load("none", [])).toEqual([]));
test("load не падает на битом JSON", () => {
  localStorage.setItem("bad", "{oops");
  expect(load("bad", 42)).toBe(42);
});
