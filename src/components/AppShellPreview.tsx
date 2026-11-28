import { useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import {
  dishAlternatives,
  homeProducts,
  rebuildOptions,
  shoppingItems,
  weekDays,
} from '../data/demo'
import type { Dish, MealPlan, MealSlot, RebuildMode, WeekDay } from '../data/demo'
import Badge from './ui/Badge'
import Section from './ui/Section'

type WeekView = 'current' | 'next'

const mealKey = (dayId: string, slot: MealSlot): string => `${dayId}:${slot}`

function resolveDish(dayId: string, meal: MealPlan, replacements: Map<string, number>): Dish {
  const index = replacements.get(mealKey(dayId, meal.slot))
  if (index === undefined) {
    return meal.dish
  }
  return dishAlternatives[meal.slot][index] ?? meal.dish
}

function pickCheapest(meal: MealPlan): Dish {
  return [meal.dish, ...dishAlternatives[meal.slot]].reduce((best, dish) =>
    dish.cost < best.cost || (dish.cost === best.cost && dish.cookMinutes < best.cookMinutes)
      ? dish
      : best,
  )
}

function pickQuickest(meal: MealPlan): Dish {
  return [meal.dish, ...dishAlternatives[meal.slot]].reduce((best, dish) =>
    dish.cookMinutes < best.cookMinutes ||
    (dish.cookMinutes === best.cookMinutes && dish.cost < best.cost)
      ? dish
      : best,
  )
}

function buildMeals(
  day: WeekDay,
  replacements: Map<string, number>,
  mode: RebuildMode | null,
): MealPlan[] {
  const resolved: MealPlan[] = day.meals.map((meal) => ({
    ...meal,
    dish: resolveDish(day.id, meal, replacements),
  }))

  if (mode === null) {
    return resolved
  }

  if (mode === 'more-varied') {
    return [...resolved.slice(1), resolved[0]]
  }

  const rebuilt = resolved.map((meal) => ({
    ...meal,
    dish: mode === 'cheaper' ? pickCheapest(meal) : pickQuickest(meal),
  }))

  return rebuilt.sort((a, b) =>
    mode === 'cheaper'
      ? a.dish.cost - b.dish.cost || a.dish.cookMinutes - b.dish.cookMinutes
      : a.dish.cookMinutes - b.dish.cookMinutes || a.dish.cost - b.dish.cost,
  )
}

export default function AppShellPreview() {
  const [activeDay, setActiveDay] = useState(0)
  const [replacements, setReplacements] = useState<Map<string, number>>(() => new Map())
  const [mode, setMode] = useState<RebuildMode | null>(null)
  const [week, setWeek] = useState<WeekView>('current')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const active = weekDays[activeDay]
  const meals = useMemo(
    () => buildMeals(active, replacements, mode),
    [active, replacements, mode],
  )

  function selectDay(index: number) {
    setActiveDay(index)
    tabRefs.current[index]?.focus()
  }

  function moveDay(step: number) {
    selectDay((activeDay + step + weekDays.length) % weekDays.length)
  }

  function handleDaysKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault()
        moveDay(1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault()
        moveDay(-1)
        break
      case 'Home':
        event.preventDefault()
        selectDay(0)
        break
      case 'End':
        event.preventDefault()
        selectDay(weekDays.length - 1)
        break
      default:
        break
    }
  }

  function replaceMeal(dayId: string, slot: MealSlot) {
    setReplacements((prev) => {
      const next = new Map(prev)
      const key = mealKey(dayId, slot)
      const count = dishAlternatives[slot].length
      next.set(key, ((next.get(key) ?? -1) + 1) % count)
      return next
    })
    setMode(null)
  }

  function toggleMode(id: RebuildMode) {
    setMode((prev) => (prev === id ? null : id))
  }

  return (
    <Section id="app-shell" ariaLabel="Превью интерфейса">
      <div className="app-shell">
        <div className="app-shell__top">
          <p className="app-shell__title">Моя неделя</p>
          <div className="week-toggle" role="group" aria-label="Неделя">
            <button
              type="button"
              className="week-toggle__btn"
              aria-pressed={week === 'current'}
              onClick={() => setWeek('current')}
            >
              Эта неделя
            </button>
            <button
              type="button"
              className="week-toggle__btn"
              aria-pressed={week === 'next'}
              onClick={() => setWeek('next')}
            >
              Следующая
            </button>
          </div>
        </div>

        <div
          className="app-shell__days days"
          role="tablist"
          aria-label="Дни недели"
          aria-orientation="vertical"
          onKeyDown={handleDaysKeyDown}
        >
          {weekDays.map((day, index) => (
            <button
              key={day.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`day-tab-${day.id}`}
              className="day-tab"
              aria-selected={index === activeDay}
              aria-controls={`day-panel-${day.id}`}
              tabIndex={index === activeDay ? 0 : -1}
              onClick={() => selectDay(index)}
            >
              <span>{day.short}</span>
              <Badge tone={day.status === 'collected' ? 'accent' : 'neutral'}>
                {day.status === 'collected' ? 'собран' : 'не собран'}
              </Badge>
            </button>
          ))}
        </div>

        <div className="app-shell__main">
          {weekDays.map((day, index) => (
            <div
              key={day.id}
              role="tabpanel"
              id={`day-panel-${day.id}`}
              aria-labelledby={`day-tab-${day.id}`}
              hidden={index !== activeDay}
              className="meals"
            >
              {index === activeDay
                ? meals.map((meal) => (
                    <article className="meal" key={meal.slot}>
                      <div className="meal__body">
                        <p className="meal__slot">{meal.label}</p>
                        <p className="meal__title">{meal.dish.title}</p>
                        <p className="meal__time">{meal.dish.cookMinutes} мин</p>
                      </div>
                      <button
                        type="button"
                        className="btn btn--ghost btn--md"
                        aria-label={`Заменить ${meal.label.toLowerCase()}`}
                        onClick={() => replaceMeal(day.id, meal.slot)}
                      >
                        Заменить
                      </button>
                    </article>
                  ))
                : null}
            </div>
          ))}
        </div>

        <div className="app-shell__side">
          <div className="side">
            <h3 className="side__title">Что есть дома</h3>
            <ul className="side__list">
              {homeProducts.map((product) => (
                <li key={product}>{product}</li>
              ))}
            </ul>
          </div>
          <div className="side">
            <h3 className="side__title">Список покупок</h3>
            <ul className="side__list">
              {shoppingItems.map((item) => (
                <li key={item.name} className="side__item">
                  <span>{item.name}</span>
                  <span className="side__section">{item.section}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="app-shell__bar" role="group" aria-label="Пересобрать план">
          {rebuildOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className="bar__btn"
              aria-pressed={mode === option.id}
              onClick={() => toggleMode(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <p className="app-shell__caption">
        Так это выглядит внутри. План, покупки и правки — на одном экране.
      </p>
    </Section>
  )
}
