import { faqItems } from '../data/faq'
import Section from './ui/Section'

export default function Faq() {
  return (
    <Section id="faq" title="Вопросы">
      <div className="faq">
        {faqItems.map((item) => (
          <details className="faq__item" key={item.question}>
            <summary className="faq__question">{item.question}</summary>
            <p className="faq__answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
