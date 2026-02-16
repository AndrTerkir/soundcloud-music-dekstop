# 🚀 Руководство по деплою SoundCloud Desktop

## Подготовка к релизу

### 1. Настройка иконок приложения

#### Windows (.ico)
```bash
# Создай иконку размером 256x256px
# Конвертируй в .ico формат
# Сохрани как assets/icon.ico
```

#### macOS (.icns)
```bash
# Создай иконки различных размеров:
# 16x16, 32x32, 64x64, 128x128, 256x256, 512x512, 1024x1024
# Конвертируй в .icns формат
# Сохрани как assets/icon.icns
```

#### Linux (.png)
```bash
# Создай иконку 512x512px
# Сохрани как assets/icon.png
```

### 2. Настройка API ключей

Создай файл `.env` в корне проекта:

```env
SOUNDCLOUD_CLIENT_ID=твой_soundcloud_client_id
DISCORD_CLIENT_ID=твой_discord_client_id
```

Или замени значения напрямую в файлах:
- `renderer.js` - SoundCloud Client ID
- `main.js` или `config.js` - Discord Client ID

### 3. Проверка зависимостей

```bash
npm install
npm audit fix
```

## Сборка для разных платформ

### Windows

```bash
# Сборка установщика
npm run build-win

# Результат: dist/SoundCloud Desktop Setup.exe
```

**Требования:**
- Windows 7 или выше
- 64-bit архитектура

**Размер:** ~80-120 MB

### macOS

```bash
# Сборка DMG образа
npm run build-mac

# Результат: dist/SoundCloud Desktop.dmg
```

**Требования:**
- macOS 10.13 или выше
- Intel или Apple Silicon (M1/M2)

**Размер:** ~100-140 MB

**Подписание приложения (опционально):**
```bash
# Для распространения через Mac App Store
export CSC_LINK=path/to/certificate.p12
export CSC_KEY_PASSWORD=certificate_password
npm run build-mac
```

### Linux

```bash
# Сборка AppImage
npm run build-linux

# Результат: dist/SoundCloud Desktop.AppImage
```

**Требования:**
- Ubuntu 16.04 или выше (или эквивалент)
- 64-bit архитектура

**Размер:** ~90-130 MB

## Дополнительные форматы сборки

### Portable версия (Windows)

Измени `package.json`:

```json
"build": {
  "win": {
    "target": ["portable", "nsis"]
  }
}
```

### DEB пакет (Linux)

```json
"build": {
  "linux": {
    "target": ["AppImage", "deb"]
  }
}
```

### RPM пакет (Linux)

```json
"build": {
  "linux": {
    "target": ["AppImage", "rpm"]
  }
}
```

## Оптимизация размера

### 1. Включи asar архив

В `package.json`:

```json
"build": {
  "asar": true
}
```

### 2. Исключи ненужные файлы

```json
"build": {
  "files": [
    "**/*",
    "!**/*.md",
    "!**/node_modules/*/{CHANGELOG.md,README.md,README,readme.md,readme}",
    "!**/node_modules/.bin"
  ]
}
```

### 3. Сжатие

```json
"build": {
  "compression": "maximum"
}
```

## Автообновления

### Настройка update сервера

```javascript
// В main.js добавь:
const { autoUpdater } = require('electron-updater');

autoUpdater.checkForUpdatesAndNotify();

autoUpdater.on('update-available', () => {
  console.log('Update available!');
});

autoUpdater.on('update-downloaded', () => {
  autoUpdater.quitAndInstall();
});
```

### Конфигурация в package.json

```json
"build": {
  "publish": {
    "provider": "github",
    "owner": "твой_username",
    "repo": "soundcloud-desktop"
  }
}
```

## Публикация

### GitHub Releases

```bash
# Установи release утилиту
npm install -g electron-builder

# Создай релиз
GH_TOKEN=твой_github_token npm run build -- --publish always
```

### Electron Forge (альтернатива)

```bash
# Установи Forge
npm install --save-dev @electron-forge/cli
npx electron-forge import

# Публикация
npm run publish
```

## Тестирование релиза

### Чек-лист перед релизом

- [ ] Все API ключи настроены
- [ ] Иконки добавлены для всех платформ
- [ ] Приложение запускается без ошибок
- [ ] Discord RPC работает корректно
- [ ] Аудио воспроизводится
- [ ] Все окна открываются правильно
- [ ] Нет утечек памяти
- [ ] Размер файла оптимизирован

### Тестирование на разных ОС

#### Windows
```bash
# Запуск из установщика
./dist/SoundCloud Desktop Setup.exe

# Проверка:
# - Установка в Program Files
# - Создание ярлыка на рабочем столе
# - Запуск из меню Пуск
```

#### macOS
```bash
# Монтирование DMG
open dist/SoundCloud Desktop.dmg

# Проверка:
# - Drag & Drop в Applications
# - Запуск из Launchpad
# - Права доступа
```

#### Linux
```bash
# Сделай исполняемым
chmod +x dist/SoundCloud Desktop.AppImage

# Запуск
./dist/SoundCloud Desktop.AppImage

# Проверка:
# - Интеграция с системой
# - Иконка в меню приложений
```

## CI/CD автоматизация

### GitHub Actions

Создай `.github/workflows/build.yml`:

```yaml
name: Build and Release

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ${{ matrix.os }}
    
    strategy:
      matrix:
        os: [windows-latest, macos-latest, ubuntu-latest]
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: npm run build
      
      - name: Upload artifacts
        uses: actions/upload-artifact@v2
        with:
          name: ${{ matrix.os }}-build
          path: dist/*
```

## Распространение

### 1. GitHub Releases
- Создай релиз с тегом версии (например, v1.0.0)
- Загрузи собранные файлы
- Добавь описание изменений

### 2. Собственный сайт
- Создай страницу загрузки
- Добавь автоопределение ОС
- Предоставь прямые ссылки на скачивание

### 3. Package managers

#### Windows (Chocolatey)
```bash
choco install soundcloud-desktop
```

#### macOS (Homebrew)
```bash
brew install --cask soundcloud-desktop
```

#### Linux (Snap)
```bash
snap install soundcloud-desktop
```

## Мониторинг и аналитика

### Sentry для отслеживания ошибок

```bash
npm install @sentry/electron

# В main.js:
const Sentry = require('@sentry/electron');

Sentry.init({
  dsn: 'your-sentry-dsn'
});
```

### Google Analytics

```javascript
// В renderer.js:
const ua = require('universal-analytics');
const visitor = ua('UA-XXXXXXXX-X');

visitor.pageview('/').send();
visitor.event('Player', 'Play', 'Track Name').send();
```

## Советы по производительности

1. **Lazy Loading** - загружай треки по мере прокрутки
2. **Caching** - кешируй изображения и метаданные
3. **Memory Management** - очищай неиспользуемые ресурсы
4. **Debouncing** - используй debounce для поиска
5. **Web Workers** - используй для тяжелых вычислений

## Безопасность

1. **Не храни API ключи в коде** - используй переменные окружения
2. **Включи CSP** (Content Security Policy)
3. **Отключи node integration** где возможно
4. **Валидация пользовательского ввода**
5. **HTTPS для всех запросов**

---

Готово! Теперь твое приложение готово к релизу 🚀
