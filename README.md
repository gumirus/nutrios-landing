# NutriOS — лендинг

React 19 + Vite 8 + TypeScript, без UI-библиотек, без бэкенда. Одна статичная страница: 10 секций, интерактивный макет недели, FAQ на нативных `<details>`.

## Запуск

Нужен Node.js 22.12+ (проверено на 26.9.0).

```bash
npm i
npm run dev      # http://localhost:5173
npm run build    # tsc --noEmit && vite build → dist/
npm run preview  # локальный просмотр сборки
```

## Структура src/

```
src/
  main.tsx              точка входа, подключение стилей
  App.tsx               порядок секций страницы
  components/
    Header.tsx          логотип + якорь на #how
    Hero.tsx            оффер, кнопки, плашка, safety-строка, контейнер под мокап
    ProblemCards.tsx    3 сцены «проблема не в силе воли»
    HowItWorks.tsx      4 шага
    FeatureGrid.tsx     6 карточек возможностей
    AppShellPreview.tsx интерактивный макет: дни-табы, замена блюд, 3 режима
    AudienceCards.tsx   3 сегмента
    SafetyBlock.tsx     4 ограничения + дисклеймер
    Faq.tsx             5 вопросов на <details>
    CtaBlock.tsx        финальный призыв
    Footer.tsx          дисклеймер + 2 ссылки-заглушки
    ui/                 Button, Card, Section, Badge
  data/
    demo.ts             дни, блюда, альтернативы, cost, «что есть дома», покупки, режимы
    faq.ts              вопросы и ответы FAQ
  styles/
    tokens.css          цвета/радиусы/отступы/шрифт — единственный источник значений
    base.css            reset, типографика, .container, :focus-visible
    layout.css          секции, сетки, app-shell, стили компонентов
```

## Где менять тексты

- Тексты секций — в соответствующих `src/components/*.tsx` (каждая секция — свой файл, тексты лежат рядом с разметкой).
- Данные макета (дни, блюда, цены, покупки) — `src/data/demo.ts`; FAQ — `src/data/faq.ts`.
- Цвета и отступы — только `src/styles/tokens.css`; в компонентах значения не хардкодить.
- `<title>`/`meta description` — `index.html`.

## Проверки (28.11.2026)

- `npm run build` — 35 модулей, exit 0, `any` в `src/` нет.
- Lighthouse mobile на собранной версии: Performance 100, Accessibility 100, Best Practices 100, SEO 100; FCP/LCP 0.8 s, TBT 0 ms, CLS 0.
- Бандл: JS 74.49 kB gzip, CSS 2.46 kB gzip (бюджет 150 kB).
- 375 / 768 / 1440 px: `scrollWidth` равен ширине viewport, горизонтального скролла нет.

## Известные ограничения

1. **CTA без формы.** Обе кнопки «Собрать свой план» (hero и финальный блок) — `<button>` без обработчика: формы после клика (§4.2) в этой итерации нет. Это осознанный пропуск, не баг случайный.
2. **Переключатель недели косметический.** «Эта неделя / Следующая» меняет только `aria-pressed`; отдельного плана на следующую неделю в данных нет.
3. **Режимы на телефоне.** На ≤768 px три кнопки режимов укладываются в одну строку за счёт шрифта 12 px и уменьшенных отступов; `flex-wrap` оставлен на случай переноса (доли равные).
4. **Демо-данные статичны.** «Заменить», смена дня и режимы живут в `useState`; перезагрузка страницы сбрасывает изменения, сеть не используется.
5. **Ссылки футера** — заглушки `href="#"`.
6. **Тёмной темы нет** — в этой итерации не требуется.
7. **Запрещённые §9 слова** встречаются в дословных текстах §3.1/§3.7/§3.8 («Не диета», «лечебные диеты», «похудение», «лечение», «диагнозы»). Это конфликт спеки, требует решения на приёмке.

## Публикация

Сайт: https://nutrios-landing-topaz.vercel.app/
Репозиторий: https://github.com/gumirus/nutrios-landing

Деплой автоматический: пуш в ветку `main` -> Vercel собирает `npm run build` -> сайт обновляется.
База сборки на Vercel корневая (`/`), переменную `VITE_BASE` там не задавать.
Локально база по умолчанию тоже `/`; переменная нужна только если собирать для подпапки.

## Аналитика (не подключена — нужен аккаунт)

Готовых сниппетов два, оба ставятся одной строкой в `index.html` перед `</body>`.

**GoatCounter** (бесплатно для некоммерческих, без куки):
```
<script data-goatcounter="https://<ваш-поддомен>.goatcounter.com/count"
        async src="//gc.zgo.at/count.js"></script>
```

**Яндекс Метрика** (бесплатно, счётчик создаётся в личном кабинете):
```
<script>
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date(); for (var j=0;j<document.scripts.length;j++) {if (document.scripts[j].src===r) {return;}}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
  (window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");
  ym(<НОМЕР_СЧЁТЧИКА>,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true});
</script>
```

После вставки: пересобрать с `VITE_BASE`, выложить `dist/` в `gh-pages`, проверить в панели счётчика, что визит пришёл.
