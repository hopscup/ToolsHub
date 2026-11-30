const l = (ru, en) => ({ ru, en });
const fallback = (ru, en) => ({ ru, en, es: en, zh: en, ko: en });

export const partnerMetadata7 = {
  'ant-octo': {
    route: '/antidetect/octo-browser',
    title: fallback("Octo Browser: обзор, тарифы и мобильные приложения | Hopscup", "Octo Browser review: plans and mobile apps | Hopscup"),
    description: fallback("Обзор Octo Browser: платный антидетект с отпечатками реальных устройств, тарифы от €10, API, команда и приложения для iPhone и Android в той же подписке.", "A review of Octo Browser: real device fingerprints, plans from €10, API and teamwork, with iPhone and Android apps included."),
  },
  'ant-octo-mobile': {
    route: '/antidetect/octo-browser-mobile',
    title: fallback("Octo Browser Mobile: отзыв, антидетект на iPhone | Hopscup", "Octo Browser Mobile review: iPhone profiles | Hopscup"),
    description: fallback("Мой отзыв об Octo Browser Mobile: отдельные профили на iPhone, iPad и Android со своими прокси и отпечатками. Как создать профиль и чего от него не ждать.", "My Octo Browser Mobile review: separate profiles with their own proxies and fingerprints on iPhone, iPad and Android. Setup steps and limitations."),
  },
  'ant-gologin-mobile': {
    route: '/antidetect/gologin-mobile',
    title: fallback("GoLogin Mobile: отзыв, антидетект на Android | Hopscup", "GoLogin Mobile review: Android profiles | Hopscup"),
    description: fallback("Мой отзыв о GoLogin Mobile: антидетект прямо на Android-телефоне. 3 бесплатных профиля, неделя пробного режима, как создать профиль и сменить IP без ПК.", "My GoLogin Mobile review: an antidetect browser for Android, with 3 free profiles and a one-week trial. How to set up a profile and change IPs without a PC."),
  },
  'ant-vmos-cloud': {
    route: '/antidetect/vmos-cloud',
    title: fallback("VMOS Cloud: отзыв, облачный Android с телефона | Hopscup", "VMOS Cloud review: cloud Android phones | Hopscup"),
    description: fallback("Мой отзыв о VMOS Cloud: облачный Android, куда можно ставить оригинальные приложения, прямо с ПК или телефона. Цена от $4.99 за 30 дней, тест и минусы.", "My VMOS Cloud review: run native apps on a cloud Android phone from desktop or mobile. From $4.99 per 30 days, with a trial and a few caveats."),
  },
  'bot-apel0sin': {
    route: '/account-shop/apel0sin',
    title: fallback("Apel0sin: отзыв, дешёвые подписки на нейросети | Hopscup", "Apel0sin review: low-cost AI subscriptions | Hopscup"),
    description: fallback("Мой отзыв об Apel0sin: Telegram-магазин подписок на Claude, ChatGPT Plus и Gemini Pro. Что брал, сколько стоит, где есть гарантия и на какой аккаунт покупать.", "My Apel0sin review: a Telegram shop for Claude, ChatGPT Plus and Gemini Pro. What I tried, prices, guarantees and what account to use."),
  },
};

