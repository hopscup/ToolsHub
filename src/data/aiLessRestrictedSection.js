const localized = (ru, en) => ({ ru, en, es: en, zh: en, ko: en });

export const lessRestrictedFilter = 'AILessRestricted';
export const lessRestrictedDisclaimer = localized([
  'Эти сервисы генерируют почти любые видео, фото и код. Раздел размещён в ознакомительных целях.',
  'Дипфейки реальных людей, интимные изображения без согласия и вредоносный код могут принести вам ответственность. За то, что вы генерируете, отвечаете вы.',
], [
  'These services can generate a wide range of videos, images and code. This section is for informational purposes.',
  'Deepfakes of real people, non-consensual intimate images and malicious code can get you into legal trouble. You are responsible for what you generate.',
]);
export const creativeUseDisclaimer = localized(
  'Для творчества и работы, а не для дипфейков реальных людей и вредоносного кода: за такое можно получить ответственность.',
  'For creative and professional work, not for deepfakes of real people or malicious code: that can get you into legal trouble.',
);
export const lessRestrictedSubtitle = localized(
  'Нейросети с минимальной цензурой: фото, видео, тексты и код без лишних отказов от моделей.',
  'AI with minimal censorship: images, video, text and code without needless refusals.',
);

export const lessRestrictedLanding = {
  id: 'ai-less-restricted', route: '/ai/bez-ogranicheniy', category: 'AI', subFilter: lessRestrictedFilter,
  eyebrow: localized('Без ограничений', 'Fewer restrictions'),
  title: localized('Нейросети с меньшими ограничениями | Hopscup', 'AI tools with fewer restrictions | Hopscup'),
  description: localized(lessRestrictedDisclaimer.ru[0], lessRestrictedDisclaimer.en[0]),
  heading: localized('Без ограничений', 'Fewer restrictions'),
  heroHeading: localized("Hopscup's Tools Hub", "Hopscup's Tools Hub"),
  heroIntro: lessRestrictedSubtitle,
  intro: localized('', ''), points: localized([], []), keywords: localized('', ''),
  linkLabel: localized('Без ограничений', 'Fewer restrictions'),
  items: ['Sogni', 'Numes', 'GhostMetal'],
  serviceLinks: { Sogni: '/ai/sogni', Numes: '/ai/numes', GhostMetal: '/ai/ghostmetal' },
};
