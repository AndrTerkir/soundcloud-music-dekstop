# ❓ FAQ - Часто задаваемые вопросы

## Установка и настройка

### Q: Как получить SoundCloud API ключ?

**A:** 
1. Перейди на [SoundCloud Developers](https://soundcloud.com/you/apps)
2. Войди в свой аккаунт SoundCloud
3. Нажми "Register a new app"
4. Заполни форму:
   - App Name: SoundCloud Desktop (или любое другое)
   - Description: Desktop client for SoundCloud
   - Website: твой сайт (можно оставить пустым)
5. После создания скопируй `Client ID`
6. Вставь его в `renderer.js`:
   ```javascript
   const SOUNDCLOUD_CLIENT_ID = 'твой_client_id';
   ```

### Q: Как настроить Discord Rich Presence?

**A:**
1. Перейди на [Discord Developer Portal](https://discord.com/developers/applications)
2. Войди в Discord аккаунт
3. Нажми "New Application"
4. Дай название приложению: "SoundCloud Desktop"
5. Скопируй `Application ID` из General Information
6. Вставь его в `main.js`:
   ```javascript
   const clientId = 'твой_application_id';
   ```

**Для иконок в Rich Presence:**
1. Перейди в Rich Presence → Art Assets
2. Загрузи изображения с названиями:
   - `soundcloud_logo` - основная иконка (512x512px)
   - `play` - иконка воспроизведения (256x256px)
   - `pause` - иконка паузы (256x256px)

### Q: Нужен ли мне аккаунт SoundCloud?

**A:** Нет, для базового использования аккаунт не требуется. Но для доступа к лайкам, плейлистам и библиотеке понадобится авторизация.

## Проблемы и решения

### Q: Приложение не запускается

**A:** Проверь:
1. Установлен ли Node.js (версия 16 или выше)
2. Установлены ли зависимости: `npm install`
3. Нет ли ошибок в консоли
4. Достаточно ли прав на запуск
5. Не блокирует ли антивирус

**Решение для Windows:**
```bash
# Запусти PowerShell как администратор
Set-ExecutionPolicy RemoteSigned
npm install
npm start
```

### Q: Discord RPC не работает

**A:** Возможные причины:
1. **Discord не запущен** - запусти Discord перед приложением
2. **Неправильный Client ID** - проверь ID в `main.js`
3. **Discord не обновлен** - обнови до последней версии
4. **Настройки активности** - в Discord: Settings → Activity Status → Display current activity (должно быть включено)

### Q: Не воспроизводится музыка

**A:** Это нормально для демо версии! 

**Причины:**
- Не настроен SoundCloud Client ID
- Используются mock данные
- Трек недоступен для стриминга

**Решение:**
1. Получи валидный SoundCloud Client ID
2. Настрой его в `renderer.js`
3. Перезапусти приложение

### Q: Ошибка "Cannot find module 'discord-rpc'"

**A:**
```bash
npm install discord-rpc --save
```

### Q: Ошибка "Cannot find module 'electron-store'"

**A:**
```bash
npm install electron-store --save
```

## Функциональность

### Q: Как искать музыку?

**A:** 
1. Используй поисковую строку вверху
2. Начни вводить название трека или артиста
3. Результаты обновятся автоматически (debounce 500ms)

### Q: Как добавить трек в избранное?

**A:** 
1. Начни воспроизведение трека
2. Нажми на кнопку ❤️ рядом с названием трека в плеере
3. Трек сохранится в разделе "Likes"

### Q: Поддерживаются ли плейлисты?

**A:** Да, но для этого нужна авторизация через SoundCloud OAuth. В текущей версии это базовый функционал.

### Q: Работают ли медиа-клавиши?

**A:** Да! Поддерживаются:
- Play/Pause
- Next Track
- Previous Track
- Stop

Включены по умолчанию, можно отключить в `config.js`:
```javascript
features: {
    mediaKeys: false
}
```

### Q: Можно ли минимизировать в трей?

**A:** Да, измени в `config.js`:
```javascript
features: {
    trayIcon: true
}
```

Затем используй `main-enhanced.js` вместо `main.js` в `package.json`.

### Q: Как настроить горячие клавиши?

**A:** Доступные горячие клавиши:
- `Space` - Play/Pause
- `→` - Следующий трек
- `←` - Предыдущий трек
- `↑` - Громкость +
- `↓` - Громкость -

Добавить кастомные клавиши можно в `main.js` через `globalShortcut.register()`.

## Производительность

### Q: Почему приложение использует много памяти?

**A:** Это особенность Electron приложений. Но можно оптимизировать:
1. Закрой DevTools если открыты
2. Очисти кеш: удали папку кеша из AppData
3. Ограничь количество треков в памяти в `config.js`

### Q: Как уменьшить использование CPU?

**A:** 
1. Отключи анимации в `config.js`:
   ```javascript
   animations: {
       enabled: false
   }
   ```
2. Уменьши обновления RPC:
   ```javascript
   updateInterval: 30000 // 30 секунд
   ```

### Q: Можно ли уменьшить размер приложения?

**A:** Да, при сборке используй:
```bash
npm run build -- --config.compression=maximum
```

Также смотри `DEPLOYMENT.md` для дополнительных оптимизаций.

## Разработка

### Q: Как включить Developer Tools?

**A:** 
```bash
# Установи переменную окружения
export NODE_ENV=development  # macOS/Linux
set NODE_ENV=development     # Windows

npm start
```

Или нажми `Ctrl+Shift+I` (Windows/Linux) или `Cmd+Option+I` (macOS).

### Q: Как добавить новую функцию?

**A:** Примеры:

**Добавление секции в сайдбар:**
```javascript
// В index.html
<a href="#" class="nav-item" data-view="new-section">
    <svg>...</svg>
    <span>New Section</span>
</a>

// В renderer.js
document.getElementById('new-section-view').innerHTML = '...';
```

**Добавление нового API endpoint:**
```javascript
async function getNewData() {
    const response = await fetch(
        `https://api.soundcloud.com/endpoint?client_id=${SOUNDCLOUD_CLIENT_ID}`
    );
    return await response.json();
}
```

### Q: Как протестировать Discord RPC локально?

**A:**
1. Создай тестовое Discord приложение
2. Используй Discord Client для тестирования
3. Проверь присутствие в профиле Discord
4. Логи в консоли покажут статус подключения

### Q: Как добавить поддержку нового языка?

**A:** Создай файл локализации:
```javascript
// locales/ru.json
{
    "search": "Поиск",
    "discover": "Открыть",
    "library": "Библиотека"
}

