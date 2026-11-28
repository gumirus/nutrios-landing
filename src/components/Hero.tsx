import Button from './ui/Button'

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 id="hero-title">План питания, который учитывает твою жизнь</h1>
          <p className="hero__lead">
            NutriOS собирает план на неделю из твоих целей, ограничений и того,
            что уже есть дома. Не диета и не трекер — система, которая
            подстраивается.
          </p>
          <div className="hero__actions">
            <Button size="lg">Собрать свой план</Button>
            <a className="btn btn--ghost btn--lg" href="#how">
              Посмотреть, как это работает
            </a>
          </div>
          <p className="hero__note">
            10 минут на настройку · без медицинских обещаний
          </p>
          <p className="hero__safety">
            Образовательный инструмент. Не заменяет консультацию врача.
          </p>
        </div>
        <div
          className="hero__mockup"
          role="img"
          aria-label="Макет интерфейса NutriOS: план на неделю"
        />
      </div>
    </section>
  )
}