export const partnerEditorial7 = {
  'ant-octo': {
    description: l("Octo Browser это платный антидетект для ПК, который берут под требовательные площадки с сильным антифродом. Каждый профиль получает отпечаток реального устройства, а ядро браузера на Chromium разработчики обновляют быстро.\n\nБесплатных профилей тут нет, зато есть недорогой тариф Lite на 3 профиля. А приложения для iPhone и Android входят в ту же подписку, с общим балансом и прокси.", "Octo Browser is a paid desktop antidetect browser for platforms with strict fraud checks. Each profile has a fingerprint from a real device, and the developers update the Chromium engine regularly.\n\nThere are no free profiles, but the Lite plan is inexpensive and includes three. The iPhone and Android apps are included in the same subscription, with shared proxies and balance."),
    capabilities: l([
      "Отпечатки реальных устройств, в том числе Android.",
      "Облачное хранение профилей в зашифрованном виде: открываете их с любого устройства.",
      "Приложения для iPhone, iPad и Android в той же подписке, с общими прокси и балансом. Для телефона создаются свои мобильные профили.",
      "API с документацией на тарифах от Base.",
      "Командная работа: роли, права, пароли на профили, журнал действий.",
      "Встроенный магазин резидентских и мобильных прокси с UDP.",
    ], [
      "Fingerprints from real devices, including Android.",
      "Encrypted cloud storage lets you open profiles from any device.",
      "The same subscription includes iPhone, iPad and Android apps, with shared proxies and balance. You create separate mobile profiles for your phone.",
      "Documented API on Base and above.",
      "Team roles, permissions, profile passwords and an activity log.",
      "Built-in shop for residential and mobile proxies with UDP support.",
    ]),
    pricing: l([
      "Lite €10 в месяц: 3 профиля.",
      "Starter €29: 30 профилей.",
      "Base €79: 200 профилей и API.",
      "Team €169: 600 профилей и 6 человек в команде.",
      "При оплате на год скидка 30%.",
      "Оплата картой Visa/Mastercard или криптой: BTC, ETH, USDT, USDC, TON и другие.",
    ], [
      "Lite: €10 per month for 3 profiles.",
      "Starter: €29 for 30 profiles.",
      "Base: €79 for 200 profiles and API access.",
      "Team: €169 for 600 profiles and 6 team members.",
      "Save 30% with annual billing.",
      "Pay by Visa, Mastercard or crypto, including BTC, ETH, USDT, USDC and TON.",
    ]),
    bestFor: l([
      "Площадкам с жёстким антифродом, где бесплатных антидетектов уже мало.",
      "Командам, которым нужны роли, общий доступ и журнал действий.",
      "Тем, кому нужен антидетект и на ПК, и на телефоне в одной подписке.",
    ], [
      "Platforms where free antidetect browsers fall short.",
      "Teams that need roles, shared access and an activity log.",
      "Anyone who needs an antidetect browser on both desktop and phone with one subscription.",
    ]),
    considerations: l([
      "Бесплатного тарифа нет: попробовать без оплаты не получится.",
      "Для 10-30 простых аккаунтов переплачивать необязательно: хватит Dolphin, AdsPower или бесплатного ShardX.",
      "Отпечаток не спасает от плохого прокси: на каждый профиль свой чистый айпи.",
    ], [
      "There is no free plan, so you have to pay to try it.",
      "For 10 to 30 basic accounts, Dolphin, AdsPower or the free ShardX may be enough.",
      "A fingerprint cannot compensate for a bad proxy. Use a clean IP for each profile.",
    ]),
    gettingStarted: l([
      "Регистрируетесь по ссылке и берёте Lite, если хотите просто попробовать.",
      "Создаёте профиль, вставляете прокси SOCKS5 и проверяете айпи.",
      "Если профилей мало, переходите на Starter или Base, а на год берёте со скидкой.",
    ], [
      "Sign up through the link and start with Lite if you just want to try it.",
      "Create a profile, add a SOCKS5 proxy and check the IP address.",
      "If you need more profiles, move to Starter or Base. Annual billing is cheaper.",
    ]),
    verdict: l("Антидетект для серьёзной работы, когда бесплатных решений уже не хватает. Бонусом мобильные приложения в той же подписке: редкость среди антиков.", "A good fit for heavier workloads where free tools fall short. Having mobile apps included in the same subscription is a rare bonus."),
    inlineLinks: l([
      { text: 'Dolphin', href: '/antidetect/dolphin-anty', wholeWord: true },
      { text: 'AdsPower', href: '/antidetect/adspower', wholeWord: true },
      { text: 'ShardX', href: '/antidetect/shardx', wholeWord: true },
    ], [
      { text: 'Dolphin', href: '/antidetect/dolphin-anty', wholeWord: true },
      { text: 'AdsPower', href: '/antidetect/adspower', wholeWord: true },
      { text: 'ShardX', href: '/antidetect/shardx', wholeWord: true },
    ]),
    links: [
      { href: '/antidetect/octo-browser-mobile', label: l("Octo на iPhone и Android", "Octo for iPhone and Android") },
      { href: '/guides/kak-nastroit-antidetect-brauzer', label: l("Как настроить профиль без утечек, разобрал в гайде", "My guide to setting up a profile without leaks") },
    ],
  },
  'ant-octo-mobile': {
    description: l("Octo Browser Mobile это антидетект прямо на телефоне. Для iPhone это сейчас самый интересный вариант: приложение создаёт отдельные профили со своими данными, прокси и отпечатками Safari.\n\nВ мае 2026 у Octo вышло приложение для iPhone и iPad, а теперь есть и версия для Android. Прокси и баланс общие с ПК-версией, приложение входит в обычную подписку Octo.", "Octo Browser Mobile brings an antidetect browser to your phone. On iPhone, it stands out for creating separate profiles with their own browsing data, proxies and Safari fingerprints.\n\nOcto launched its iPhone and iPad app in May 2026 and now has an Android version too. Proxies and balance are shared with the desktop version, and the app is included in a regular Octo subscription."),
    capabilities: l([
      "Отдельные браузерные профили на iPhone, iPad (iOS 17+) и Android (13+).",
      "Свой прокси на каждый профиль или работа через режим самолёта.",
      "Выбор модели iPhone в отпечатке, остальное подставляется автоматически.",
      "Загрузка готовых cookies в профиль.",
      "Список профилей общий с ПК, но запускаются на телефоне только мобильные профили: профиль под Windows на iPhone не откроется.",
    ], [
      "Separate browser profiles on iPhone and iPad (iOS 17+) and Android (13+).",
      "Use a separate proxy per profile or change IPs using airplane mode.",
      "Choose an iPhone model for the fingerprint and let Octo fill in the rest.",
      "Import existing cookies into a profile.",
      "The profile list is shared with desktop, but you can only launch mobile profiles on your phone. A Windows profile will not open on an iPhone.",
    ]),
    pricing: l([
      "Отдельного мобильного тарифа нет, приложение входит в подписку Octo: от €10 в месяц за 3 профиля.",
      "На старте Octo давал 100 iOS-профилей бесплатно, но это было временное предложение. Актуальные условия смотрите в приложении.",
    ], [
      "There is no separate mobile plan. Octo includes mobile access from €10 a month for 3 profiles.",
      "Octo offered 100 free iOS profiles at launch. That was temporary; check the app for current terms.",
    ]),
    bestFor: l([
      "Работе с аккаунтами с iPhone, когда под рукой нет ПК.",
      "Почтам, рекламным кабинетам и веб-версиям соцсетей.",
      "Тем, кто уже сидит на Octo на ПК: отдельно платить за телефон не нужно.",
    ], [
      "Working with accounts from an iPhone when you are away from a computer.",
      "Email, ad accounts and web versions of social media.",
      "Anyone already using Octo on desktop: there is no extra charge to use it on your phone.",
    ]),
    considerations: l([
      "Это антидетект для веб-версий сайтов, а не второй iPhone. Поставить в профиль отдельный TikTok, Instagram или Telegram нельзя.",
      "Если нужны именно приложения, придётся искать облачные телефоны, а для iPhone их, спойлер, нет.",
      "Бесплатные прокси Octo есть, но насколько они качественные, я не знаю. Для важных аккаунтов лучше свои.",
    ], [
      "It is a browser for websites, not a second iPhone. You cannot install separate TikTok, Instagram or Telegram apps within a profile.",
      "If you need native apps, you will have to look at cloud phones. There is no iPhone equivalent here.",
      "Octo offers free proxies, but I have not tested their quality. For important accounts I would use my own.",
    ]),
    gettingStarted: l([
      "Скачиваете Octo Browser из App Store или Google Play и регистрируетесь.",
      "Жмёте «Create profile».",
      "Прокси: если сидите через режим самолёта, ничего не ставите. Можно вставить купленный.",
      "В отпечатке меняете только модель iPhone, остальное на авто, и жмёте «Create and open».",
    ], [
      "Download Octo Browser from the App Store or Google Play and sign up.",
      "Tap “Create profile.”",
      "If you are using airplane mode, leave the proxy blank. Otherwise, add your own proxy.",
      "Choose an iPhone model, leave the other fingerprint settings on automatic, then tap “Create and open.”",
    ]),
    verdict: l("Для iPhone это один из немногих готовых антидетектов. Главное помнить, что он работает с сайтами, а не с приложениями.", "One of the few ready-to-use antidetect browsers for iPhone. Keep in mind that it works with websites, not native apps."),
    links: [
      { href: '/guides/antidetekt-na-telefone', label: l("Как сделать много аккаунтов с телефона, разобрал в гайде", "My guide to using multiple accounts on a phone") },
      { href: '/guides/mobile-ip-airplane-mode', label: l("Как менять IP режимом самолёта", "How to change your IP with airplane mode") },
      { href: '/antidetect/octo-browser', label: l("Octo Browser для ПК", "Octo Browser for desktop") },
    ],
  },
  'ant-gologin-mobile': {
    description: l("GoLogin Mobile это антидетект-браузер прямо на Android-телефоне или планшете. Каждый профиль получает свои cookies, историю, отпечаток, язык, часовой пояс и прокси, и для сайта выглядит как отдельный пользователь.\n\nНегативных отзывов про GoLogin хватает, но на данный момент это единственный достойный антидетект, которым удобно пользоваться прямо с Android.", "GoLogin Mobile is an antidetect browser for Android phones and tablets. Each profile has its own cookies, history, fingerprint, language, time zone and proxy, so websites see separate users.\n\nGoLogin has plenty of negative reviews, but for working directly on Android it is the only antidetect browser I have found comfortable to use so far."),
    capabilities: l([
      "Браузерные профили на Android со своим отпечатком и прокси.",
      "Часовой пояс, WebRTC, геолокация и язык подстраиваются под айпи.",
      "Можно работать через купленный прокси или менять айпи режимом самолёта.",
      "При открытии профиля сразу открывается проверка айпи и параметров.",
    ], [
      "Android browser profiles with their own fingerprints and proxies.",
      "Time zone, WebRTC, location and language can follow the IP address.",
      "Use your own proxy or change the IP with airplane mode.",
      "Opening a profile takes you straight to an IP and settings check.",
    ]),
    pricing: l([
      "Бесплатно 3 профиля.",
      "Первую неделю даётся пробный режим без лимита профилей.",
      "На платных тарифах пакеты на 10, 50, 100 профилей и больше.",
    ], [
      "3 profiles are free.",
      "The first week is a trial with no profile limit.",
      "Paid plans come in tiers of 10, 50, 100 profiles and up.",
    ]),
    bestFor: l([
      "Почтам, Google, рекламным кабинетам и веб-версиям соцсетей с телефона.",
      "Работе без постоянного доступа к ПК.",
      "Тем, у кого пара-тройка аккаунтов: отработали профиль, удалили и создали новый.",
    ], [
      "Email, Google services, ad accounts and web versions of social media on a phone.",
      "Working without regular access to a computer.",
      "A few accounts where you can delete profiles and create new ones as needed.",
    ]),
    considerations: l([
      "Это браузерные профили: поставить в них отдельные Android-приложения нельзя, только веб-версии сайтов.",
      "Мне для регистрации пришлось включить VPN.",
      "Видео в TikTok через веб загружать можно, но режет ли TikTok за это просмотры, я сам не проверял.",
    ], [
      "These are browser profiles. You can use websites, but cannot install separate Android apps inside them.",
      "I needed a VPN to register.",
      "You can upload TikTok videos from the web, but I have not checked whether that affects views.",
    ]),
    gettingStarted: l([
      "Скачиваете GoLogin из Google Play и регистрируетесь.",
      "Сразу встречают 5 готовых профилей, их можно удалить зажатием.",
      "Жмёте плюс, в системе выбираете Android.",
      "Прокси вставляете купленный или работаете без прокси и меняете айпи режимом самолёта.",
      "Часовой пояс, WebRTC, геолокацию и язык ставите на основе айпи, разрешение экрана меняете от профиля к профилю, процессор и память 4-8 ядер и 4-8 ГБ.",
      "Жмёте «Создать профиль».",
    ], [
      "Download GoLogin from Google Play and sign up.",
      "You start with five preset profiles. Long-press any you want to delete.",
      "Tap the plus button and choose Android as the operating system.",
      "Add your own proxy, or leave it blank and change your IP using airplane mode.",
      "Set the time zone, WebRTC, location and language from the IP. Vary screen resolution between profiles and set 4 to 8 CPU cores and 4 to 8 GB of RAM.",
      "Tap “Create profile.”",
    ]),
    verdict: l("Самый простой способ получить антидетект прямо на Android. Трёх бесплатных профилей хватит, чтобы попробовать, а дальше смотрите на платные пакеты.", "A straightforward way to get an antidetect browser directly on Android. Three free profiles are enough to try it before looking at paid tiers."),
    links: [
      { href: '/guides/antidetekt-na-telefone', label: l("Как сделать много аккаунтов с телефона, разобрал в гайде", "My guide to using multiple accounts on a phone") },
      { href: '/guides/mobile-ip-airplane-mode', label: l("Как менять IP режимом самолёта", "How to change your IP with airplane mode") },
      { href: '/antidetect/octo-browser-mobile', label: l("Антидетект на iPhone", "An antidetect browser for iPhone") },
    ],
  },
  'ant-vmos-cloud': {
    description: l("VMOS Cloud это облачный телефон: удалённый Android, который работает на сервере. На экране вашего ПК или смартфона открывается ещё один Android, куда можно ставить оригинальные приложения и загружать APK.\n\nВ отличие от мобильных антидетектов, тут работают именно приложения, а не только сайты. Я тестировал версию для Android, и это промежуточный вариант, когда без облачного телефона никак.", "VMOS Cloud runs an Android phone on a remote server. You can open that phone on your desktop or smartphone and install native apps or load APK files.\n\nUnlike a mobile antidetect browser, it runs apps, not just websites. I tried the Android version and found it useful when I needed a cloud phone."),
    capabilities: l([
      "Облачные Android-телефоны с установкой любых приложений.",
      "Несколько изолированных телефонов одновременно, у каждого свой отпечаток.",
      "Синхронизатор: одно устройство управляет сразу несколькими облачными телефонами.",
      "Пакетная установка приложений.",
      "Управление с ПК или с Android-смартфона.",
    ], [
      "Cloud Android phones that run native apps.",
      "Run multiple isolated phones at once, each with its own fingerprint.",
      "Control several cloud phones at once with a synchronization tool.",
      "Install apps in batches.",
      "Manage phones from a computer or an Android smartphone.",
    ]),
    pricing: l([
      "Подписка от $4.99 за 30 дней на один облачный телефон, более мощные дороже.",
      "Есть поминутная оплата, не больше $1 в день, удобно для коротких задач.",
      "Бесплатно дают несколько часов на тест (у меня было 6 часов).",
      "Для новых пользователей бывают скидки на первую покупку.",
    ], [
      "Plans start at $4.99 per 30 days for one cloud phone. Faster devices cost more.",
      "Per-minute billing costs no more than $1 a day, which suits short tasks.",
      "There are a few hours of free testing. I got six.",
      "New customers sometimes get a discount on their first purchase.",
    ]),
    bestFor: l([
      "Аккаунтам, где нужно оригинальное приложение, а не веб-версия.",
      "Тесту облачных телефонов перед тем, как брать что-то посерьёзнее.",
      "Временным задачам, где нужен ещё один Android на пару дней.",
    ], [
      "Accounts that require the native app rather than the website.",
      "Testing cloud phones before committing to a bigger setup.",
      "Short tasks that need an extra Android phone for a couple of days.",
    ]),
    considerations: l([
      "На iPhone приложение установить можно, но запустить облачный телефон у меня не получилось.",
      "Это не замена GeeLark или MoreLogin, которые работают с ПК. Проверен у меня меньше их.",
      "Для 3-5 аккаунтов, которые должны жить долго, иногда выгоднее купить пару дешёвых б/у Android: настоящее железо и никаких подписок.",
    ], [
      "I could install the app on iPhone but could not launch a cloud phone.",
      "It is not a replacement for desktop-based GeeLark or MoreLogin. I have spent less time testing VMOS than either of them.",
      "For three to five long-term accounts, a couple of cheap used Android phones can cost less, with real hardware and no subscription.",
    ]),
    gettingStarted: l([
      "Регистрируетесь по ссылке и скачиваете приложение на ПК или Android.",
      "Запускаете бесплатный тест облачного телефона.",
      "Ставите нужные приложения и прокси. Если всё устраивает, берёте подписку на 30 дней.",
    ], [
      "Sign up using the link and download the desktop or Android app.",
      "Start the free cloud phone trial.",
      "Install the apps you need and add a proxy. If it works for you, choose a 30-day plan.",
    ]),
    verdict: l("Рабочий вариант облачного Android прямо с телефона, когда нужны именно приложения. Для долгой работы с важными аккаунтами сравните с отдельными телефонами или облачными решениями на ПК.", "A practical way to use cloud Android directly from a phone when you need native apps. For important long-term accounts, compare it with separate phones or a desktop cloud solution."),
    inlineLinks: l([
      { text: 'GeeLark', href: '/antidetect/geelark', wholeWord: true },
      { text: 'MoreLogin', href: '/antidetect/morelogin-mobile', wholeWord: true },
    ], [
      { text: 'GeeLark', href: '/antidetect/geelark', wholeWord: true },
      { text: 'MoreLogin', href: '/antidetect/morelogin-mobile', wholeWord: true },
    ]),
    links: [
      { href: '/guides/antidetekt-na-telefone', label: l("Как сделать много аккаунтов с телефона, разобрал в гайде", "My guide to using multiple accounts on a phone") },
      { href: '/antidetect/duoplus', label: l("Похожий сервис DuoPlus", "A similar service: DuoPlus") },
    ],
  },
  'bot-apel0sin': {
    description: l("Apel0sin (в народе Апельсин) это Telegram-магазин с аккаунтами и подписками на нейросети. Здесь можно недорого попробовать Claude, ChatGPT Plus, Gemini Pro и другие сервисы, не оплачивая официальный тариф по полной цене.\n\nВсё как в обычном боте: жмёте «Шоп», выбираете товар, читаете описание и оплачиваете. Я смотрел его, когда собирал подборку дешёвых подписок.", "Apel0sin is a Telegram shop for AI accounts and subscriptions. It is an inexpensive way to try Claude, ChatGPT Plus, Gemini Pro and other services without paying the full official price.\n\nLike most Telegram shops, you open the shop, choose a product, read the terms and pay. I looked at it while putting together my guide to cheaper subscriptions."),
    capabilities: l([
      "Подписки и аккаунты Claude, ChatGPT Plus, Gemini Pro и других нейросетей.",
      "Покупка прямо в Telegram, без поиска продавца на площадках.",
      "Товары с гарантией и без, условия написаны в описании каждого.",
      "Оплата картой, по СБП или криптой.",
    ], [
      "Claude, ChatGPT Plus, Gemini Pro and other AI accounts and subscriptions.",
      "Buy directly in Telegram instead of looking for a seller on a marketplace.",
      "Some products come with a guarantee; each listing explains its terms.",
      "Pay by card, SBP or crypto.",
    ]),
    pricingIntro: l("На момент моего обзора:", "Prices when I reviewed it:"),
    pricingOutro: l("Цены часто меняются, бывают акции, поэтому актуальное смотрите в самом боте.", "Prices change often and promotions come and go. Check the bot for current prices."),
    pricing: l([
      "Claude Opus с миллионом токенов на тест примерно за 3$.",
      "ChatGPT Plus на месяц с гарантией примерно за 8$.",
      "Gemini Pro на 18 месяцев примерно за 2$, но без гарантии.",
    ], [
      "A Claude Opus trial with one million tokens for about $3.",
      "A month of ChatGPT Plus with a guarantee for about $8.",
      "Gemini Pro for 18 months for about $2, without a guarantee.",
    ]),
    bestFor: l([
      "Недорогому тесту Claude и других нейросетей.",
      "ChatGPT Plus и Gemini Pro дешевле официальной цены.",
      "Тем, кто не хочет возиться с зарубежной картой ради подписки.",
    ], [
      "Trying Claude and other AI services at a low cost.",
      "Getting ChatGPT Plus or Gemini Pro for less than the official price.",
      "Anyone who would rather not get a foreign card just for a subscription.",
    ]),
    considerations: l([
      "Основной аккаунт с важными файлами, переписками и оплатой я бы сюда не привязывал.",
      "Товары без гарантии брал бы только на отдельный аккаунт: подписку могут снять.",
      "Перед покупкой читайте описание товара и правила замены, у каждого товара они свои.",
    ], [
      "I would not use my main account with important files, conversations or payment details.",
      "I would only buy something without a guarantee for a separate account, since the subscription could be revoked.",
      "Read the listing and replacement policy before buying. Terms vary by product.",
    ]),
    gettingStarted: l([
      "Открываете бота по ссылке и жмёте «Шоп».",
      "Выбираете нужную подписку и читаете условия гарантии.",
      "Пополняете баланс удобным способом и оплачиваете.",
    ], [
      "Open the bot using the link and tap “Shop.”",
      "Choose a subscription and read the guarantee terms.",
      "Top up your balance using the method you prefer, then pay.",
    ]),
    verdict: l("Хороший вариант недорого потестить топовые нейросети. Для долгой работы берите товары с гарантией, а важные аккаунты держите отдельно.", "A good way to try popular AI services for less. For longer use, choose listings with a guarantee and keep your important accounts separate."),
    links: [
      { href: '/account-shop/podpiski-neyrosetey', label: l("Где ещё купить ChatGPT Plus, Gemini и Claude дешевле, разобрал отдельно", "Where else to get ChatGPT Plus, Gemini and Claude for less") },
      { href: '/foreign-cards', label: l("Как оплатить подписку официально зарубежной картой", "How to pay for a subscription directly with a foreign card") },
      { href: '/guides/claude-iz-rossii-bez-bana', label: l("Регистрация Claude из России без бана", "Signing up for Claude from Russia without getting banned") },
    ],
  },
};
