import { creativeUseDisclaimer, lessRestrictedFilter } from './aiLessRestrictedSection.js';
const localized = (ru, en) => ({ ru, en, es: en, zh: en, ko: en });
const foreignCard = (text, precededBy) => ({ text, precededBy, href: '/foreign-cards', wholeWord: true });
const foreignCardPayment = localized('Зарубежная карта', 'Foreign card');
const foreignCardGuide = { href: '/foreign-cards', label: localized('Как оплатить зарубежный сервис из России', 'Paying for international services from Russia') };

export const lessRestrictedPages = [
  {
    id: 'ai-sogni', slug: 'sogni', name: 'Sogni', category: 'AI', subCategory: lessRestrictedFilter,
    url: 'https://app.sogni.ai/?code=paulessf', logo: '/ai-sogni.webp',
    title: localized('Sogni: отзыв, ИИ без цензуры для фото и видео | Hopscup', 'Sogni review: uncensored AI images and video | Hopscup'),
    heading: localized('Sogni', 'Sogni'),
    description: localized('Мой отзыв о Sogni: генерация фото и видео на 160+ моделях прямо в браузере, без Stable Diffusion и своей видеокарты. Seedream, видео, модели без цензуры и с меньшими ограничениями, цены от пары центов за фото.', 'My review of Sogni: 160+ image and video models in your browser, without a local GPU or Stable Diffusion setup. Seedream, video and uncensored models with fewer restrictions, from a few cents per image.'),
    details: {
      types: localized('Изображения, видео', 'Images, video'),
      models: localized('Seedream 5.5, Wan, Seedance 2.5 и др.', 'Seedream 5.5, Wan, Seedance 2.5 and more'),
      paymentMethods: foreignCardPayment,
    },
    editorial: {
      inlineLinks: localized([foreignCard('зарубежной картой', 'Оплата ')], [foreignCard('foreign card', 'Pay with a ')]),
      title: localized('Sogni: отзыв, ИИ без цензуры для фото и видео | Hopscup', 'Sogni review: uncensored AI images and video | Hopscup'),
      description: localized("Sogni это генерация картинок и видео прямо в браузере. Не нужно ставить Stable Diffusion, разбираться с ComfyUI или иметь мощную видеокарту: всё считается у них.\n\nГлавное отличие: здесь больше 50 моделей без цензуры. Они спокойно делают 18+, хоррор, кровь и мрачные сюжеты, на которых обычные генераторы упираются в фильтр.\n\nВсего внутри 160+ моделей. Я использую Sogni в первую очередь для фоток.", "Sogni generates images and video in your browser. There is no need to install Stable Diffusion, learn ComfyUI or own a powerful GPU: the service runs the models for you.\n\nThe main difference is that it offers over 50 uncensored models. They handle adult content, horror, blood and dark stories that other generators often filter out.\n\nThere are 160+ models in total. I use Sogni mainly for photos."),
      capabilities: localized([
        "160+ open-source моделей для фото в одном месте.",
        "Генерация видео из картинки через Wan и Seedance 2.5.",
        "Работает в браузере, на ПК и в приложении, без установки моделей.",
        "50+ моделей без цензуры, в том числе Seedream и Seedance. Фильтр Sensitive Content выключается в настройках аккаунта (Content preferences) после подтверждения, что вам есть 18.",
        "Seedream 5.5, одна из лучших сейчас моделей для реалистичных фото.",
      ], [
        "160+ open-source image models in one place.",
        "Image-to-video generation with Wan and Seedance 2.5.",
        "Browser, desktop and app access without installing models.",
        "50+ uncensored models, including Seedream and Seedance. You can turn off Sensitive Content under Content preferences in your account settings after confirming you are 18 or older.",
        "Seedream 5.5 is one of the strongest current options for realistic photos.",
      ]),
      pricing: localized([
        "Есть бесплатный доступ к части моделей.",
        "Фото выходит примерно в 3 цента.",
        "С выключенным фильтром бесплатные кредиты не работают: нужен тариф Unlimited ($20 в месяц, первые 3 дня бесплатно) или пакеты Premium Spark от $1.99.",
        "Видео дороже фото в разы: оживление картинки ест заметно больше.",
        "Оплата зарубежной картой.",
      ], [
        "Some models have a free tier.",
        "An image costs around three cents.",
        "Free credits do not work with the filter off: use Unlimited ($20 per month, with the first three days free) or Premium Spark packs starting at $1.99.",
        "Animating an image costs considerably more than generating a still.",
        "Pay with a foreign card.",
      ]),
      bestFor: localized([
        "Генерации реалистичных фото без возни с Stable Diffusion на своём ПК.",
        "Коротких видео из готовой картинки.",
        "Артов 18+, хоррора и мрачной стилистики, где обычные генераторы режут картинку фильтром.",
      ], [
        "Realistic photos without a local Stable Diffusion setup.",
        "Short videos from an existing image.",
        "Adult art, horror and dark aesthetics that ordinary generators often filter.",
      ]),
      considerations: localized([
        creativeUseDisclaimer.ru,
        "Для Seedream и Seedance без цензуры сервис один раз просит принять отдельное соглашение о согласии на использование внешности.",
        "Качество сильно зависит от промпта и выбранной модели.",
        "Самые сильные модели только на платном тарифе.",
      ], [
        creativeUseDisclaimer.en,
        "For uncensored Seedream and Seedance, the service asks you once to accept a separate agreement on consent to use a likeness.",
        "Quality depends heavily on the prompt and model.",
        "The strongest models require paid access.",
      ]),
      gettingStarted: localized([
        "Заходите по ссылке и регистрируетесь.",
        "Берёте Unlimited или пакет Premium Spark. Для моделей без цензуры выключаете фильтр в Content preferences и подтверждаете, что вам есть 18.",
        "Пишете промпт и генерируете, для видео берёте готовое фото.",
      ], [
        "Open the link and create an account.",
        "Choose Unlimited or a Premium Spark pack. For uncensored models, turn off the filter under Content preferences and confirm you are 18 or older.",
        "Enter a prompt, or use an existing image to make a video.",
      ]),
      verdict: localized("Мой выбор для генерации картинок: большой выбор современных моделей, включая модели без цензуры, работает в браузере и выходит бюджетно. Для топового качества и моделей без фильтра нужен платный тариф, но цена всё равно лояльная.", "My pick for affordable browser-based image generation, with a wide selection of modern models including uncensored ones. The best quality and unfiltered models require paid access, but pricing is still reasonable."),
      links: [
        { href: '/ai', label: localized('Другие сервисы с нейросетями из России', 'More AI services accessible from Russia') },
        foreignCardGuide,
      ],
    },
  },
  {
    id: 'ai-numes', slug: 'numes', name: 'Numes', category: 'AI', subCategory: lessRestrictedFilter,
    url: 'https://numes.ai/', logo: '/ai-numes.webp',
    title: localized('Numes: отзыв, нейросети без цензуры по одному API | Hopscup', 'Numes review: uncensored AI models through one API | Hopscup'),
    heading: localized('Numes', 'Numes'),
    description: localized('Мой отзыв о Numes: маркетплейс нейросетей, где через один API доступны десятки текстовых моделей, включая бесплатные и модели без цензуры с меньшими ограничениями. Оплата зарубежной картой, подключается к OpenCode.', 'My review of Numes: dozens of text models through one API, including free and uncensored models with fewer restrictions. Pay with a foreign card and connect it to OpenCode.'),
    details: {
      types: localized('Тексты, код', 'Text, code'),
      models: localized('DeepSeek, GLM, Kimi и др.', 'DeepSeek, GLM, Kimi and more'),
      paymentMethods: foreignCardPayment,
    },
    editorial: {
      inlineLinks: localized(
        [foreignCard('зарубежной картой', 'Оплата '), foreignCard('зарубежной картой', 'Оплата в долларах ')],
        [foreignCard('foreign card', 'Payment is by '), foreignCard('foreign card', 'Pay in US dollars with a ')],
      ),
      title: localized('Numes: отзыв, нейросети без цензуры по одному API | Hopscup', 'Numes review: uncensored AI models through one API | Hopscup'),
      description: localized("Numes это маркетплейс нейросетей: через один API вы получаете доступ сразу к десяткам моделей для текста и кода. Платформа сама выбирает, где дешевле и быстрее выполнить запрос.\n\nЕсть платные модели и полностью бесплатные, в том числе с пометкой Uncensored. Это версии без цензуры: они почти не отказывают на мате, жёсткой художке и острых темах.\n\nОплата зарубежной картой.", "Numes is an AI model marketplace with a single API for dozens of text and coding models. It routes requests to providers based on price and speed.\n\nThere are paid and completely free models, including versions marked Uncensored. These models rarely refuse profanity, intense fiction or sensitive topics.\n\nPayment is by foreign card."),
      capabilities: localized([
        "Один API-ключ на десятки моделей: DeepSeek, GLM, Kimi и другие.",
        "Бесплатные модели с ограничениями по скорости, в том числе Uncensored, то есть без цензуры.",
        "Подключается к OpenCode: нейросеть работает с файлами проекта и командами на ПК, а сами модели считаются в облаке.",
        "Можно пользоваться и через веб-чат на сайте, без своего приложения.",
        "Оплата в долларах зарубежной картой.",
      ], [
        "One API key for DeepSeek, GLM, Kimi and dozens of other models.",
        "Rate-limited free models, including uncensored options.",
        "Connects to OpenCode for working with local project files and commands while the models run in the cloud.",
        "A browser chat is available without building your own app.",
        "Pay in US dollars with a foreign card.",
      ]),
      pricing: localized([
        'Предоплата: кладёте баланс и платите за запросы.',
        'Модели дешёвые, например DeepSeek V4.1 Flash около 0.30$ за миллион токенов на входе.',
        'Часть моделей доступна бесплатно, но с лимитами.',
      ], ['Prepaid balance with usage-based billing.', 'Low-cost models: DeepSeek V4.1 Flash is around $0.30 per million input tokens.', 'Some models are free, subject to limits.']),
      bestFor: localized([
        "Тем, кому нужно много моделей в одном месте по одному ключу.",
        "Коду и агентским задачам через OpenCode.",
        "Текстам и художке, где ChatGPT и Claude отказываются отвечать.",
        "Тем, кто платит зарубежной картой из России.",
      ], [
        "Accessing many models with one key.",
        "Coding and agent workflows through OpenCode.",
        "Writing and fiction that ChatGPT and Claude refuse to handle.",
        "Users paying with a foreign card from Russia.",
      ]),
      considerations: localized([
        creativeUseDisclaimer.ru,
        'Бесплатные модели заметно медленнее платных. Для нормальной скорости берите платную, тут недорого.',
        'Для кода нужен клиент вроде OpenCode. Для обычных вопросов хватает веб-чата на сайте.',
      ], [creativeUseDisclaimer.en, 'Free models are noticeably slower. Paid models are inexpensive and a better choice for responsive work.', 'Use a client such as OpenCode for coding; the browser chat is enough for everyday questions.']),
      gettingStarted: localized([
        'Регистрируетесь, пополняете баланс зарубежной картой.',
        'Создаёте API-ключ.',
        'Вставляете ключ в OpenCode или своё приложение и выбираете модель.',
      ], ['Register and add funds with a foreign card.', 'Create an API key.', 'Paste the key into OpenCode or your app and select a model.']),
      verdict: localized('Удобно, когда нужно много моделей по одному ключу. Для серьёзной работы брал бы платные модели из-за скорости, благо цены тут невысокие.', 'Convenient for using many models with a single key. I would choose paid models for serious work because they are faster and still inexpensive.'),
      links: [{ href: '/ai', label: localized('Другие нейросети из России', 'More AI tools accessible from Russia') }, foreignCardGuide],
    },
  },
];

