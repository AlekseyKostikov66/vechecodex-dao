# VECHECODEX DAO

**Децентрализованная автономная организация с непередаваемым токеном управления VECHE, построенная на Aragon OSx и развёрнутая на Arbitrum One.**

## 🏛️ Концепция

VECHECODEX DAO — это цифровая республика, где право голоса является неотчуждаемым правом каждого совершеннолетнего человека.

### Два типа токенов

<<<<<<< HEAD
| Актив | Тип | Назначение | Можно продать? |
|-------|-----|------------|----------------|
| **VECHE** | ERC-721 (Soulbound / ERC-6884) | Право голоса в управлении DAO | ❌ Нет |
| **ETH** | Нативная криптовалюта | Казна DAO, инвестиции, гранты | ✅ Да (нативно) |
| **KOP** | Off-chain поинты (репутация) | Геймификация, микро-вознаграждения | ❌ Нет |
=======
| Токен | Стандарт | Назначение | Можно продать? |
|-------|----------|------------|----------------|
| **VECHE** | ERC-721 (soulbound, ERC-6884) | Право голоса в управлении DAO | ❌ Нет |
| **ETH** | ERC-20 (в разработке) | Финансовый токен для бизнес-проектов | ✅ Да |
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465

### Свойства токена VECHE

- ✅ **Непродаваемый** — нельзя передать, продать или обменять
- ✅ **Несгораемый** — владелец не может уничтожить свой голос
- ✅ **Ненаследуемый** — привязан к конкретному адресу
- ✅ **Делегируемый** — право голоса можно передать доверенному лицу
- ✅ **Мгновенно отзываемый** — делегирование можно отозвать в любой момент

## 📁 Структура проекта

```
vechecodex-dao/
├── contracts/
<<<<<<< HEAD
│   ├── VecheToken.sol                      # Основной soulbound токен (ERC-6884)
│   ├── plugins/
│   │   └── VecheVotingPlugin.sol           # Кастомный плагин голосования для Aragon
│   └── verifiers/
│       ├── IVerifier.sol                   # Интерфейс верификатора
│       ├── GitcoinPassportVerifier.sol     # Верификатор Gitcoin Passport
│       ├── WorldIDVerifier.sol             # Верификатор World ID (ZK-proof)
│       └── WebOfTrustVerifier.sol          # Верификатор сети доверия
├── scripts/
│   ├── 01-deploy-verifiers.ts              # Деплой верификаторов
│   ├── 02-deploy-token.ts                  # Деплой токена VECHE
│   ├── 03-create-dao.ts                    # Создание DAO в Aragon
│   └── 04-setup-dao.ts                     # Настройка DAO
├── test/
│   └── VecheToken.test.ts                  # Тесты контракта
├── frontend/
│   ├── index.html                          # Главная страница
│   ├── dashboard.html                      # Личный кабинет
│   ├── voting.html                         # Страница голосования
│   └── verification.html                   # Страница верификации
├── legal/
│   ├── manifesto.txt                       # Манифест проекта
│   ├── manifesto.txt.ots                   # Сертификат OpenTimestamps (Bitcoin)
│   └── README-legal.md                     # Инструкция по проверке подлинности
├── hardhat.config.ts                       # Конфигурация Hardhat
├── package.json                            # Зависимости проекта
├── tsconfig.json                           # Конфигурация TypeScript
├── .env.example                            # Шаблон переменных окружения
├── .gitignore                              # Игнорируемые файлы
├── README.md                               # Документация (этот файл)
└── LICENSE                                 # Лицензия GPL-3.0

## 🛠️ Технологический стек

- **Solidity 0.8.26** — язык смарт-контрактов
- **Hardhat** — среда разработки и тестирования
=======
│   ├── VecheToken.sol                 # Основной soulbound токен
│   └── verifiers/
│       ├── IVerifier.sol              # Интерфейс верификатора
│       └── GitcoinPassportVerifier.sol # Верификатор Gitcoin Passport
├── scripts/
│   ├── 01-deploy-verifiers.ts         # Деплой верификаторов
│   ├── 02-deploy-token.ts             # Деплой токена VECHE
│   ├── 03-create-dao.ts               # Создание DAO в Aragon
│   └── 04-setup-dao.ts                # Настройка DAO
├── test/
│   └── VecheToken.test.ts             # Тесты контракта
├── hardhat.config.ts                  # Конфигурация Hardhat
├── package.json                       # Зависимости проекта
├── tsconfig.json                      # Конфигурация TypeScript
├── .env.example                       # Шаблон переменных окружения
├── .gitignore                         # Игнорируемые файлы
├── README.md                          # Документация (этот файл)
└── LICENSE                            # Лицензия GPL-3.0
```

