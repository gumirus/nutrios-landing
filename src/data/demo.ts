export type DayStatus = 'collected' | 'not-collected'
export type MealSlot = 'breakfast' | 'lunch' | 'dinner'
export type RebuildMode = 'cheaper' | 'faster' | 'more-varied'

export interface Dish {
  title: string
  cookMinutes: number
  cost: number
}

export interface MealPlan {
  slot: MealSlot
  label: string
  dish: Dish
}

export interface WeekDay {
  id: string
  short: string
  label: string
  status: DayStatus
  meals: MealPlan[]
}

export type StoreSection = 'Овощи и фрукты' | 'Мясо и рыба' | 'Бакалея' | 'Молочное'

export interface ShoppingItem {
  name: string
  section: StoreSection
}

export interface RebuildOption {
  id: RebuildMode
  label: string
}

export const mealSlotLabels: Record<MealSlot, string> = {
  breakfast: 'Завтрак',
  lunch: 'Обед',
  dinner: 'Ужин',
}

const meal = (slot: MealSlot, title: string, cookMinutes: number, cost: number): MealPlan => ({
  slot,
  label: mealSlotLabels[slot],
  dish: { title, cookMinutes, cost },
})

export const weekDays: WeekDay[] = [
  {
    id: 'mon',
    short: 'Пн',
    label: 'Понедельник',
    status: 'collected',
    meals: [
      meal('breakfast', 'Овсянка с яблоком и корицей', 15, 60),
      meal('lunch', 'Куриное филе с гречкой и салатом', 30, 180),
      meal('dinner', 'Запечённая рыба с овощами', 35, 220),
    ],
  },
  {
    id: 'tue',
    short: 'Вт',
    label: 'Вторник',
    status: 'not-collected',
    meals: [
      meal('breakfast', 'Творог с грушей и мёдом', 10, 70),
      meal('lunch', 'Суп-пюре из тыквы с гренками', 30, 150),
      meal('dinner', 'Куриные котлеты с картофельным пюре', 40, 200),
    ],
  },
  {
    id: 'wed',
    short: 'Ср',
    label: 'Среда',
    status: 'collected',
    meals: [
      meal('breakfast', 'Яичница с помидорами и зеленью', 10, 65),
      meal('lunch', 'Боул с тунцом и рисом', 25, 190),
      meal('dinner', 'Индейка с овощами на противне', 35, 230),
    ],
  },
  {
    id: 'thu',
    short: 'Чт',
    label: 'Четверг',
    status: 'not-collected',
    meals: [
      meal('breakfast', 'Йогурт с овсяными хлопьями и ягодами', 5, 45),
      meal('lunch', 'Гречка с грибами и луком', 25, 120),
      meal('dinner', 'Рыбные котлеты с овощным салатом', 30, 180),
    ],
  },
  {
    id: 'fri',
    short: 'Пт',
    label: 'Пятница',
    status: 'collected',
    meals: [
      meal('breakfast', 'Омлет с сыром и шпинатом', 15, 70),
      meal('lunch', 'Паста с курицей и брокколи', 25, 170),
      meal('dinner', 'Фаршированные перцы', 45, 240),
    ],
  },
  {
    id: 'sat',
    short: 'Сб',
    label: 'Суббота',
    status: 'not-collected',
    meals: [
      meal('breakfast', 'Блины с творогом', 30, 90),
      meal('lunch', 'Куриный суп с домашней лапшой', 40, 160),
      meal('dinner', 'Домашняя шаурма с курицей', 30, 210),
    ],
  },
  {
    id: 'sun',
    short: 'Вс',
    label: 'Воскресенье',
    status: 'not-collected',
    meals: [
      meal('breakfast', 'Сырники с ягодным соусом', 25, 80),
      meal('lunch', 'Плов с индейкой', 50, 250),
      meal('dinner', 'Овощи на гриле с хумусом', 25, 190),
    ],
  },
]

export const dishAlternatives: Record<MealSlot, Dish[]> = {
  breakfast: [
    { title: 'Гречка с яйцом-пашот', cookMinutes: 20, cost: 80 },
    { title: 'Сэндвич с индейкой и зеленью', cookMinutes: 10, cost: 90 },
    { title: 'Овсянка с бананом и орехами', cookMinutes: 15, cost: 55 },
  ],
  lunch: [
    { title: 'Чечевичный суп с овощами', cookMinutes: 30, cost: 110 },
    { title: 'Салат с киноа и курицей', cookMinutes: 25, cost: 160 },
  ],
  dinner: [
    { title: 'Паста с томатами и базиликом', cookMinutes: 25, cost: 130 },
    { title: 'Овощное рагу с фасолью', cookMinutes: 40, cost: 120 },
    { title: 'Куриное филе на гриле с овощами', cookMinutes: 30, cost: 210 },
  ],
}

export const homeProducts: string[] = [
  'Куриное филе',
  'Гречка',
  'Яйца',
  'Морковь',
  'Йогурт',
]

export const shoppingItems: ShoppingItem[] = [
  { name: 'Кабачок', section: 'Овощи и фрукты' },
  { name: 'Помидоры', section: 'Овощи и фрукты' },
  { name: 'Зелень', section: 'Овощи и фрукты' },
  { name: 'Индейка', section: 'Мясо и рыба' },
  { name: 'Рис', section: 'Бакалея' },
  { name: 'Оливковое масло', section: 'Бакалея' },
  { name: 'Творог', section: 'Молочное' },
]

export const rebuildOptions: RebuildOption[] = [
  { id: 'cheaper', label: 'Дешевле' },
  { id: 'faster', label: 'Быстрее' },
  { id: 'more-varied', label: 'Разнообразнее' },
]
