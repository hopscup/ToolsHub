import { creativeUseDisclaimer, lessRestrictedFilter } from './aiLessRestrictedSection.js';
const localized = (ru, en) => ({ ru, en, es: en, zh: en, ko: en });
const foreignCard = (text, precededBy) => ({ text, precededBy, href: '/foreign-cards', wholeWord: true });
const foreignCardPayment = localized('Зарубежная карта', 'Foreign card');
const foreignCardGuide = { href: '/foreign-cards', label: localized('Как оплатить зарубежный сервис из России', 'Paying for international services from Russia') };

const huggingFaceTitle = localized("Hugging Face: отзыв, модели без цензуры бесплатно | Hopscup", "Hugging Face review: free uncensored models | Hopscup");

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
  {
    id: 'ai-huggingface', slug: 'hugging-face', name: 'Hugging Face', category: 'AI', subCategory: lessRestrictedFilter,
    url: 'https://huggingface.co/', logo: '/ai-huggingface.webp',
    title: huggingFaceTitle,
    heading: localized('Hugging Face', 'Hugging Face'),
    description: localized("Мой отзыв о Hugging Face: больше миллиона открытых нейросетей, версии без цензуры (uncensored, abliterated), которые можно скачать и запустить у себя на ПК через LM Studio или Ollama. Бесплатно, PRO за $9.", "My Hugging Face review: download over a million open models, including uncensored and abliterated versions for LM Studio or Ollama. Downloads are free and PRO is $9."),
    details: {
      types: localized('Открытые модели, локально', 'Open models, local use'),
      models: localized('Llama, Qwen, Mistral и др.', 'Llama, Qwen, Mistral and more'),
      paymentMethods: localized('Бесплатно, PRO зарубежной картой', 'Free, PRO requires a foreign card'),
    },
    editorial: {
      title: huggingFaceTitle,
      inlineLinks: localized(
        [foreignCard('зарубежной картой', 'PRO оплачивается '), { text: 'Numes', href: '/ai/numes', wholeWord: true }, { text: 'Ghostmetal', href: '/ai/ghostmetal', wholeWord: true }],
        [foreignCard('foreign card', 'Pay for PRO with a '), { text: 'Numes', href: '/ai/numes', wholeWord: true }, { text: 'Ghostmetal', href: '/ai/ghostmetal', wholeWord: true }],
      ),
      description: localized("Hugging Face это главная библиотека открытых нейросетей. Тут лежат почти все модели, которые можно скачать и запустить у себя, регистрация и скачивание бесплатные.\n\nДля этой вкладки главное: тут полно версий без цензуры. Их ищут по словам uncensored и abliterated, это обычные Llama, Qwen или Mistral, у которых убраны отказы.\n\nМодель работает у вас на ПК, поэтому нет ни фильтров сервиса, ни логов на чужом сервере.", "Hugging Face is the main library for open AI models. You can download and run nearly any model you find here, and both registration and downloads are free.\n\nFor this category, the main draw is how many uncensored versions it hosts. Search for uncensored or abliterated to find versions of familiar models such as Llama, Qwen or Mistral with fewer refusals.\n\nThe model runs on your own computer, so there are no service-side filters or server logs."),
      capabilities: localized([
        "Больше миллиона открытых моделей для текста, кода, картинок и звука.",
        "Версии без цензуры: в поиске пишете uncensored или abliterated.",
        "Файлы GGUF для LM Studio и Ollama: скачали, открыли, работает даже без интернета.",
        "Spaces: готовые демки нейросетей прямо в браузере, многие бесплатно.",
        "API к части моделей через Inference Providers.",
      ], [
        "Over a million open models for text, code, images and audio.",
        "Find uncensored versions by searching for uncensored or abliterated.",
        "Download GGUF files for LM Studio and Ollama and run them offline.",
        "Spaces offers ready-to-use browser demos, many of them free.",
        "Access some models by API through Inference Providers.",
      ]),
      pricing: localized([
        "Скачивание моделей и большинство Spaces бесплатно.",
        "PRO $9 в месяц: больше бесплатного GPU в Spaces и около $2 в месяц на запросы к API.",
        "PRO оплачивается зарубежной картой.",
      ], [
        "Model downloads and most Spaces are free.",
        "PRO costs $9 a month and includes more free GPU time in Spaces and about $2 a month in API credits.",
        "Pay for PRO with a foreign card.",
      ]),
      bestFor: localized([
        "Тем, у кого есть видеокарта и кто хочет модель без цензуры у себя, без подписок.",
        "Текстам, художке и коду, где ChatGPT и Claude отказываются отвечать.",
        "Попробовать модель в Spaces перед тем, как качать.",
      ], [
        "People with a GPU who want to run an uncensored model locally without a subscription.",
        "Writing, fiction and coding tasks that ChatGPT or Claude decline.",
        "Trying a model in Spaces before downloading it.",
      ]),
      considerations: localized([
        "Для творчества и работы, а не для дипфейков реальных людей и вредоносного кода: за такое можно получить ответственность.",
        "Нужна своя видеокарта. В сжатом виде (Q4) модели 7-8B идут на 8 ГБ видеопамяти, 12-14B на 12-16 ГБ, около 30B на 24 ГБ.",
        "Версии без цензуры бывают чуть слабее оригинала: снятие отказов задевает качество.",
        "Перед скачиванием читайте карточку модели: там лицензия и требования к железу.",
      ], [
        "For creative and professional work, not for deepfakes of real people or malicious code: that can get you into legal trouble.",
        "You need your own GPU. Quantized Q4 models with 7-8B parameters run on 8 GB of VRAM; 12-14B models need 12-16 GB, and models around 30B need 24 GB.",
        "Uncensored versions can perform slightly worse than the originals because removing refusals can affect quality.",
        "Read the model card before downloading for licensing and hardware requirements.",
      ]),
      gettingStarted: localized([
        "Ставите LM Studio или Ollama.",
        "На Hugging Face ищете модель с пометкой uncensored или abliterated в формате GGUF, под объём своей видеопамяти.",
        "Скачиваете файл, открываете в LM Studio и пишете промпт.",
      ], [
        "Install LM Studio or Ollama.",
        "On Hugging Face, find a GGUF model marked uncensored or abliterated that fits your GPU memory.",
        "Download the file, open it in LM Studio and enter a prompt.",
      ]),
      verdict: localized("Бесплатный вариант для тех, у кого есть видеокарта: модель без цензуры работает у вас, без подписок и чужих фильтров. Без мощной видеокарты проще взять Numes или Ghostmetal.", "A free option if you have a GPU: the uncensored model runs locally, without subscriptions or someone else's filters. Without a powerful GPU, Numes or Ghostmetal is easier."),
      links: [
        { href: '/ai/bez-ogranicheniy', label: localized('Другие нейросети без ограничений', 'More AI tools with fewer restrictions') },
        foreignCardGuide,
      ],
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