## 🛠️ Технологический стек

- **Solidity 0.8.20** — язык смарт-контрактов
- **Hardhat** — среда разработки
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
- **Aragon OSx v1.3.0** — фреймворк для DAO
- **OpenZeppelin Contracts v5** — безопасные базовые контракты
- **Arbitrum One** — L2 сеть для низких комиссий
- **TypeScript** — скрипты и тесты
<<<<<<< HEAD
- **OpenTimestamps** — фиксация авторства в блокчейне Bitcoin
=======
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465

## 🚀 Быстрый старт

### 1. Клонирование и установка

```bash
git clone https://github.com/your-org/vechecodex-dao.git
cd vechecodex-dao
npm install
```

### 2. Настройка окружения

```bash
cp .env.example .env
```

Отредактируйте `.env`:
- `PRIVATE_KEY` — приватный ключ кошелька деплоера
- `ARBISCAN_API_KEY` — ключ API для верификации контрактов

### 3. Компиляция

```bash
npm run compile
```

### 4. Тестирование

```bash
npm run test
```

## 📦 Развёртывание

### Тестовая сеть (Arbitrum Sepolia)

Получите тестовые ETH: https://faucet.quicknode.com/arbitrum/sepolia

```bash
# 1. Деплой верификаторов
npm run deploy:verifiers:sepolia

# 2. Деплой токена VECHE
npm run deploy:token:sepolia

# 3. Создание DAO в Aragon
npm run deploy:dao:sepolia

# 4. Настройка DAO (добавление верификаторов)
npm run setup:sepolia
```

### Основная сеть (Arbitrum One)

⚠️ **Внимание**: требует реальных ETH для оплаты газа (~$5-20).

```bash
npm run deploy:verifiers:mainnet
npm run deploy:token:mainnet
npm run deploy:dao:mainnet
npm run setup:mainnet
```

### Верификация контрактов на Arbiscan

```bash
npx hardhat verify --network arbitrum <CONTRACT_ADDRESS>
```

## 🌐 Домен VECHECODEX

После деплоя зарегистрируйте домены:

