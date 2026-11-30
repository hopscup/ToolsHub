const l = (ru, en) => ({ ru, en });
const fallback = (ru, en) => ({ ru, en, es: en, zh: en, ko: en });

export const partnerMetadata6 = {
  'sms-hero': {
    route: '/sms-activators/herosms',
    title: fallback("HeroSMS (ХироСМС): отзыв, виртуальные номера | Hopscup", "HeroSMS review: virtual numbers | Hopscup"),
    description: fallback("Мой отзыв о HeroSMS: дешёвые виртуальные номера для регистрации Claude, ChatGPT, Discord и других сервисов. Как выбрать страну по доходимости и чем пополнять.", "My HeroSMS review: cheap virtual numbers for Claude, ChatGPT, Discord and more. How to pick a country by SMS delivery rates and fund your account."),
  },
  'sms-fast': {
    route: '/sms-activators/sms-fast',
    title: fallback("SMS-Fast: отзыв, виртуальные номера и аренда | Hopscup", "SMS-Fast review: virtual numbers and rentals | Hopscup"),
    description: fallback("Мой отзыв о SMS-Fast: номера 190+ стран для регистрации от 11 ₽, прайс-лист с процентом доставки, аренда номера от суток до года, оплата по СБП, Мир и криптой.", "My SMS-Fast review: signup numbers from 190+ countries starting at RUB 11, delivery rates, day-to-year rentals, and SBP, Mir or crypto payments."),
  },
  'ant-adspower': {
    route: '/antidetect/adspower',
    title: fallback("AdsPower: отзыв, бесплатные профили и цены | Hopscup", "AdsPower review: free profiles and pricing | Hopscup"),
    description: fallback("Мой отзыв об AdsPower: 2 бесплатных профиля навсегда, ядра Chrome и Firefox, синхронизатор и RPA. Сколько стоят 100 профилей и когда брать платный тариф.", "My AdsPower review: 2 free profiles forever, Chrome and Firefox, a synchronizer and RPA. What 100 profiles cost and when to upgrade."),
  },
  'ant-dolphin': {
    route: '/antidetect/dolphin-anty',
    title: fallback("Dolphin Anty: отзыв, бесплатные профили и тарифы | Hopscup", "Dolphin Anty review: free profiles and pricing | Hopscup"),
    description: fallback("Мой отзыв о Dolphin Anty: 3 бесплатных профиля навсегда, тарифы от 10$, API и MCP для ИИ-агентов, импорт из других антидетектов. Что изменилось и кому подойдёт.", "My Dolphin Anty review: 3 free profiles forever, plans from $10, API and MCP for AI agents, plus profile imports. What changed and who should use it."),
  },
};