// Загрузи в renderer.js
const i18n = require('./locales/ru.json');
```

## Обновления и поддержка

### Q: Как обновить приложение?

**A:** 
1. Скачай новую версию с GitHub Releases
2. Установи поверх старой версии
3. Или используй встроенные автообновления (если настроены)

### Q: Где сообщить о баге?

**A:** 
1. GitHub Issues: создай новый issue
2. Опиши проблему подробно
3. Приложи скриншоты/логи
4. Укажи версию ОС и приложения

### Q: Как предложить новую функцию?

**A:**
1. Проверь, нет ли уже такого предложения в Issues
2. Создай новый issue с тегом [Feature Request]
3. Опиши зачем нужна функция
4. Предложи возможную реализацию

### Q: Приложение открытое?

**A:** Да! Исходный код доступен, ты можешь:
- Форкнуть репозиторий
- Внести изменения
- Создать Pull Request
- Использовать в своих проектах (MIT License)

## Другое

### Q: Безопасно ли использовать?

**A:** Да, приложение:
- Не собирает личные данные
- Не отправляет данные на сторонние серверы
- Использует официальные API
- Открытый исходный код

### Q: Можно ли использовать коммерчески?

**A:** Да, MIT License позволяет коммерческое использование.

### Q: Работает ли оффлайн?

**A:** Частично:
- Основной интерфейс работает
- Кешированные треки доступны
- Новые треки требуют интернет
- Discord RPC требует подключение

### Q: Поддерживаются ли другие стриминговые сервисы?

**A:** Сейчас только SoundCloud. Но архитектура позволяет добавить:
- Spotify
- Apple Music
- YouTube Music
- И другие через плагины

### Q: Сколько весит приложение?

**A:** 
- Установщик: 80-140 MB (зависит от платформы)
- После установки: 150-200 MB
- Оперативная память: 100-300 MB при работе

### Q: Какие требования к системе?

**A:**

**Минимальные:**
- RAM: 4GB
- CPU: Intel Core i3 / AMD equivalent
- Место: 500MB свободного
- Интернет: для стриминга

**Рекомендуемые:**
- RAM: 8GB
- CPU: Intel Core i5 / AMD equivalent
- SSD для быстрой загрузки

---

Не нашел ответ? Создай issue на GitHub! 🚀
