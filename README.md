# DRIFT PRODUCTION — как запустить

Файлы: index.html (универсальная версия, сама подстраивается под ПК/телефон), pc.html (только ПК), mobile.html (только телефон), app.js, base.css, pc.css, mobile.css, config.js, logo.png, firestore.rules.
Совет: давайте людям ссылку на index.html (адрес сайта). pc.html и mobile.html нужны, если хотите принудительно открыть нужный вид.

## 1. Firebase (общая база, изменения видны всем сразу)
1. https://console.firebase.google.com -> Add project (Google Analytics можно выключить).
2. Build -> Firestore Database -> Create database (любой регион, режим production).
3. Вкладка Rules -> вставьте содержимое файла firestore.rules -> Publish.
4. Build -> Authentication -> Get started -> Sign-in method -> Email/Password -> Enable.
5. Вкладка Users -> Add user: почта admin@driftproduction.app, пароль 1_SALO_1 (это и есть ваш код админа; можно поменять на свой, минимум 6 символов).
6. Authentication -> Settings -> Authorized domains -> добавьте ваш-логин.github.io
7. Project settings (шестерёнка) -> Your apps -> значок </> (Web) -> зарегистрируйте -> скопируйте firebaseConfig в config.js.
Фото хранятся прямо в базе (сжимаются автоматически), поэтому Firebase Storage не нужен.

## 2. GitHub Pages
1. github.com -> New repository (Public), например drift-production.
2. Add file -> Upload files -> загрузите ВСЕ файлы из этой папки (не саму папку) -> Commit.
3. Settings -> Pages -> Deploy from a branch -> main / (root) -> Save.
4. Через 1-2 минуты сайт на https://ваш-логин.github.io/drift-production/

## 3. Как пользоваться
Шестерёнка -> Режим админа -> код. Всё, что добавите, сразу появляется у всех, кто открыл сайт.
Установка как приложение: Chrome/Edge на ПК -> значок установки в адресной строке; Android -> меню ⋮ -> Добавить на главный экран.
