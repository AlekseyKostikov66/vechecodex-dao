# VECHECODEX DAO

**Децентрализованная автономная организация с непередаваемым токеном управления VECHE, построенная на Aragon OSx и развёрнутая на Arbitrum One.**

## 🏛️ Концепция

VECHECODEX DAO — это цифровая республика, где право голоса является неотчуждаемым правом каждого совершеннолетнего человека.

### Два типа токенов

| Токен | Стандарт | Назначение | Можно продать? |
|-------|----------|------------|----------------|
| **VECHE** | ERC-721 (soulbound, ERC-6884) | Право голоса в управлении DAO | ❌ Нет |
| **VECHECODEX** | ERC-20 (в разработке) | Финансовый токен для бизнес-проектов | ✅ Да |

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
- **Aragon OSx v1.3.0** — фреймворк для DAO
- **OpenZeppelin Contracts v5** — безопасные базовые контракты
- **Arbitrum One** — L2 сеть для низких комиссий
- **TypeScript** — скрипты и тесты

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

## 🔐 Безопасность

- Перед mainnet деплоем **обязательно проведите аудит** смарт-контрактов
- Используйте мультисиг (Gnosis Safe) для управления DAO
- Проверьте актуальность адресов Aragon OSx на https://devs.aragon.org/docs/osx/deployments/
- Храните приватные ключи в аппаратных кошельках

## 📊 Адреса контрактов

После деплоя заполните таблицу:

| Контракт | Arbitrum Sepolia | Arbitrum One |
|----------|------------------|--------------|
| GitcoinPassportVerifier | `TBD` | `TBD` |
| VecheToken | `TBD` | `TBD` |
| DAO (Aragon) | `TBD` | `TBD` |

## 🗺️ Дорожная карта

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

## 📞 Контакты

- **Website**: https://vechecodex.eth.link (после регистрации ENS)
- **DAO**: vechecodex.dao.eth
- **GitHub**: https://github.com/AlekseyKostikov66/vechecodex-dao

---

> *«Вече — это собрание свободных граждан, где голос каждого имеет значение»*