1. **`vechecodex.eth`** — основной бренд (через [app.ens.domains](https://app.ens.domains))
2. **`vechecodex.dao.eth`** — технический адрес DAO (регистрируется автоматически при создании DAO через Aragon)

<<<<<<< HEAD
##📜 Манифест и авторство

Манифест проекта зафиксирован в блокчейне Bitcoin через OpenTimestamps и распространяется под лицензией Creative Commons BY-SA 4.0.

📄 Манифест: legal/manifesto.txt
🔐 Сертификат OpenTimestamps: legal/manifesto.txt.ots
📋 Инструкция по проверке: legal/README-legal.md
🌐 Онлайн-версия: https://alekseykostikov66.github.io/vechecodex-dao/

=======
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
## 🔐 Безопасность

- Перед mainnet деплоем **обязательно проведите аудит** смарт-контрактов
- Используйте мультисиг (Gnosis Safe) для управления DAO
- Проверьте актуальность адресов Aragon OSx на https://devs.aragon.org/docs/osx/deployments/
- Храните приватные ключи в аппаратных кошельках
<<<<<<< HEAD
- Никогда не коммитьте файл .env в репозиторий
=======
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465

## 📊 Адреса контрактов

После деплоя заполните таблицу:

| Контракт | Arbitrum Sepolia | Arbitrum One |
|----------|------------------|--------------|
| GitcoinPassportVerifier | `TBD` | `TBD` |
<<<<<<< HEAD
| WorldIDVerifier | `TBD` | `TBD` |
| WebOfTrustVerifier | `TBD` | `TBD` |
=======
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
| VecheToken | `TBD` | `TBD` |
| DAO (Aragon) | `TBD` | `TBD` |

## 🗺️ Дорожная карта

<<<<<<< HEAD
✅ Завершено

Ядро: VecheToken (ERC-6884 soulbound)
Верификатор Gitcoin Passport, World ID, Web of Trust
Voting Plugin для Aragon (VecheVotingPlugin.sol)
Интеграция с Aragon OSx и настройка Hardhat (Solidity 0.8.26, Cancun)
Манифест проекта с фиксацией в Bitcoin (OpenTimestamps)
Лицензирование (GPL-3.0 + CC BY-SA 4.0)
Базовый Frontend (HTML/CSS/JS) и GitHub Pages
Упрощение архитектуры (казна в ETH вместо кастомного токена)

🔄 В разработке

Интеграция фронтенда с реальными адресами контрактов
Интеграция с The Graph для индексации
Аудит безопасности
Регистрация vechecodex.eth в ENS
=======
- [x] Ядро: VecheToken (ERC-6884 soulbound)
- [x] Верификатор Gitcoin Passport
- [x] Интеграция с Aragon OSx
- [x] Развёртывание на Arbitrum
- [ ] Верификатор World ID (ZK-proof)
- [ ] Верификатор Web of Trust
- [ ] Финансовый токен VECHECODEX (ERC-20)
- [ ] Voting Plugin для Aragon
- [ ] Frontend (React + wagmi)
- [ ] Интеграция с The Graph
- [ ] Аудит безопасности
- [ ] Регистрация vechecodex.eth в ENS
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465

## 📜 Лицензии

Проект использует двойное лицензирование:

- **Смарт-контракты и код** — GNU General Public License v3.0
  (см. файл [LICENSE](./LICENSE))
- **Манифест, документация и текстовые материалы** — Creative Commons
  Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)
  (см. [legal/manifesto.txt](./legal/manifesto.txt) и
  [legal/LICENSE-docs.txt](./legal/LICENSE-docs.txt))

## 🤝 Вклад

Мы приветствуем вклад в проект! Пожалуйста:
1. Создайте fork репозитория
2. Создайте ветку для вашей функции (`git checkout -b feature/amazing-feature`)
3. Закоммитьте изменения (`git commit -m 'Add amazing feature'`)
4. Запушьте в ветку (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

<<<<<<< HEAD
## 📞 Контакты и ресурсы

🌐 Сайт проекта: https://alekseykostikov66.github.io/vechecodex-dao/
💻 GitHub: https://github.com/AlekseyKostikov66/vechecodex-dao
📜 Манифест онлайн: https://alekseykostikov66.github.io/vechecodex-dao/legal/manifesto.txt
📱 Telegram: https://t.me/vechecodex
🏛️ DAO: vechecodex.dao.eth (после регистрации)
🌍 Домен: vechecodex.eth (после регистрации)
---

VECHECODEX DAO © 2026 Aleksey Kostikov. Возвращение Вече.
=======
## 📞 Контакты

- **Website**: https://vechecodex.eth.link (после регистрации ENS)
- **DAO**: vechecodex.dao.eth
- **GitHub**: https://github.com/AlekseyKostikov66/vechecodex-dao

---

>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
> *«Вече — это собрание свободных граждан, где голос каждого имеет значение»*
