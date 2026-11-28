import Card from './ui/Card'
import Section from './ui/Section'

const segments = [
  {
    title: 'Тем, кто бросал считать калории',
    text: 'Потому что здесь не надо вести записи руками.',
  },
  {
    title: 'Тем, кто устал есть одно и то же',
    text: 'Новые сборки из знакомых продуктов.',
  },
  {
    title: 'Тем, у кого есть ограничения',
    text: 'Аллергии и непереносимость отсекаются до, а не после.',
  },
]

export default function AudienceCards() {
  return (
    <Section id="audience" title="Кому подходит">
      <div className="grid grid--3">
        {segments.map((segment) => (
          <Card key={segment.title} as="article">
            <h3 className="audience__title">{segment.title}</h3>
            <p className="audience__text">{segment.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
