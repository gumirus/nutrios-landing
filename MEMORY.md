# MEMORY.md — память проекта ai-site

Правило: дополнять в конце разделов, не переписывать с нуля. Каждая запись с датой и фактом.

## Решения и договорённости
- 2026-11-28: структура проекта: AGENTS.md (правила), MEMORY.md (память), journal/ (журнал).
- 2026-11-28: лимиты терминала: ≤120 с на команду, ≤200 строк вывода.
- 2026-11-28: отвечать по-русски, коротко; каждая правка — с фактом; неудача — «не смог» + причина.

## Проверенная среда
- macOS: Darwin 27.2.0 arm64, хост MacBook-Air-Ruslan.local.
- node v26.9.0; git 2.54.0 (Apple Git-157).
- DSH desktop, профиль desktop; bash работает; файловые инструменты работают (read/write/edit/grep/glob).
- 2026-11-28 19:08: `ssh -o BatchMode=yes -o ConnectTimeout=6 gumirus@192.168.0.214 'hostname; uptime'` → `ssh: connect to host 192.168.0.214 port 22: No route to host`, exit 255. Ключ не проверен — хост не отвечает.
- 2026-11-28 19:09: повтор той же ssh-команды — успех: `gumirus`, `up 10:23`, exit 0. Первый отказ был кратким; ключ работает.

## Грабли
- DSH-песочница workspace-write: запись вне workspace (например, ~/projects) блокируется, нужна разовая эскалация с подтверждением.
- В профиле desktop у bash-sandbox timeout по умолчанию был 60000 мс, а не 120000; подняли до 120000 и ограничили maxTimeoutMs.
- Вывод bash в DSH ограничивается байтами на поток (maxOutputBytes), а не строками; лимит 200 строк держим дисциплиной (`head -200`).
- SSH к домашнему серверу может разово ответить `No route to host`; повтор через минуту проходит (2026-11-28).

## Открытые вопросы
- 192.168.0.214: доступ работает; если снова `No route to host` — просто повторить (был один раз в 19:08).

## Настройки DSH
- 2026-11-28: профиль desktop, `~/.dsh/profiles/desktop/cordis.patch.yml`: `bash-sandbox` → `timeoutMs=120000`, `maxTimeoutMs=120000`, `maxOutputBytes=20000`; YAML провалидирован (5 записей).

## Каркас NutriOS (2026-11-28)
- 19:18: создан скелет landing: Vite 8.4.0, React 19.3.1, TS 5.9.3, @vitejs/plugin-react 6.3.0; файлы: package.json, vite.config.ts, tsconfig.json, index.html, src/main.tsx, src/App.tsx, src/styles/tokens.css, src/styles/base.css, .gitignore.
- `npm run build` (tsc --noEmit && vite build) → exit 0; dist: 219.10 kB JS (68.57 kB gzip), 1.31 kB CSS.
- `vite preview` на 127.0.0.1:4173 → HTTP 200, #root пустой (скелет без секций).
- npm cache в ~/.npm даёт EPERM (root-owned) — ставим с `--cache ./.npm-cache`; vite preview/dev пишет node_modules/.vite-temp, при workspace-write нужна разовая эскалация.
- 19:2x: EPERM в ~/.npm — это блокировка песочницы workspace-write, а не права: под эскалацией `npm view react` со стандартным кэшем → `19.3.1`, exit 0; файлов не под gumirus в ~/.npm нет. `./.npm-cache` удалён, кэш снова стандартный.
- 19:40: Part 3 AppShellPreview: дни — tablist/tab/tabpanel (roving tabindex, стрелки/Home/End), замена блюд Map<`${day}:${slot}`, index>, режимы cheaper/faster/more-varied на useState; в demo.ts добавлено поле cost (для «Дешевле»); интерактив проверен jsdom-тестом (22 PASS, затем тест и jsdom удалены); build exit 0, JS 233.59 kB / 73.43 kB gzip.
- 19:47: все 10 секций в App.tsx в порядке спеки; build exit 0, JS 237.75 kB / 74.49 kB gzip, CSS 10.33 kB / 2.43 kB gzip; safety-дисклеймер дословно; FAQ на native details/summary без обработчиков. Запрещённые §9 слова присутствуют по текстам §3.1/§3.7/§3.8 (диет×2, лечен×2, диагноз×2, похуден×1) — конфликт спеки, не решён.
- 19:58: Part 5: README.md; Lighthouse mobile 100/100/100/100 (Perf/A11y/BP/SEO), LCP 0.8s, CLS 0; favicon.svg убрал 404; найден и исправлен баг: CSS `.bar` не совпадал с классом `.app-shell__bar`, из-за чего нижняя полоса не была flex; теперь 3 кнопки в одну строку (92 px каждая на 375).
- 20:20: дефект «1. 1» в #how не воспроизвёлся ни локально, ни на vercel-деплое (list-style-type none, innerText «1 Настройка»); добавлены role="list" и padding-left:0; deployed-сборка не обновлена (нет команды деплоя).
