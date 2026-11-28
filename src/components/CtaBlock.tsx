import Button from './ui/Button'
import Section from './ui/Section'

export default function CtaBlock() {
  return (
    <Section id="cta" title="Собрать свой план — 10 минут">
      <div className="cta">
        <Button size="lg">Собрать свой план</Button>
        <p className="cta__note">
          Дальше — три вопроса: цель, ограничения, сколько времени готовить. План
          покажем сразу, без карты.
        </p>
      </div>
    </Section>
  )
}
