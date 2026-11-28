import Card from './ui/Card'
import Section from './ui/Section'

const features = [
  {
    title: 'Профиль вкусов и ограничений',
    text: 'Не ем, не люблю, не могу — учитывается до, а не после.',
  },
  {
    title: 'План на неделю',
    text: 'Завтраки, обеды, ужины, перекусы. Любой приём пищи можно заменить.',
  },
  {
    title: 'Что есть дома',
    text: 'Уже купленные продукты влияют на выбор блюд, а не пропадают.',
  },
  {
    title: 'Список покупок',
    text: 'Собран из плана, разложен по отделам: овощи, мясо, бакалея.',
  },
  {
    title: 'Пересборка в один клик',
    text: 'Дешевле, быстрее, разнообразнее — три кнопки вместо ручной правки.',
  },
  {
    title: 'История и обучение',
    text: 'Помнит, что надоело, и объясняет, почему такая сборка работает — без медицинских обещаний.',
  },
]

export default function FeatureGrid() {
  return (
    <Section id="features" title="Возможности">
      <div className="grid grid--3">
        {features.map((feature) => (
          <Card key={feature.title} as="article">
            <h3 className="feature__title">{feature.title}</h3>
            <p className="feature__text">{feature.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
