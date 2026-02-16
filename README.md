# SoundCloud Desktop

Полнофункциональное десктоп приложение SoundCloud с интеграцией Discord Rich Presence.

![SoundCloud Desktop](https://img.shields.io/badge/version-1.0.0-orange)
![Electron](https://img.shields.io/badge/Electron-28.0.0-blue)
![Discord RPC](https://img.shields.io/badge/Discord_RPC-4.0.1-purple)

## 🎵 Возможности

- **Современный интерфейс** в стиле Discord с темной темой
- **Discord Rich Presence** - отображение текущего трека в Discord профиле
- **Легковесность** - минимальное использование ресурсов компьютера
- **Поиск треков** в реальном времени
- **Управление плейлистами** и избранными треками
- **Кроссплатформенность** - работает на Windows, macOS и Linux

## 📋 Требования

- Node.js 16.x или выше
- npm или yarn
- Discord приложение (для Rich Presence)

## 🚀 Установка

### 1. Установка зависимостей

```bash
cd soundcloud-desktop
npm install
```

### 2. Настройка SoundCloud API

1. Зарегистрируй приложение на [SoundCloud Developers](https://soundcloud.com/you/apps)
2. Получи `Client ID`
3. В файле `renderer.js` замени `YOUR_SOUNDCLOUD_CLIENT_ID` на твой Client ID:

```javascript
const SOUNDCLOUD_CLIENT_ID = 'твой_client_id_здесь';
```

### 3. Настройка Discord RPC

1. Создай приложение на [Discord Developer Portal](https://discord.com/developers/applications)
2. Получи `Application ID`
3. В файле `main.js` замени `YOUR_DISCORD_CLIENT_ID` на твой Application ID:

```javascript
const clientId = 'твой_discord_client_id_здесь';
```

4. (Опционально) Добавь иконки для Rich Presence:
   - В настройках приложения Discord → Rich Presence → Art Assets
   - Загрузи изображения с названиями: `soundcloud_logo`, `play`, `pause`

## 🎮 Запуск

### Режим разработки

```bash
npm start
```

### Сборка приложения

Для Windows:
```bash
npm run build-win
```

Для macOS:
```bash
npm run build-mac
```

Для Linux:
```bash
npm run build-linux
```

Готовое приложение будет в папке `dist/`

## 🎯 Использование

### Основные функции

- **Поиск** - используй поисковую строку вверху для поиска треков
- **Воспроизведение** - кликни на трек чтобы начать воспроизведение
- **Навигация** - переключайся между разделами в боковой панели
- **Управление плеером** - используй кнопки внизу экрана

### Горячие клавиши

- `Space` - Play/Pause
- `→` - Следующий трек
- `←` - Предыдущий трек
- `↑` - Увеличить громкость
- `↓` - Уменьшить громкость

### Discord Rich Presence

Когда ты слушаешь музыку, в твоем Discord профиле автоматически отображается:
- Название трека
- Исполнитель
- Статус воспроизведения (Playing/Paused)
- Кнопка "Listen on SoundCloud" со ссылкой на трек

## 🛠 Структура проекта

```
soundcloud-desktop/
├── main.js           # Главный процесс Electron
├── renderer.js       # Рендер процесс (UI логика)
├── index.html        # HTML структура
├── styles.css        # Стили приложения
├── package.json      # Зависимости и скрипты
└── assets/           # Иконки и ресурсы
```

## 💡 Особенности реализации

### Производительность

- Использование Electron с оптимизацией для минимального потребления памяти
- Ленивая загрузка треков
- Эффективное управление DOM элементами
- CSS анимации вместо JavaScript где возможно

### Discord RPC

- Автоматическое подключение к Discord
- Обновление статуса в реальном времени
- Корректное отключение при закрытии приложения

### SoundCloud API

- Поддержка поиска треков
- Получение популярных треков
- Стриминг аудио (требует валидный API ключ)

## 🐛 Известные проблемы

- **Mock данные**: При первом запуске без настроенного API ключа используются демо-данные
- **Стриминг**: Для полноценного воспроизведения нужен валидный SoundCloud Client ID

## 📝 Заметки для разработки

### Добавление новых функций

1. **Плейлисты** - добавить сохранение в локальное хранилище
2. **История** - добавить историю прослушиваний
3. **Визуализатор** - добавить аудио визуализацию
4. **Эквалайзер** - добавить настройки звука

### API Endpoints

```javascript
// Поиск треков
GET https://api.soundcloud.com/tracks?q=query&client_id=YOUR_CLIENT_ID

// Получение трека
GET https://api.soundcloud.com/tracks/{id}?client_id=YOUR_CLIENT_ID

// Стрим трека
GET https://api.soundcloud.com/tracks/{id}/stream?client_id=YOUR_CLIENT_ID
```

## 🤝 Вклад

Если у тебя есть идеи или ты нашел баг, создавай issue или pull request!

## 📄 Лицензия

MIT License - используй свободно!

## 🔗 Полезные ссылки

- [SoundCloud API Documentation](https://developers.soundcloud.com/docs/api/guide)
- [Discord RPC Documentation](https://discord.com/developers/docs/rich-presence/how-to)
- [Electron Documentation](https://www.electronjs.org/docs)

---

Сделано с ❤️ для любителей музыки и Discord
