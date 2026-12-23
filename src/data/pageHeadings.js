import { proxyGuideMeta } from './proxyGuideContent.js';
import { aiSection } from './aiPages.js';
import { homeHeroCopy } from './homePage.js';

import { newVpnPages } from './vpnUpdates.js';

import { additionalServicePages } from './additionalServicePages.js';

export const pageHeadings = {
  ...Object.fromEntries(additionalServicePages.map(page => [page.route, page.heading])),
  ...Object.fromEntries(newVpnPages.map(page => [`/proxy-vpn/${page.slug}`, page.heading])),
  '/ai': aiSection.heading,
  "/": {
    "ru": `${homeHeroCopy.wordmark} ${homeHeroCopy.subtitle.ru}`,
    "en": `${homeHeroCopy.wordmark} ${homeHeroCopy.subtitle.en}`,
    "es": "Servicios útiles para cuentas y tareas digitales",
    "zh": "账号和数字工作流实用服务",
    "ko": "계정과 디지털 작업을 위한 유용한 서비스"
  },
  "/proxy-vpn": {
    "ru": "Прокси для аккаунтов и антидетекта: где купить в 2026",
    "en": "Proxies for accounts and antidetect browsers in 2026",
    "es": "Proxies y VPN para trabajo",
    "zh": "工作任务用代理和 VPN",
    "ko": "작업용 프록시와 VPN"
  },
  "/antidetect": {
    "ru": "Антидетект-браузеры: бесплатные и платные, сравнение",
    "en": "Antidetect browsers: free and paid options compared",
    "es": "Antidetects para distintos niveles de trabajo",
    "zh": "不同任务级别的反检测浏览器",
    "ko": "작업 난이도별 안티디텍트 브라우저"
  },
  "/account-shop": {
    "ru": "Магазины аккаунтов, подписок и цифровых товаров",
    "en": "Account, subscription, and digital goods stores",
    "es": "Tiendas de cuentas, suscripciones y productos digitales",
    "zh": "账号、订阅和数字商品商店",
    "ko": "계정, 구독, 디지털 상품 상점"
  },
  "/foreign-cards": {
    "ru": "Зарубежные карты для оплаты сервисов",
    "en": "Foreign cards for service payments",
    "es": "Tarjetas extranjeras para pagar servicios",
    "zh": "用于服务支付的海外卡",
    "ko": "서비스 결제를 위한 해외 카드"
  },
  "/crypto-exchange": {
    "ru": "Обмен крипты онлайн и офлайн",
    "en": "Online and offline crypto exchange",
    "es": "Cambio cripto online y offline",
    "zh": "线上与线下加密货币兑换",
    "ko": "온라인 및 오프라인 암호화폐 환전"
  },
  "/sms-activators": {
    "ru": "SMS-активаторы для регистрации аккаунтов",
    "en": "SMS activators for account registration",
    "es": "Activadores SMS para registrar cuentas",
    "zh": "账号注册用 SMS 接码",
    "ko": "계정 등록용 SMS 인증"
  },
  "/vps": {
    "ru": "VDS/VPS серверы для рабочих задач",
    "en": "VDS/VPS servers for work tasks",
    "es": "Servidores VDS/VPS para tareas de trabajo",
    "zh": "工作任务用 VDS/VPS 服务器",
    "ko": "작업용 VDS/VPS 서버"
  },
  "/social-boost": {
    "ru": "Накрутка и буксы для рефералов",
    "en": "Social boost and task exchanges for referrals",
    "es": "Boost social y bolsas de tareas para referidos",
    "zh": "推荐和任务平台",
    "ko": "추천인용 소셜 부스트와 태스크 플랫폼"
  },
  "/steam-topup": {
    "ru": "Пополнение Steam быстро или через предметы",
    "en": "Steam top-up by login or through items",
    "es": "Recarga Steam por login o con ítems",
    "zh": "通过登录名或物品充值 Steam",
    "ko": "로그인 또는 아이템으로 Steam 충전"
  },
  "/guides": {
    "ru": "Полезные гайды Hopscup",
    "en": "Useful Hopscup guides",
    "es": "Guías útiles de Hopscup",
    "zh": "Hopscup 实用指南",
    "ko": "Hopscup 유용한 가이드"
  },
  "/proxy-vpn/proxywing": {
    "ru": "ProxyWing: IPv4, ISP, Residential и Mobile-прокси",
    "en": "ProxyWing: IPv4, ISP, Residential, and Mobile proxies",
    "es": "ProxyWing: proxies IPv4, ISP, Residential y Mobile",
    "zh": "ProxyWing：IPv4、ISP、Residential 与 Mobile 代理",
    "ko": "ProxyWing: IPv4, ISP, Residential 및 Mobile 프록시"
  },
  "/proxy-vpn/proxyline": {
    "ru": "Proxyline: недорогие IPv4 и IPv6 прокси",
    "en": "Proxyline: affordable IPv4 and IPv6 proxies",
    "es": "Proxyline: proxies IPv4 e IPv6 económicos",
    "zh": "Proxyline：价格实惠的 IPv4 与 IPv6 代理",
    "ko": "Proxyline: 합리적인 IPv4 및 IPv6 프록시"
  },
  "/proxy-vpn/proxy6": {
    "ru": "Proxy6: IPv4, IPv6, Shared IPv4 и MTProto",
    "en": "Proxy6: IPv4, IPv6, Shared IPv4, and MTProto",
    "es": "Proxy6: IPv4, IPv6, Shared IPv4 y MTProto",
    "zh": "Proxy6：IPv4、IPv6、Shared IPv4 与 MTProto",
    "ko": "Proxy6: IPv4, IPv6, Shared IPv4 및 MTProto"
  },
  "/proxy-vpn/mobileproxy": {
    "ru": "MobileProxy: мобильные прокси со сменой IP",
    "en": "MobileProxy: mobile proxies with IP rotation",
    "es": "MobileProxy: proxies móviles con cambio de IP",
    "zh": "MobileProxy：支持更换 IP 的移动代理",
    "ko": "MobileProxy: IP 변경이 가능한 모바일 프록시"
  },
  "/proxy-vpn/proxyshard": {
    "ru": "ShardX (бывший ProxyShard): разные типы прокси в одном сервисе",
    "en": "ShardX (formerly ProxyShard): multiple proxy types in one service",
    "es": "ShardX (formerly ProxyShard): multiple proxy types in one service",
    "zh": "ShardX (formerly ProxyShard): multiple proxy types in one service",
    "ko": "ShardX (formerly ProxyShard): multiple proxy types in one service"
  },
  "/proxy-vpn/proxy-seller": {
    "ru": "Proxy-Seller: большой выбор прокси и гео",
    "en": "Proxy-Seller: a large proxy and location catalog",
    "es": "Proxy-Seller: gran catálogo de proxies y GEO",
    "zh": "Proxy-Seller：丰富的代理和地区目录",
    "ko": "Proxy-Seller: 다양한 프록시와 지역"
  },
  "/proxy-vpn/proxys-io": {
    "ru": "Proxys.io: универсальный каталог прокси",
    "en": "Proxys.io: a versatile proxy catalog",
    "es": "Proxys.io: catálogo universal de proxies",
    "zh": "Proxys.io：综合代理目录",
    "ko": "Proxys.io: 범용 프록시 카탈로그"
  },
  "/proxy-vpn/all-vpn": {
    "ru": "ALL VPN: несколько VPN в одной подписке",
    "en": "ALL VPN: multiple VPN connections in one subscription",
    "es": "ALL VPN: varias conexiones en una suscripción",
    "zh": "ALL VPN：一份订阅包含多种 VPN",
    "ko": "ALL VPN: 하나의 구독으로 여러 VPN 연결"
  },
  "/proxy-vpn/ppl-vpn": {
    "ru": "PPL VPN для повседневного использования",
    "en": "PPL VPN for everyday use",
    "es": "PPL VPN para uso diario",
    "zh": "适合日常使用的 PPL VPN",
    "ko": "일상 사용을 위한 PPL VPN"
  },
  "/proxy-vpn/prostovpn": {
    "ru": "ProstoVPN для нескольких устройств",
    "en": "ProstoVPN for multiple devices",
    "es": "ProstoVPN para varios dispositivos",
    "zh": "适合多设备的 ProstoVPN",
    "ko": "여러 기기용 ProstoVPN"
  },
  "/proxy-vpn/giga-vpn": {
    "ru": "GIGA VPN через Telegram для компьютера и телефона",
    "en": "GIGA VPN through Telegram for desktop and mobile",
    "es": "GIGA VPN por Telegram para ordenador y móvil",
    "zh": "通过 Telegram 使用 GIGA VPN",
    "ko": "Telegram을 통한 GIGA VPN"
  },
  "/proxy-vpn/tochka-g": {
    "ru": "Точка G: VPN-конфиги и прокси для Telegram",
    "en": "Tochka G: VPN configs and Telegram proxy",
    "es": "Tochka G: configuraciones VPN y proxy de Telegram",
    "zh": "Точка G：VPN 配置和 Telegram 代理",
    "ko": "Tochka G: VPN 설정과 Telegram 프록시"
  },
  "/proxy-vpn/giga-dollar-vpn": {
    "ru": "Giga Dollar VPN: тарифы по дням и до 15 устройств",
    "en": "Giga Dollar VPN: daily plans and up to 15 devices",
    "es": "Giga Dollar VPN: tarifas diarias y hasta 15 dispositivos",
    "zh": "Giga Dollar VPN：按日套餐，最多 15 台设备",
    "ko": "Giga Dollar VPN: 일일 요금제와 최대 15대 기기"
  },
  "/proxy-vpn/luchshie-proksi": {
    "ru": proxyGuideMeta.heading
  },
  "/proxy-vpn/luchshie-mobilnye-proksi": {
    "ru": "Лучшие мобильные прокси в 2026 году"
  }
};
