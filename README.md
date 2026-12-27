# Slovo

PWA для запам'ятовування англійських слів. Чистий HTML, CSS і JavaScript, без збірки.

- `index.html`: увесь застосунок
- `words.json`: список слів A1–C2 для підказок, формат `слово|частина мови:рівень,…|інші написання`
- `sw.js`: офлайн-кеш. **Збільшуй `VERSION` при кожній зміні будь-якого файлу.**

Слова й прогрес зберігаються в `localStorage` (ключ `slovo:data:v1`) лише на пристрої. Резервна копія: Налаштування → Експорт.

## Запуск
GitHub → Settings → Pages → Deploy from a branch → `main` / root. На Android: Chrome → меню → «Встановити застосунок».

## Джерела
- The CEFR-J Wordlist Version 1.5. Compiled by Yukio Tono, Tokyo University of Foreign Studies. http://www.cefr-j.org/download.html (рівні A1–B2)
- Octanove Vocabulary Profile C1/C2 (ver 1.0), Octanove Labs, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (рівні C1–C2)
- Обидва списки взято з https://github.com/openlanguageprofiles/olp-en-cefrj. Зміни: рядки з однаковим словом об'єднано, поля скорочено. `words.json` поширюється на умовах CC BY-SA 4.0.
- Переклад: MyMemory. Транскрипція, озвучка, визначення та приклади: dictionaryapi.dev (дані Wiktionary, CC BY-SA).
