import Section from './ui/Section'

const limits = [
  'не ставим диагнозы и не назначаем лечение',
  'не составляем лечебные диеты',
  'не обещаем похудение и сроки',
  'не даём медицинских рекомендаций',
]

export default function SafetyBlock() {
  return (
    <Section id="safety" title="Чего мы не делаем">
      <ul className="safety__list">
        {limits.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="safety__disclaimer">
        NutriOS — образовательный инструмент для планирования питания. Он не
        заменяет консультацию врача. При ограничениях по здоровью обсуди план со
        специалистом.
      </p>
    </Section>
  )
}
