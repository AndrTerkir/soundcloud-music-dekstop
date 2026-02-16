#!/bin/bash

echo "=================================="
echo "SoundCloud Desktop Installer"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Installation complete!"
    echo ""
    echo "=================================="
    echo "⚠️  ВАЖНО: Настройка API ключей"
    echo "=================================="
    echo ""
    echo "1. SoundCloud API:"
    echo "   - Зарегистрируйся на https://soundcloud.com/you/apps"
    echo "   - Получи Client ID"
    echo "   - Открой renderer.js и замени YOUR_SOUNDCLOUD_CLIENT_ID"
    echo ""
    echo "2. Discord RPC:"
    echo "   - Создай приложение на https://discord.com/developers/applications"
    echo "   - Получи Application ID"
    echo "   - Открой main.js и замени YOUR_DISCORD_CLIENT_ID"
    echo ""
    echo "=================================="
    echo "🚀 Запуск приложения"
    echo "=================================="
    echo ""
    echo "Для запуска в режиме разработки:"
    echo "  npm start"
    echo ""
    echo "Для сборки приложения:"
    echo "  npm run build-win   (Windows)"
    echo "  npm run build-mac   (macOS)"
    echo "  npm run build-linux (Linux)"
    echo ""
else
    echo ""
    echo "❌ Ошибка установки!"
    echo "Попробуй запустить 'npm install' вручную"
    exit 1
fi
