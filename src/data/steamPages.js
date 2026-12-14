import { englishFallback } from './englishFallback.js';
import { antarcticSteamPage } from './antarcticWallet.js';

export const steamHubEnglish = {
  title: 'Steam top-up: by login, with skins or crypto | Hopscup',
  description: 'Ways to add Steam balance: top-up by login, cheap CS2 skins on LIS-SKINS and CS.MONEY, or USDT through Antarctic Wallet. Fees and what works where.',
  intro: 'If your Steam account is from Russia or the CIS, topping up by login is the simplest option. For accounts from other regions, buy skins on LIS-SKINS or CS.MONEY, or top up through Antarctic Wallet.',
  comparison: 'For a quick top-up, compare the final fee on GGsel and Playerok.',
};

const steamTitle = (name) => ({
  ru: `${name}: пополнение Steam и обзор сервиса | Hopscup Tools`,
  en: `${name}: Steam top-up service review | Hopscup Tools`,
  es: `${name}: análisis del servicio de recarga Steam | Hopscup Tools`,
  zh: `${name}：Steam 充值服务评测 | Hopscup Tools`,
  ko: `${name}: Steam 충전 서비스 리뷰 | Hopscup Tools`,
});

export const steamPages = [
  antarcticSteamPage,
  {
    id: 'steam-lis-skins',
    slug: 'lis-skins',
    name: 'LIS-SKINS',
    logo: '/lis-skins.png',
    title: englishFallback(steamTitle('LIS-SKINS').ru, "LIS-SKINS review: cheap CS2 skins, is it legit | Hopscup"),
    description: englishFallback(
      'Обзор LIS-SKINS для пополнения Steam через предметы: сравнение цен со Steam Market, ликвидность, комиссии и мой опыт.',
      "LIS-SKINS review: buy CS2, Rust and TF2 items below Steam Market price, how to use it to add Steam balance and what to check before buying.",
    ),
    heading: englishFallback(
      'LIS-SKINS для пополнения Steam через предметы',
      "LIS-SKINS: cheap CS2 skins and Steam balance through items",
    ),
    keywords: {
      ru: 'LIS-SKINS обзор, пополнение Steam предметами, пополнить Steam в плюс, скины Steam, Steam Market',
      en: 'LIS-SKINS review, Steam item top up, profitable Steam top up, Steam skins, Steam Market',
      es: 'LIS-SKINS análisis, recarga Steam con ítems, saldo Steam, skins Steam, Steam Market',
      zh: 'LIS-SKINS 评测, Steam 物品充值, Steam 余额, Steam 皮肤, Steam 市场',
      ko: 'LIS-SKINS 리뷰, Steam 아이템 충전, Steam 잔액, Steam 스킨, Steam 장터',
    },
    editorial: {
      capabilities: englishFallback([], [
        "CS2, Rust and TF2 items delivered straight to your Steam inventory.",
        "Each item shows its discount versus Steam Market.",
        "Filters by game, price and discount.",
      ]),
      pricing: englishFallback([], [
        "Items can be up to 30 percent below Steam Market.",
        "Steam takes its own fee when you sell on the market, so count it in.",
      ]),
      gettingStarted: englishFallback([], [
        "Sign in through Steam using the link.",
        "Set your trade link in the profile.",
        "Buy one cheap item first and check how fast it arrives and sells.",
      ]),
      linksByLanguage: { en: [{ href: '/steam-topup', label: { en: 'All Steam top-up options' } }] },
      description: englishFallback(
        'LIS-SKINS я использую чаще всего. На витрине сразу показывается разница цены со Steam, поэтому удобно искать предметы для пополнения баланса в плюс. Покупаешь предмет, получаешь его в инвентарь и продаёшь на Steam Market.',
        "LIS-SKINS is a skin marketplace where items are often cheaper than on Steam Market.\n\nI use it most often. The storefront shows how much cheaper an item is than on Steam, so it is easy to spot good deals.\n\nYou can keep the skins, or resell them on Steam Market and end up with more Steam balance than you paid for.",
      ),
      bestFor: englishFallback(
        ['Пополнение Steam через предметы.', 'Поиск предметов с выгодной разницей в цене.', 'Тех, кто готов немного подождать продажу на маркете.'],
        [
          "Buying CS2 skins cheaper than on Steam.",
          "Adding Steam balance through items when you are not in a hurry.",
        ],
      ),
      considerations: englishFallback(
        ['Сверяй цену с настоящим Steam Market перед покупкой.', 'Смотри количество продаж, а не только красивый процент.', 'Учитывай комиссию Steam и возможное ожидание перед продажей.'],
        [
          "Compare the price with real Steam Market sales, not only the percentage on the site.",
          "Pick liquid items: a big discount means nothing if the skin does not sell.",
          "New items can have a trade hold before you can sell them on Steam.",
        ],
      ),
      verdict: englishFallback(
        'Это мой основной вариант, когда не нужно пополнять баланс моментально. Интерфейс удобный, но итоговый плюс всегда зависит от выбранного предмета и его ликвидности.',
        "My main place for skins and Steam balance when I do not need it instantly. The result always depends on the item you pick.",
      ),
    },
  },
  {
    id: 'steam-tf2lavka',
    slug: 'tf2lavka',
    name: 'TF2Lavka',
    logo: '/tf2lavka.png',
    title: steamTitle('TF2Lavka'),
    description: {
      ru: 'Обзор TF2Lavka для пополнения Steam предметами TF2 и Rust без долгого ожидания перед продажей на маркете.',
      en: 'TF2Lavka review for topping up Steam with TF2 and Rust items without a long wait before selling on the market.',
      es: 'Análisis de TF2Lavka para recargar Steam con ítems de TF2 y Rust sin una larga espera antes de vender.',
      zh: 'TF2Lavka Steam 充值评测：使用 TF2 和 Rust 物品，减少出售前的等待时间。',
      ko: 'TF2Lavka Steam 충전 리뷰: TF2와 Rust 아이템으로 긴 대기 없이 장터 판매.',
    },
    heading: {
      ru: 'TF2Lavka для быстрого пополнения предметами',
      en: 'TF2Lavka for faster item-based top-ups',
      es: 'TF2Lavka para recargar más rápido con ítems',
      zh: '通过 TF2Lavka 更快地使用物品充值',
      ko: 'TF2Lavka로 더 빠른 아이템 충전',
    },
    keywords: {
      ru: 'TF2Lavka обзор, пополнение Steam предметами, предметы Rust Steam, ключи TF2, Steam без трейдбана',
      en: 'TF2Lavka review, Steam item top up, Rust Steam items, TF2 keys, Steam top up without trade hold',
      es: 'TF2Lavka análisis, recarga Steam con ítems, ítems Rust, llaves TF2, Steam sin espera',
      zh: 'TF2Lavka 评测, Steam 物品充值, Rust 物品, TF2 钥匙, Steam 交易等待',
      ko: 'TF2Lavka 리뷰, Steam 아이템 충전, Rust 아이템, TF2 키, Steam 거래 대기',
    },
    editorial: {
      description: {
        ru: 'TF2Lavka полезна, когда хочется пополнить Steam через предметы без долгого ожидания. На площадке есть ключи и предметы TF2 и Rust. Многие из них можно сразу выставить на Steam Market, но конкретный предмет всё равно нужно проверять перед покупкой.',
        en: 'TF2Lavka is useful when you want to top up Steam through items without a long wait. It offers TF2 and Rust keys and items. Many can be listed on Steam Market immediately, but always check the exact item before buying.',
        es: 'TF2Lavka sirve para recargar Steam con ítems sin esperar demasiado. Ofrece llaves e ítems de TF2 y Rust. Muchos se pueden vender enseguida en Steam Market, pero revisa siempre el ítem concreto.',
        zh: 'TF2Lavka 适合希望通过物品充值 Steam 又不想长时间等待的情况。平台提供 TF2 和 Rust 钥匙及物品。许多物品可以立即在 Steam 市场出售，但购买前仍需检查具体物品。',
        ko: 'TF2Lavka는 오래 기다리지 않고 아이템으로 Steam을 충전하고 싶을 때 유용합니다. TF2와 Rust 키 및 아이템이 있으며 많은 상품을 바로 Steam 장터에 올릴 수 있지만 구매 전 해당 아이템을 꼭 확인해야 합니다.',
      },
      bestFor: {
        ru: ['Предметы TF2 и Rust для пополнения Steam.', 'Более быстрая продажа без долгого ожидания.', 'Запасной вариант вместо CS2-скинов.'],
        en: ['TF2 and Rust items for Steam top-ups.', 'Faster selling without a long wait.', 'An alternative to CS2 skins.'],
        es: ['Ítems de TF2 y Rust para recargar Steam.', 'Venta más rápida sin una larga espera.', 'Alternativa a las skins de CS2.'],
        zh: ['使用 TF2 和 Rust 物品充值 Steam。', '减少等待，更快出售。', '作为 CS2 皮肤之外的选择。'],
        ko: ['TF2와 Rust 아이템으로 Steam 충전.', '긴 대기 없이 더 빠른 판매.', 'CS2 스킨의 대안.'],
      },
      considerations: {
        ru: ['Проверь ограничения конкретного предмета до оплаты.', 'Сверь цену продажи и количество сделок в Steam.', 'Итоговый процент зависит от предмета и комиссии маркета.'],
        en: ['Check restrictions for the exact item before paying.', 'Compare the sale price and transaction volume on Steam.', 'The final percentage depends on the item and market fee.'],
        es: ['Revisa las restricciones del ítem antes de pagar.', 'Compara el precio y el volumen de ventas en Steam.', 'El porcentaje final depende del ítem y la comisión.'],
        zh: ['付款前检查具体物品的限制。', '核对 Steam 的出售价格和成交量。', '最终比例取决于物品和市场手续费。'],
        ko: ['결제 전 해당 아이템의 제한을 확인하세요.', 'Steam 판매 가격과 거래량을 비교하세요.', '최종 비율은 아이템과 장터 수수료에 따라 달라집니다.'],
      },
      verdict: {
        ru: 'Я использую TF2Lavka реже LIS-SKINS, но вариант удобный, когда не хочется ждать. Главное не покупать предмет вслепую и заранее посмотреть его цену в Steam.',
        en: 'I use TF2Lavka less often than LIS-SKINS, but it is convenient when I do not want to wait. Check the Steam price before buying any item.',
        es: 'Uso TF2Lavka menos que LIS-SKINS, pero es cómoda cuando no quiero esperar. Revisa el precio en Steam antes de comprar.',
        zh: '我使用 TF2Lavka 的频率低于 LIS-SKINS，但不想等待时很方便。购买前先查看物品在 Steam 的价格。',
        ko: 'LIS-SKINS보다 덜 사용하지만 기다리고 싶지 않을 때 편합니다. 아이템을 구매하기 전에 Steam 가격을 먼저 확인하세요.',
      },
    },
  },
  {
    id: 'steam-aim-market',
    slug: 'aim-market',
    name: 'AIM.market',
    logo: '/aim-market.png',
    title: steamTitle('AIM.market'),
    description: {
      ru: 'Обзор AIM.market: прямое пополнение Steam и пополнение через предметы с проверкой цен и ликвидности.',
      en: 'AIM.market review covering direct Steam top-up and item-based top-up with price and liquidity checks.',
      es: 'Análisis de AIM.market: recarga directa de Steam y recarga mediante ítems con control de precios y liquidez.',
      zh: 'AIM.market 评测：Steam 直接充值和物品充值，以及价格与流动性检查。',
      ko: 'AIM.market 리뷰: Steam 직접 충전과 아이템 충전 방식을 비교하고 가격, 유동성과 결제 전 확인 사항을 정리했습니다.',
    },
    heading: {
      ru: 'AIM.market для прямого пополнения и предметов',
      en: 'AIM.market for direct and item-based top-ups',
      es: 'AIM.market para recarga directa o con ítems',
      zh: 'AIM.market：直接充值或物品充值',
      ko: '직접 충전과 아이템 충전을 위한 AIM.market',
    },
    keywords: {
      ru: 'AIM market обзор, пополнение Steam, Steam по логину, пополнение предметами, скины Steam',
      en: 'AIM market review, Steam top up, Steam login top up, item top up, Steam skins',
      es: 'AIM market análisis, recarga Steam, Steam por login, recarga con ítems, skins',
      zh: 'AIM market 评测, Steam 充值, Steam 登录名充值, 物品充值, Steam 皮肤',
      ko: 'AIM market 리뷰, Steam 충전, Steam 로그인 충전, 아이템 충전, Steam 스킨',
    },
    editorial: {
      description: {
        ru: 'В AIM.market есть прямое пополнение Steam, но интереснее смотреть предметы через таблицу сравнения цен. Если подобрать ликвидный вариант, на баланс можно получить больше, чем при обычном пополнении по логину.',
        en: 'AIM.market offers direct Steam top-up, but the item route is more interesting when using a price comparison table. A liquid item can provide more balance than a regular login top-up.',
        es: 'AIM.market ofrece recarga directa, pero resulta más interesante mirar ítems con una tabla de precios. Un ítem líquido puede dar más saldo que una recarga normal por login.',
        zh: 'AIM.market 支持 Steam 直接充值，但通过价格对比表挑选物品更有吸引力。选到流动性好的物品，可能比普通登录名充值获得更多余额。',
        ko: 'AIM.market에는 Steam 직접 충전도 있지만 가격 비교표로 아이템을 고르는 방식이 더 흥미롭습니다. 유동성이 좋은 아이템을 선택하면 일반 로그인 충전보다 더 많은 잔액을 얻을 수 있습니다.',
      },
      bestFor: {
        ru: ['Пополнение через предметы с таблицей сравнения.', 'Прямое пополнение, если не хочется ждать.', 'Сравнение двух способов внутри одного сервиса.'],
        en: ['Item top-ups using a comparison table.', 'Direct top-up when you do not want to wait.', 'Comparing both methods in one service.'],
        es: ['Recarga con ítems usando una tabla comparativa.', 'Recarga directa si no quieres esperar.', 'Comparar ambos métodos en un servicio.'],
        zh: ['借助对比表进行物品充值。', '不想等待时使用直接充值。', '在同一服务中比较两种方式。'],
        ko: ['비교표를 활용한 아이템 충전.', '기다리고 싶지 않을 때 직접 충전.', '한 서비스에서 두 방식을 비교.'],
      },
      considerations: {
        ru: ['Прямое пополнение обычно идёт с комиссией.', 'Для предметов проверяй ликвидность и цену в Steam.', 'Не выбирай неликвидный скин только из-за большого процента.'],
        en: ['Direct top-up usually includes a fee.', 'For items, check liquidity and the Steam price.', 'Do not choose an illiquid skin only because of a large percentage.'],
        es: ['La recarga directa suele tener comisión.', 'Para ítems, revisa liquidez y precio en Steam.', 'No elijas una skin sin liquidez solo por un porcentaje alto.'],
        zh: ['直接充值通常会收取手续费。', '物品充值要检查流动性和 Steam 价格。', '不要只因百分比高就选择难以出售的皮肤。'],
        ko: ['직접 충전에는 보통 수수료가 있습니다.', '아이템은 유동성과 Steam 가격을 확인하세요.', '높은 퍼센트만 보고 유동성이 낮은 스킨을 고르지 마세요.'],
      },
      verdict: {
        ru: 'AIM.market удобен тем, что можно выбрать между скоростью и выгодой. Для быстрого результата есть прямое пополнение, для большего баланса можно искать подходящий предмет.',
        en: 'AIM.market lets you choose between speed and value. Use direct top-up for a quick result or find a suitable item for more balance.',
        es: 'AIM.market permite elegir entre velocidad y ventaja. Usa la recarga directa para rapidez o busca un ítem para conseguir más saldo.',
        zh: 'AIM.market 可以在速度和收益之间选择。想快速到账可直接充值，想获得更多余额可挑选合适物品。',
        ko: 'AIM.market에서는 속도와 효율 중 선택할 수 있습니다. 빠른 결과는 직접 충전, 더 많은 잔액은 적절한 아이템을 찾는 방식이 좋습니다.',
      },
    },
  },
  {
    id: 'steam-csmoney',
    slug: 'cs-money',
    name: 'CS.MONEY',
    logo: '/cs-money.png',
    title: englishFallback(steamTitle('CS.MONEY').ru, "CS.MONEY review: buy, sell and trade CS2 skins | Hopscup"),
    description: englishFallback(
      'Обзор CS.MONEY для пополнения Steam через CS2-скины: сравнение цен, ликвидность и ограничения предметов.',
      "CS.MONEY review: buy, sell and trade CS2 skins, how it compares with Steam Market, fees, trade holds and how to use skins to add Steam balance.",
    ),
    heading: englishFallback(
      'CS.MONEY для пополнения Steam через CS2-скины',
      "CS.MONEY: buy, sell and trade CS2 skins",
    ),
    keywords: {
      ru: 'CS MONEY обзор, пополнение Steam скинами, CS2 скины, пополнить Steam в плюс, Steam Market',
      en: 'CS MONEY review, Steam top up with skins, CS2 skins, Steam item top up, Steam Market',
      es: 'CS MONEY análisis, recarga Steam con skins, skins CS2, saldo Steam, Steam Market',
      zh: 'CS MONEY 评测, Steam 皮肤充值, CS2 皮肤, Steam 余额, Steam 市场',
      ko: 'CS MONEY 리뷰, Steam 스킨 충전, CS2 스킨, Steam 잔액, Steam 장터',
    },
    editorial: {
      capabilities: englishFallback([], [
        "Buy, sell and instant trade for CS2 items.",
        "Sell skins for withdrawal, not only for site balance.",
      ]),
      pricing: englishFallback([], [
        "Prices are close to or below Steam Market. Compare before buying.",
        "Selling and withdrawal have their own fees. Check them on the site before you sell.",
      ]),
      gettingStarted: englishFallback([], [
        "Sign in through Steam using the link.",
        "Add your trade link.",
        "Compare the item price with Steam Market before you buy.",
      ]),
      inlineLinks: englishFallback([], [{ text: 'LIS-SKINS', href: '/steam-topup/lis-skins' }]),
      linksByLanguage: { en: [{ href: '/steam-topup', label: { en: 'All Steam top-up options' } }] },
      description: englishFallback(
        'CS.MONEY можно использовать для пополнения Steam через CS2-скины. Смысл тот же: выбираешь предмет дешевле его цены в Steam, получаешь в инвентарь и продаёшь на маркете. Здесь особенно важно понимать ликвидность скинов.',
        "CS.MONEY is one of the biggest CS2 skin marketplaces and trade bots.\n\nYou can buy a skin, sell one for real money, or trade one item for another without going through Steam Market.\n\nIt also works for Steam balance: buy an item below its Steam price and sell it on the market.",
      ),
      bestFor: englishFallback(
        ['Пополнение через CS2-скины.', 'Тех, кто уже понимает рынок предметов.', 'Сравнение цен с другими площадками.'],
        [
          "Trading CS2 skins without Steam Market fees.",
          "Selling skins for real money.",
          "Players who already understand skin prices.",
        ],
      ),
      considerations: englishFallback(
        ['У CS2-предметов могут быть ограничения перед передачей или продажей.', 'Смотри реальные продажи и комиссию Steam.', 'Красивый процент ничего не значит, если предмет долго не покупают.'],
        [
          "CS2 items can have a trade hold after purchase.",
          "Check real Steam Market sales before counting on a profit.",
          "Instant trade is convenient, but the bot's price is usually lower than a sale to a person.",
        ],
      ),
      verdict: englishFallback(
        'CS.MONEY подойдёт тем, кто понимает скины или готов внимательно сверять рынок. Если не хочется разбираться в предметах, пополнение по логину будет проще.',
        "A solid choice for buying, selling and trading CS2 skins. For the cheapest items, compare with LIS-SKINS.",
      ),
    },
  },
  {
    id: 'steam-ggsel',
    slug: 'ggsel',
    name: 'GGsel',
    logo: '/ggsel.png',
    title: englishFallback(
      'GGsel: как пополнить Steam по логину и какая комиссия | Hopscup Tools',
      "GGsel Steam top-up review: fees and safety | Hopscup",
    ),
    description: englishFallback(
      'Как пополнить Steam через GGsel по логину: примерная комиссия около 10%, способы оплаты, скорость зачисления и что проверить перед покупкой.',
      "GGsel review: Steam top-up by login with card payments from any country, fees around 8%, which accounts it works for and what to check first.",
    ),
    heading: englishFallback(
      'GGsel для быстрого пополнения Steam по логину',
      "GGsel: Steam top-up by login",
    ),
    keywords: {
      ru: 'GGsel пополнение Steam, Steam по логину, пополнить Steam из России, GGsel обзор, Steam СБП',
      en: 'GGsel Steam top up, Steam login top up, GGsel review, fast Steam balance, Steam payment',
      es: 'GGsel recarga Steam, Steam por login, análisis GGsel, saldo Steam rápido, pago Steam',
      zh: 'GGsel Steam 充值, Steam 登录名充值, GGsel 评测, Steam 快速到账, Steam 支付',
      ko: 'GGsel Steam 충전, Steam 로그인 충전, GGsel 리뷰, Steam 빠른 충전, Steam 결제',
    },
    editorial: {
      capabilities: englishFallback([], [
        "Steam top-up by login.",
        "Card payments from any country.",
        "Seller ratings and reviews on every offer.",
      ]),
      pricing: englishFallback([], [
        "The fee is usually around 8 percent. Simpler than items, but you pay for convenience.",
      ]),
      gettingStarted: englishFallback([], [
        "Open the link and search for Steam top-up.",
        "Pick an offer with good reviews.",
        "Enter your Steam login and pay.",
      ]),
      inlineLinks: englishFallback([], [{ text: 'Antarctic Wallet', href: '/steam-topup/antarctic-wallet' }]),
      linksByLanguage: { en: [{ href: '/steam-topup', label: { en: 'All Steam top-up options' } }] },
      description: englishFallback(
        'GGsel подходит, когда нужно быстро пополнить Steam по логину и не хочется связываться с предметами. Выбираешь предложение, указываешь логин и получаешь деньги на баланс. Комиссия обычно выше, чем потенциальная выгода от предметов, зато всё проще.',
        "GGsel is a digital marketplace where you can top up Steam by login without dealing with items.\n\nYou choose an offer, enter your login and get the balance. You can pay by card from any country.\n\nImportant: top-up by login works only for Steam accounts from Russia and the CIS. For other regions use skins or Antarctic Wallet.",
      ),
      bestFor: englishFallback(
        ['Быстрое пополнение по логину Steam.', 'Пополнение без покупки и продажи предметов.', 'Небольшие суммы, когда важнее удобство.'],
        [
          "Fast top-ups for Russian and CIS Steam accounts.",
          "Small amounts where convenience matters more than the fee.",
        ],
      ),
      considerations: englishFallback(
        ['Проверяй рейтинг продавца и свежие отзывы.', 'Сравни итоговую сумму со Сбербанком и OZON Банком.', 'Для крупной суммы сначала сделай небольшое пополнение.'],
        [
          "Check the seller rating and recent reviews.",
          "Look at the final amount that reaches Steam, not the advertised percentage.",
          "Test with a small top-up before sending a big one.",
        ],
      ),
      verdict: englishFallback(
        'GGsel проще предметов и подходит для быстрого пополнения. Перед оплатой смотри не только заявленный процент, но и сколько рублей реально придёт на баланс.',
        "The simplest login top-up with card payment from abroad. For non-CIS accounts, go with skins or Antarctic Wallet.",
      ),
    },
  },
  {
    id: 'steam-playerok',
    slug: 'playerok',
    name: 'Playerok',
    logo: '/playerok.png',
    title: englishFallback(steamTitle('Playerok').ru, "Playerok Steam top-up review: fees and safety | Hopscup"),
    description: englishFallback(
      'Обзор пополнения Steam через Playerok по логину: предложения продавцов, примерная комиссия, отзывы и безопасность сделки.',
      "Playerok review: fast Steam top-up by login from individual sellers, fees around 5%, which accounts it works for and how to pick a safe seller.",
    ),
    heading: englishFallback(
      'Playerok для пополнения Steam по логину',
      "Playerok: Steam top-up by login",
    ),
    keywords: {
      ru: 'Playerok пополнение Steam, Steam по логину, пополнить Steam из РФ, Playerok обзор, баланс Steam',
      en: 'Playerok Steam top up, Steam login top up, Playerok review, Steam balance, fast top up',
      es: 'Playerok recarga Steam, Steam por login, análisis Playerok, saldo Steam, recarga rápida',
      zh: 'Playerok Steam 充值, Steam 登录名充值, Playerok 评测, Steam 余额, 快速充值',
      ko: 'Playerok Steam 충전, Steam 로그인 충전, Playerok 리뷰, Steam 잔액, 빠른 충전',
    },
    editorial: {
      capabilities: englishFallback([], [
        "Steam top-up by login, usually in a few minutes.",
        "Many sellers with ratings and reviews.",
      ]),
      pricing: englishFallback([], [
        "The fee is usually around 5 percent and depends on the seller.",
      ]),
      gettingStarted: englishFallback([], [
        "Open the link and find Steam top-up.",
        "Pick a seller with a good rating.",
        "Enter your Steam login, pay and wait for the balance.",
      ]),
      inlineLinks: englishFallback([], [{ text: 'Antarctic Wallet', href: '/steam-topup/antarctic-wallet' }]),
      linksByLanguage: { en: [{ href: '/steam-topup', label: { en: 'All Steam top-up options' } }] },
      description: englishFallback(
        'На Playerok пополнение Steam продают отдельные продавцы. Обычно всё делается по логину и занимает немного времени. Иногда предложения выглядят выгоднее других быстрых способов, но условия зависят от конкретного продавца.',
        "Playerok is a marketplace where individual sellers top up your Steam balance by login.\n\nYou enter your Steam login, pay and get the balance in minutes. No items to buy or sell.\n\nImportant: top-up by login works only for Steam accounts from Russia and the CIS. For other regions use skins or Antarctic Wallet.",
      ),
      bestFor: englishFallback(
        ['Быстрое пополнение по логину.', 'Сравнение предложений разных продавцов.', 'Тех, кто не хочет ждать продажу предметов.'],
        [
          "Fast top-ups for Russian and CIS Steam accounts.",
          "Comparing offers from different sellers.",
        ],
      ),
      considerations: englishFallback(
        ['Выбирай продавца с нормальным рейтингом и свежими отзывами.', 'Сравни комиссию со Сбербанком, OZON Банком и GGsel.', 'Первое пополнение лучше сделать на небольшую сумму.'],
        [
          "Choose a seller with a high rating and recent reviews.",
          "Make the first top-up a small one.",
          "Steam accounts outside Russia and the CIS are not supported by login top-up.",
        ],
      ),
      verdict: englishFallback(
        'Playerok удобен для быстрого пополнения и сравнения продавцов. Я бы выбирал не самую низкую цену, а предложение с понятными условиями и нормальными отзывами.',
        "Convenient for quick top-ups if your Steam account is from Russia or the CIS. Pick reliable sellers, not just the lowest price.",
      ),
    },
  },
];
