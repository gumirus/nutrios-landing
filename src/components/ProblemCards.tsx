import Card from './ui/Card'
import Section from './ui/Section'

const scenes = [
  {
    title: 'Воскресный вечер',
    text: 'Надо решить, что готовить на неделю. Ты открываешь заметки, закрываешь заметки, заказываешь доставку.',
  },
  {
    title: 'Магазин',
    text: 'Список в голове. Половину забыл, половину купил зря — и всё это опять лежит в холодильнике.',
  },
  {
    title: 'Сорвался план',
    text: 'Гости, поездка, смена режима — и план, который собирался час, больше не подходит. Начинать заново не хочется.',
  },
]

export default function ProblemCards() {
  return (
    <Section id="problem" title="Проблема не в силе воли">
      <div className="grid grid--3">
        {scenes.map((scene) => (
          <Card key={scene.title} as="article">
            <h3 className="problem__title">{scene.title}</h3>
            <p className="problem__text">{scene.text}</p>
          </Card>
        ))}
      </div>
      <p className="problem__note">
        План ломается не потому, что ты слабый, а потому что он не знал про
        твои обстоятельства.
      </p>
    </Section>
  )
}
