import Section from './ui/Section'

const steps = [
  {
    title: 'Настройка',
    text: 'Отмечаешь цели, ограничения, время на готовку и бюджетную рамку. Один раз.',
  },
  {
    title: 'План',
    text: 'Получаешь неделю из блюд, которые тебе подходят, а не из первых попавшихся рецептов.',
  },
  {
    title: 'Список покупок',
    text: 'Собирается из плана и группируется по отделам магазина.',
  },
  {
    title: 'Пересборка',
    text: 'Стало дороже или некогда готовить — план пересобирается одним действием.',
  },
]

export default function HowItWorks() {
  return (
    <Section id="how" title="Как это работает">
      <ol className="steps" role="list">
        {steps.map((step, index) => (
          <li className="step" key={step.title}>
            <span className="step__num" aria-hidden="true">
              {index + 1}
            </span>
            <h3 className="step__title">{step.title}</h3>
            <p className="step__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
