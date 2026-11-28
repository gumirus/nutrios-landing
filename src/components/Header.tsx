export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-header__logo" href="#hero">
          NutriOS
        </a>
        <nav aria-label="Основная навигация">
          <a className="site-header__link" href="#how">
            Как это работает
          </a>
        </nav>
      </div>
    </header>
  )
}