export const partnerEditorial6 = {
  'sms-hero': {
    description: l("HeroSMS это сайт, где вы берёте виртуальный номер на пару минут, чтобы получить код из SMS при регистрации. Многие перешли сюда после закрытия SMS-Activate, и по брендовому запросу его ищут чаще остальных активаторов.\n\nЯ беру тут номера, когда нужна дешёвая регистрация: Claude, ChatGPT, Discord и всё в таком духе. Номера стоят от пары центов, а платите только за тот, на который код реально пришёл.", "HeroSMS lets you rent a virtual number for a few minutes to receive an SMS code during signup. It became a popular alternative after SMS-Activate closed and is one of the most searched-for brands in this category.\n\nI use it for inexpensive signups on Claude, ChatGPT, Discord and similar services. Numbers start at a couple of cents, and you only pay when a code actually arrives."),
    capabilities: l([
      "Номера разных стран под сотни сервисов, от Claude и ChatGPT до Discord и Telegram.",
      "Кнопка «Топ 10 стран» с фильтром по успешным активациям за последние часы: сразу видно, какая страна сейчас реально принимает SMS.",
      "Если код не пришёл, номер отменяете, и деньги возвращаются на баланс.",
      "Пополнение в евро, долларах, рублях или криптой.",
    ], [
      "Numbers from multiple countries for hundreds of services, including Claude, ChatGPT, Discord and Telegram.",
      "The Top 10 Countries button filters successful activations from the past few hours, so you can see where codes are getting through.",
      "Cancel if no code arrives and the money goes back to your balance.",
      "Top up in euros, dollars, rubles or crypto.",
    ]),
    pricing: l([
      "Номера от пары центов, точная цена зависит от сервиса и страны.",
      "Пополнить можно от 1-2$.",
      "Выгоднее всего пополнять криптой: с карты теряете примерно 5-10% на комиссиях.",
    ], [
      "Numbers start at a couple of cents, depending on the service and country.",
      "Top-ups start at about $1-2.",
      "Crypto is usually cheapest. Card fees can cost about 5-10%.",
    ]),
    bestFor: l([
      "Регистрации Claude, ChatGPT и других нейросетей, где номер нужен один раз.",
      "Фермам аккаунтов, когда номеров нужно много и недорого.",
      "Тем, кто хочет сначала посмотреть статистику доставки, а потом уже платить.",
    ], [
      "Signing up for Claude, ChatGPT and other AI tools that only need a number once.",
      "Workflows that need many inexpensive numbers.",
      "Checking delivery rates before spending money.",
    ]),
    considerations: l([
      "Смотрите не на самую низкую цену, а на процент доходимости: дешёвая страна, где коды не приходят, в итоге выходит дороже.",
      "Берите номер только когда уже дошли до окна ввода кода. Иначе он может истечь, пока вы заполняете форму.",
      "Для Claude берите номер той же страны, что и айпи вашего прокси или VPN.",
      "Для аккаунта, которым будете пользоваться годами, лучше потом привязать свой номер или взять номер в аренду.",
    ], [
      "Look at the delivery rate, not just the lowest price. A cheap country can cost more in the end if codes never arrive.",
      "Buy a number only when you reach the code entry screen, so it does not expire while you fill in the form.",
      "For Claude, choose the same country as your proxy or VPN IP.",
      "For an account you plan to keep for years, link your own number later or consider a longer rental.",
    ]),
    gettingStarted: l([
      "Регистрируетесь по ссылке и пополняете баланс, лучше криптой.",
      "В левом меню выбираете сервис, например Claude, и жмёте «Топ 10 стран».",
      "Ставите фильтр «больше 50 за последние 12 часов» и берёте страну с лучшей доходимостью. Подходящие страны меняются каждый день, поэтому смотрите статистику перед каждой покупкой.",
      "Вставляете номер в регистрацию и ждёте код. Если за пару минут не пришёл, отменяете номер.",
    ], [
      "Register through the link and top up, preferably with crypto.",
      "Pick a service such as Claude in the left menu and open Top 10 Countries.",
      "Filter for more than 50 activations in the past 12 hours and pick the best delivery rate. The rankings change daily, so check before every purchase.",
      "Enter the number during signup and wait for the code. Cancel if nothing arrives after a couple of minutes.",
    ]),
    verdict: l("Мой основной вариант для дешёвых номеров под регистрации. Главное правило: выбирать страну по проценту доставки, а не по цене, тогда коды приходят почти сразу.", "My first choice for cheap signup numbers. Choose by delivery rate rather than price and codes usually arrive almost immediately."),
    links: [
      { href: '/guides/virtualnyj-nomer-dlya-registracii', label: l("Как купить виртуальный номер и какую страну выбрать, разобрал по шагам", "How to buy a virtual number and choose a country, step by step") },
      { href: '/guides/claude-iz-rossii-bez-bana', label: l("Регистрация Claude из России без бана", "Signing up for Claude from Russia without getting banned") },
      { href: '/guides/mnogo-rf-nomerov', label: l("Где взять российские номера", "Where to get Russian phone numbers") },
    ],
  },
  'sms-fast': {
    description: l("SMS-Fast это сервис виртуальных номеров для регистрации и получения кодов из SMS. Номеров тут больше 190 стран, а главная фишка для меня это прайс-лист, где сразу видно процент доставки по каждой стране.\n\nЕго я держу как основной вариант на каждый день. Удобно платить из России, а если нужен номер не на один код, а надолго, его можно взять в аренду.", "SMS-Fast offers virtual phone numbers for signups and SMS codes. It covers 190+ countries, and the price list shows the delivery rate for each country.\n\nI keep it as my everyday option. It is easy to pay from Russia, and you can rent a number for longer if you need more than one code."),
    capabilities: l([
      "Номера 190+ стран под сотни сервисов.",
      "Раздел «Прайс-лист»: вбиваете сервис и сортируете страны по проценту доставки.",
      "Разовые активации: номер выдаётся на 20-90 минут, зависит от сервиса.",
      "Долгосрочная аренда номера от 1 дня до 1 года.",
      "Если код не пришёл, отменяете номер, и деньги сразу возвращаются на баланс.",
      "API для своих скриптов и ботов.",
    ], [
      "Numbers from 190+ countries for hundreds of services.",
      "Search for a service in the price list and sort countries by delivery rate.",
      "One-time activations last 20-90 minutes, depending on the service.",
      "Rent a number for one day to one year.",
      "If no code arrives, cancel and the money goes right back to your balance.",
      "An API for your own scripts and bots.",
    ]),
    pricing: l([
      "Разовые номера от 10-11 ₽, например США под ChatGPT. Популярные сервисы вроде Telegram и WhatsApp заметно дороже.",
      "Пополнение по СБП, картой Мир или криптой (BTC, USDT).",
      "За подписку на их Telegram-канал дают 25 ₽ на баланс.",
    ], [
      "One-time numbers start at RUB 10-11, for example a US number for ChatGPT. Popular services such as Telegram or WhatsApp cost more.",
      "Top up via SBP, Mir card or crypto (BTC or USDT).",
      "Joining the Telegram channel adds RUB 25 to your balance.",
    ]),
    bestFor: l([
      "Повседневным регистрациям с оплатой рублями.",
      "Выбору страны по реальной статистике, а не наугад.",
      "Аккаунтам, где номер нужен дольше одного кода: тут поможет аренда.",
    ], [
      "Everyday signups paid for in rubles.",
      "Choosing a country based on delivery data.",
      "Renting a number when an account needs more than one code.",
    ]),
    considerations: l([
      "Деньги с баланса вывести нельзя, их можно только потратить внутри сервиса. Пополняйте понемногу.",
      "Цена страны не всегда равна качеству. Например, Япония для теста слишком дорогая, а Дания или США часто нормальный вариант.",
      "Смотрите процент доставки именно для своего сервиса, а не общий по стране.",
    ], [
      "You cannot withdraw the balance; it can only be spent on the service. Top up in small amounts.",
      "Higher prices do not guarantee better delivery. Japan is expensive for a test, while Denmark or the US can be better value.",
      "Check stats for the service you actually need, not the overall delivery rate for a country.",
    ]),
    gettingStarted: l([
      "Регистрируетесь по ссылке и пополняете баланс удобным способом.",
      "Открываете «Прайс-лист» и вбиваете нужный сервис.",
      "Сортируете по проценту доставки и выбираете страну по цене и проценту.",
      "Берёте номер, когда уже дошли до окна ввода кода. Если SMS не пришла, отменяете номер.",
    ], [
      "Register through the link and top up with your preferred method.",
      "Open the price list and search for the service.",
      "Sort by delivery rate, then choose a country by price and reliability.",
      "Take a number when you reach the code entry screen. Cancel if the SMS does not arrive.",
    ]),
    verdict: l("Удобный основной активатор для России: оплата рублями, большой выбор стран и честная статистика доставки. А если номер нужен надолго, тут же есть аренда.", "A convenient everyday option from Russia, with ruble payments, many countries and useful delivery stats. It also rents out numbers when you need one for longer."),
    links: [
      { href: '/guides/virtualnyj-nomer-dlya-registracii', label: l("Как купить виртуальный номер и какую страну выбрать, разобрал по шагам", "How to buy a virtual number and choose a country, step by step") },
      { href: '/guides/mnogo-rf-nomerov', label: l("Где взять российские номера", "Where to get Russian phone numbers") },
    ],
  },
  'ant-adspower': {
    description: l("AdsPower это антидетект-браузер: в нём каждый профиль выглядит как отдельный компьютер со своим айпи, отпечатком и куками. Вместе с Dolphin это один из двух антиков, которыми я пользуюсь большую часть времени, и лично мне AdsPower импонирует больше.\n\nБесплатно дают 2 профиля навсегда, а при большом объёме платные тарифы выходят одними из самых дешёвых: платите почти за каждый профиль отдельно.", "AdsPower is an antidetect browser that gives each profile a separate IP, fingerprint and cookies. Along with Dolphin, it is one of the two I use most, and I personally prefer AdsPower.\n\nYou get two free profiles forever. Paid plans are among the cheapest at scale because pricing is based largely on the number of profiles you use."),
    capabilities: l([
      "Два ядра на выбор: Chrome и Firefox.",
      "Отпечатки Windows, macOS, Linux, Android и iOS.",
      "При открытии профиля сразу показывает айпи и гео, базовая проверка прокси видна без отдельного сайта.",
      "Синхронизатор: одно действие сразу в нескольких окнах.",
      "RPA-робот: автоматизация действий на сайтах без кода.",
      "На платных тарифах: команда с правами доступа, облачная синхронизация профилей и локальный API под Selenium, Puppeteer и Playwright.",
    ], [
      "Choose between Chrome and Firefox engines.",
      "Fingerprints for Windows, macOS, Linux, Android and iOS.",
      "See the IP and location when you open a profile, without a separate site for a basic proxy check.",
      "A synchronizer repeats an action across several windows.",
      "RPA automates site actions without code.",
      "Paid plans add teams with access controls, cloud profile sync and a local API for Selenium, Puppeteer and Playwright.",
    ]),
    pricing: l([
      "Бесплатно: 2 профиля навсегда, без команды, облака и API.",
      "Тариф Business считается по профилям: первые 10 по 0,9$, дальше по 0,3$. 100 профилей выходят примерно 36$ в месяц.",
      "При оплате на 360 дней скидка 50%, есть пробный период платных функций.",
    ], [
      "Free: two profiles forever, without teams, cloud or API access.",
      "Business is priced per profile: $0.90 each for the first 10 and $0.30 each after that. A hundred profiles cost about $36 per month.",
      "A 360-day plan is 50% off, and you can trial paid features.",
    ]),
    bestFor: l([
      "Обычной работе с мультиаккаунтами: Twitter, Gmail, Discord, YouTube.",
      "Большим фермам, где нужно 50-100+ профилей по нормальной цене.",
      "Командам, когда профили нужно раздать нескольким людям.",
    ], [
      "Everyday account management on Twitter, Gmail, Discord and YouTube.",
      "Larger setups with 50-100+ profiles at a reasonable price.",
      "Teams that share profiles among several people.",
    ]),
    considerations: l([
      "Два бесплатных профиля хватит только попробовать. Если нужно больше профилей бесплатно, посмотрите ShardX: там их без лимита.",
      "Антидетект не спасает без нормального прокси: на каждый профиль свой айпи.",
      "Синхронизатор и RPA экономят время, но при массовых одинаковых действиях сайты быстрее связывают аккаунты. Не делайте всё одним кликом во всех профилях.",
    ], [
      "Two free profiles are enough to try it. See ShardX if you need more free profiles; it does not impose a limit.",
      "Use a reliable proxy and a separate IP for each profile.",
      "The synchronizer and RPA save time, but repeating identical actions at scale can make accounts easier for sites to link. Avoid doing everything with one click across all profiles.",
    ]),
    gettingStarted: l([
      "Скачиваете AdsPower по ссылке и регистрируетесь.",
      "Создаёте профиль, вставляете прокси SOCKS5 и проверяете айпи и гео при открытии.",
      "Когда профилей станет мало, переходите на Business и докупаете ровно столько, сколько нужно.",
    ], [
      "Download AdsPower through the link and register.",
      "Create a profile, add a SOCKS5 proxy and check the IP and location when it opens.",
      "When you need more profiles, switch to Business and buy the number you need.",
    ]),
    verdict: l("Один из двух моих основных антидетектов. Бесплатно только попробовать, зато на объёме 50-100 профилей это один из самых выгодных вариантов.", "One of my two main antidetect browsers. The free tier is for testing, but it offers good value at 50-100 profiles."),
    inlineLinks: l([{ text: 'ShardX', href: '/antidetect/shardx', wholeWord: true }], [{ text: 'ShardX', href: '/antidetect/shardx', wholeWord: true }]),
    links: [
      { href: '/guides/kak-nastroit-antidetect-brauzer', label: l("Как настроить профиль без утечек, разобрал в гайде", "How to set up a profile without leaks") },
      { href: '/guides/besplatnye-antidetekt-brauzery', label: l("Бесплатные антидетекты 2026", "Free antidetect browsers in 2026") },
      { href: '/proxy-vpn/luchshie-proksi', label: l("Какие прокси брать под антидетект", "Which proxies to use with an antidetect browser") },
    ],
  },
  'ant-dolphin': {
    description: l("Dolphin Anty это антидетект-браузер на Chromium, один из двух, которыми я пользуюсь большую часть времени. Он не волшебный и не лучший для всего, просто закрывает большинство моих задач.\n\nБесплатно сейчас дают 3 профиля навсегда. Раньше было 5, так что если читали старые обзоры, имейте это в виду.", "Dolphin Anty is a Chromium-based antidetect browser and one of two I use most of the time. It is not magic or the best at everything, but it handles most of my work.\n\nThe free tier now includes three profiles forever. Older reviews may still mention the previous limit of five."),
    capabilities: l([
      "Отпечатки десктопных и мобильных систем, ядро на Chromium.",
      "Прокси HTTP, SOCKS5, SOCKS4 и SSH, смена айпи по ссылке.",
      "Массовый импорт профилей, а на платных тарифах перенос профилей из других антидетектов один к одному.",
      "На платных тарифах: синхронизатор, конструктор сценариев, Cookie Robot для прогрева, облачная синхронизация.",
      "Локальный и удалённый API, Selenium, Puppeteer, Playwright и MCP для ИИ-агентов, тоже с платного тарифа.",
    ], [
      "Desktop and mobile fingerprints on a Chromium engine.",
      "HTTP, SOCKS5, SOCKS4 and SSH proxies, with IP rotation via a link.",
      "Bulk imports and, on paid plans, one-to-one migration from other antidetect browsers.",
      "Paid plans include a synchronizer, scenario builder, Cookie Robot and cloud sync.",
      "Paid plans also offer local and remote APIs, Selenium, Puppeteer, Playwright and MCP for AI agents.",
    ]),
    pricing: l([
      "Бесплатно: 3 профиля навсегда, до 20 созданий профилей в месяц, без API и синхронизатора.",
      "Starter от 10$ в месяц: 20-60 профилей.",
      "Base 89$ в месяц: 100 профилей. Team 159$: 300 профилей.",
      "При оплате на 12 месяцев скидка 40%.",
    ], [
      "Free: three profiles forever and up to 20 profile creations each month, without the API or synchronizer.",
      "Starter from $10 per month: 20-60 profiles.",
      "Base costs $89 per month for 100 profiles. Team costs $159 for 300 profiles.",
      "Save 40% when paying for 12 months.",
    ]),
    bestFor: l([
      "Фарму Twitter, Gmail, Discord и Telegram.",
      "Ретродропам, браузерным нодам и обычной работе с мультиаккаунтами.",
      "Тем, кто хочет автоматизировать профили через API или ИИ-агентов.",
    ], [
      "Managing Twitter, Gmail, Discord and Telegram accounts.",
      "Retroactive airdrops, browser nodes and everyday account management.",
      "Automating profiles through an API or AI agents.",
    ]),
    considerations: l([
      "Бесплатных профилей стало меньше: 3 вместо 5. Для пары аккаунтов хватит, для фермы нет.",
      "На 100 профилях Dolphin заметно дороже AdsPower, сравните перед покупкой.",
      "Лимит 20 созданий профилей в месяц на бесплатном тарифе: если удаляете и создаёте профили заново, он быстро заканчивается.",
    ], [
      "The free tier now has three profiles instead of five. Enough for a couple of accounts, but not a large setup.",
      "Dolphin costs noticeably more than AdsPower at 100 profiles, so compare before buying.",
      "The free tier caps creations at 20 profiles a month. Deleting and recreating profiles uses up this limit quickly.",
    ]),
    gettingStarted: l([
      "Скачиваете Dolphin Anty по ссылке под Windows, macOS или Linux и регистрируетесь.",
      "Создаёте профиль, добавляете прокси SOCKS5 и проверяете айпи.",
      "Если профилей мало, берёте Starter на нужное количество.",
    ], [
      "Download Dolphin Anty for Windows, macOS or Linux through the link and register.",
      "Create a profile, add a SOCKS5 proxy and check the IP.",
      "When you need more profiles, choose the Starter plan for the number you want.",
    ]),
    verdict: l("Рабочая лошадка для повседневных аккаунтов. Бесплатный тариф урезали до 3 профилей, но для старта и небольших задач его всё ещё хватает, а API и MCP приятный бонус для автоматизации.", "A dependable everyday tool. Three free profiles still cover getting started and small jobs, and the API and MCP are useful for automation."),
    links: [
      { href: '/guides/kak-nastroit-antidetect-brauzer', label: l("Как настроить профиль без утечек, разобрал в гайде", "How to set up a profile without leaks") },
      { href: '/guides/besplatnye-antidetekt-brauzery', label: l("Бесплатные антидетекты 2026", "Free antidetect browsers in 2026") },
      { href: '/proxy-vpn/luchshie-proksi', label: l("Какие прокси брать под антидетект", "Which proxies to use with an antidetect browser") },
    ],
  },
};
