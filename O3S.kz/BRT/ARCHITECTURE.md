# ARCHITECTURE — подстраницы otri.kz: «Дианел-5122» и OTRI meditation

Версия: v0 (бета) · 2026-11-29 · стек выбран владельцем ранее (существующий сайт), Firebase не используется.

## Ответы на 8 вопросов

| Вопрос | Ответ |
|---|---|
| Пользователи | Посетители сайта otri.kz, без входа |
| Данные | Не хранятся. Заявка собирается в браузере и открывается сообщением в WhatsApp |
| Вход по логину | Не нужен |
| Оплата | Не нужна, «Цена по запросу» |
| Бюджет | 0 ₸ сверх текущего хостинга |
| Что уже есть | Сайт otri.kz на hoster.kz, копия на GitHub Pages (alexk1mkz/vibe, main, папка O3S.kz) |
| Откуда данные | Тексты и характеристики — с nelian.ru (Дианел, с разрешения) и вручную; фото — nelian.ru, временно brainpatch.ai |
| Кому нужны данные | Отделу продаж (заявки в WhatsApp +7 747 226 85 39) |

## На чём собрано

| Что | Чем |
|---|---|
| Страницы | Статичные `*.dc.html` (шаблон `<x-dc>` + класс `DCLogic`, рендер `support.js` + React из `vendor/`) |
| Сборка | `_build/build_prod.py`: SEO-`<head>`, снимок контента, `_prerender/*--kz.html`, `sitemap.xml`, `i18n-kz.js` |
| Казахская версия | `_build/kz_dict.py` → `i18n-kz.js`, `?lang=kz`, `.htaccess` |
| Превью ссылок | `img/og/og-brt.jpg` 1200×630 |
| Заявки | Своя форма на каждой странице → `wa.me/77472268539?text=…` (общий `lead-form.dc.html` заточен под стерилизаторы и рециркуляторы, поэтому не трогали) |
| Размещение | hoster.kz (otri.kz, Plesk `pkz55.hoster.kz`, папка `httpdocs`) и GitHub Pages |
| Выкладка | Автоматически: push в `main` с изменениями в `O3S.kz/**` → `.github/workflows/otri-deploy.yml` → lftp по FTPS в `httpdocs` (учётка Plesk `otri_deploy`, секреты `OTRI_FTP_USERNAME` / `OTRI_FTP_PASSWORD`) → проверка https://otri.kz/ и `/brt.dc.html`. Не выкладываются: `BRT/`, `_build/`, `_ds/`, `Контент/`, `uploads/`, `CLAUDE.md`, ТЗ. При `data-temp-photo` на странице выкладка останавливается. Лишние файлы на сервере не удаляются. Ручной запуск: Actions → «otri.kz → Hoster.kz» → Run workflow |

**Стоимость: 0 ₸ в месяц сверх текущего хостинга.**

## Статус страниц

2026-11-30: «Дианел-5122» переименована в **OTRI BRT** (`brt.dc.html`, фото `img/brt/otri-brt-*.webp`, превью `og-brt.jpg`). Старые файлы удаляются с хостинга по списку `_build/deploy-delete.txt`. На 4 оставшихся фото есть водяной знак www.nelian.ru — нужны фото без него.

Обе страницы **на внутреннем согласовании** (2026-11-30): открываются только по прямой ссылке, в меню и подвале их нет, в `sitemap.xml` нет, `noindex, nofollow`. Список таких страниц — `HIDDEN` в `_build/build_prod.py`. Чтобы выпустить: убрать ключ из `HIDDEN`, вернуть пункты в `header.dc.html` (массив `NAV`) и `footer.dc.html`, пересобрать и сделать push.

## Файлы

| Файл | Что |
|---|---|
| `brt.dc.html` | Страница «Дианел-5122», в меню и подвале |
| `meditation.dc.html` | Страница OTRI meditation, в меню, подвале, сборке и sitemap |
| `img/brt/*.webp` | 15 фото «Дианел» (nelian.ru, с водяным знаком) |
| `img/meditation/meditation-*.webp` | 3 фото, сгенерированы в Google Flow (Nano Banana), без логотипов |
| `img/og/og-brt.jpg` | Превью ссылок |
| `header.dc.html`, `footer.dc.html` | Пункт «Дианел-5122» / «Комплекс Дианел-5122» |
| `_build/build_prod.py`, `_build/kz_dict.py`, `.htaccess` | Регистрация страницы `brt`, KZ-переводы и мета |
| `BRT/` | DESIGN.md, ARCHITECTURE.md, SECURITY.md, BUSINESS-ARCHITECTURE.md, `.claude/launch.json` (локальный сервер) |

## Локальный запуск

```
python -m http.server 8790 --directory F:/github/vibe/O3S.kz
```
Открыть http://localhost:8790/brt.dc.html и http://localhost:8790/meditation.dc.html

Сборка на Windows (нужны `pip install playwright` и Chromium из ms-playwright):
```
$env:CHROME = "$env:LOCALAPPDATA\ms-playwright\chromium-1255\chrome-win64\chrome.exe"
python _build/build_prod.py .
```

## План сборки

- [x] Часть 1. Фото «Дианел» и каркас страницы
- [x] Часть 2. Наполнение «Дианел»: описание, характеристики, комплект, обучение, документы, форма
- [x] Часть 3. Страница OTRI meditation; фото сгенерированы в Google Flow, страница выложена 2026-11-30
- [x] Часть 4. Меню, подвал, KZ-перевод «Дианел», SEO и превью, пересборка

## Как выпустить OTRI meditation

1. Заменить файлы `img/meditation/temp-bp-*.webp` своими фото, убрать `data-temp-photo` и комментарий-черновик.
2. Сверить тексты о принципе работы, сеансе, гарантии с реальной гарнитурой.
3. Добавить фразы страницы в `_build/kz_dict.py`.
4. Добавить `page('meditation', …)` в `_build/build_prod.py`, `meditation` в правило `.htaccess`, OG-картинку `img/og/og-meditation.jpg`.
5. Пункт в `header.dc.html` и `footer.dc.html`, затем `python _build/build_prod.py .`

## Модель данных

Базы нет. Единственная «сущность» — заявка, она нигде не сохраняется на сайте:

| Поле | Тип | Откуда | Кто вносит |
|---|---|---|---|
| Тема | строка | Задаётся страницей («комплекс Дианел-5122, узнать цену» / «OTRI meditation, узнать цену») | Сайт |
| Имя | строка ≤ 80 | Форма | Посетитель |
| Телефон | строка `+7 XXX XXX XX XX` | Форма, маска | Посетитель |
| Клиника / город | строка ≤ 120, необязательно | Форма | Посетитель |
| Язык | RU / KZ | Адрес страницы | Сайт |

Заявка уходит в WhatsApp +7 747 226 85 39. Ключа связи с внешними системами нет (CRM не используется). Событие `form_submit` пишется в `dataLayer`, если подключена аналитика.

## Не делали в первой версии

- Генерацию фото в Google Flow (нужен вход в Google).
- KZ-перевод страницы OTRI meditation (делается вместе с её выпуском).
- Отзывы с brainpatch.ai (это отзывы о чужом устройстве).
- Цены (`CONFIG.showPrices = false`).