const ghostmetalTitle = localized("GhostMetal: DeepSeek, GLM и Qwen без логов | Hopscup", 'GhostMetal: private DeepSeek, GLM and Qwen | Hopscup');
const ghostmetalDescription = localized(
  "Обзор GhostMetal: DeepSeek 4.1, GLM-5.3 и Qwen-3.8 без цензуры на собственных видеокартах сервиса, промпты не хранятся, чат и API в формате OpenAI, 20 кредитов на тест.",
  'GhostMetal review: uncensored DeepSeek 4.1, GLM-5.3 and Qwen-3.8 on owned GPUs, no prompt logs, chat and an OpenAI-compatible API, and 20 trial credits.',
);

export const withLessRestrictedGhostmetal = page => page.id !== 'ai-ghostmetal' ? page : {
  ...page,
  title: ghostmetalTitle,
  description: ghostmetalDescription,
  subCategories: [...(page.subCategories || []), lessRestrictedFilter],
  details: {
    ...page.details,
    types: localized('Тексты, код, картинки', 'Text, code, images'),
    models: localized('DeepSeek, GLM, Qwen и др.', 'DeepSeek, GLM, Qwen and more'),
  },
  editorial: {
    ...page.editorial,
    title: ghostmetalTitle,
    description: localized(
      page.editorial.description.ru.replace('GhostMetal запускает GLM и Qwen на собственных видеокартах', 'GhostMetal запускает DeepSeek, GLM и Qwen на собственных видеокартах'),
      'Private DeepSeek, GLM and Qwen chat and OpenAI-compatible API, owned hardware and 20 test credits.',
    ),
    bestFor: localized(
      [...page.editorial.bestFor.ru, "Текстам и задачам, на которых ChatGPT и Claude отказываются отвечать."],
      [...page.editorial.bestFor.en, 'Writing and tasks that ChatGPT and Claude refuse to handle.'],
    ),
    inlineLinks: localized([foreignCard('зарубежная', 'нужна ')], [foreignCard('foreign card', 'Crypto or ')]),
    considerations: localized([
      ...page.editorial.considerations.ru,
      creativeUseDisclaimer.ru,
    ], [...page.editorial.considerations.en, creativeUseDisclaimer.en]),
    capabilities: localized([
      "Открытые модели DeepSeek 4.1, GLM-5.3, Qwen-3.8 и другие. DeepSeek стоит моделью по умолчанию.",
      ...page.editorial.capabilities.ru.slice(1),
      "Без цензуры: на платных ключах ответы не фильтруются. Мат, жёсткая художка, 18+ тексты для взрослых и спорные темы проходят без отказов. Пробный чат при этом с фильтром.",
      "На платном аккаунте есть генерация картинок (Qwen-Image, FLUX.3 Klein, Krea 2) и озвучка.",
      'Есть API: модели можно подключить к OpenCode и работать с файлами проекта на ПК, а сами модели считаются в облаке.',
    ], [
      'Open models include DeepSeek 4.1, GLM-5.3 and Qwen-3.8. DeepSeek is the default.',
      'Browser chat and an OpenAI-compatible API.',
      ...page.editorial.capabilities.en.slice(1),
      'Paid keys return unfiltered responses, including profanity, intense fiction, adult writing and controversial topics. The trial chat is filtered.',
      'Paid accounts include image generation (Qwen-Image, FLUX.3 Klein, Krea 2) and voiceover.',
      'An API lets you connect the models to OpenCode to work with local project files while the models run in the cloud.',
    ]),
  },
};
