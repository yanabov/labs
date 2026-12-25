import { filterDishes, promoPercent, cartTotals, changeQty, popularDishes, stats, orderNumber, statusStep } from "../src/logic";

const dishes = [
  { id: 1, title: "Маргарита", category: "Пицца", price: 500, minutes: 25, vegetarian: true, description: "сыр и базилик" },
  { id: 2, title: "Бургер", category: "Бургеры", price: 400, minutes: 15, vegetarian: false, description: "говядина" },
  { id: 3, title: "Сет", category: "Суши", price: 1500, minutes: 30, vegetarian: false, description: "ролы" },
];
const orders = [
  { id: 1, status: "Доставлен", total: 1000, items: [{ title: "Бургер", qty: 2 }, { title: "Сет", qty: 1 }] },
  { id: 2, status: "Принят", total: 500, items: [{ title: "Бургер", qty: 1 }] },
  { id: 3, status: "Отменён", total: 9000, items: [{ title: "Сет", qty: 9 }] },
];

test("фильтр по категории", () => expect(filterDishes(dishes, { category: "Пицца" })).toHaveLength(1));
test("поиск без учёта регистра по названию и описанию", () => { expect(filterDishes(dishes, { q: "БУРГЕР" })[0].id).toBe(2); expect(filterDishes(dishes, { q: "базилик" })[0].id).toBe(1); });
test("только вегетарианское", () => expect(filterDishes(dishes, { veg: true }).map(d => d.id)).toEqual([1]));
test("сортировка по цене", () => expect(filterDishes(dishes, { sort: "priceAsc" }).map(d => d.id)).toEqual([2, 1, 3]));
test("процент скидки по промокоду", () => { expect(promoPercent(" первый ")).toBe(10); expect(promoPercent("нет")).toBe(0); });
test("доставка платная при малой сумме", () => expect(cartTotals([{ dishId: 2, qty: 2 }], dishes)).toEqual({ sum: 800, discount: 0, delivery: 150, total: 950 }));
test("бесплатная доставка и скидка", () => expect(cartTotals([{ dishId: 3, qty: 1 }, { dishId: 1, qty: 1 }], dishes, "ПЕРВЫЙ")).toEqual({ sum: 2000, discount: 200, delivery: 0, total: 1800 }));
test("изменение количества и удаление позиции", () => {
  const a = changeQty([], 1, 1);
  expect(a).toEqual([{ dishId: 1, qty: 1 }]);
  expect(changeQty(a, 1, 1)[0].qty).toBe(2);
  expect(changeQty(a, 1, -1)).toEqual([]);
});
test("популярные блюда без отменённых заказов", () => expect(popularDishes(orders)).toEqual([{ title: "Бургер", count: 3 }, { title: "Сет", count: 1 }]));
test("статистика, номер заказа и шаг статуса", () => {
  const s = stats([{}, {}], dishes, orders);
  expect(s).toMatchObject({ users: 2, dishes: 3, orders: 3, revenue: 1000, avg: 750 });
  expect(orderNumber({ id: 42 })).toBe("SD-000042");
  expect(statusStep("В пути")).toBe(2);
});
