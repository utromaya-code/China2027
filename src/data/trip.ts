import type { Pending } from './content';
import { checkProductionContent } from './production';

export interface PriceTier {
  amount: number;
  /** Для кого эта цена — подпись рядом с суммой. */
  label: string;
}

/**
 * Базовые факты о путешествии — единственный источник правды.
 * Даты, города, контакты и всё, что связано с ценой, берутся отсюда.
 *
 * Поля со значением TODO_CONTENT организатор ещё не подтвердил:
 * на сайте их нет, а сборка печатает, чего не хватает.
 */
export const trip = {
  title: 'Путь в Шангри-Ла',
  country: 'Китай',
  brand: 'Китай 2027',

  dates: {
    start: '2027-03-23',
    end: '2027-04-02',
    human: '23 марта — 2 апреля 2027',
    humanShort: '23.03 — 02.04.2027',
    totalDays: 11,
  },

  start: 'Гуанчжоу',
  finish: 'Лицзян',

  /** Небольшая группа — до 20 человек. Подтверждено организатором. */
  groupSize: 20 as Pending<number>,

  /** Действующие цены за участие. */
  price: {
    tiers: [
      { amount: 2200, label: 'для следующих пяти участников' },
      { amount: 2500, label: 'для остальных участников' },
    ] as Pending<readonly PriceTier[]>,
    currency: 'EUR',
    deposit: 1000 as Pending<number>,
    /** Одноместный номер — по запросу. */
    singleSupplement: 600 as Pending<number>,
  },

  /** Состав — со слов организатора. */
  inclusions: {
    included: [
      'Проживание в отелях на всём маршруте, двухместные номера',
      'Завтраки',
      'Трансферы из аэропорта Гуанчжоу (при прилёте рекомендованным рейсом) и в аэропорт Лицзяна',
      'Все переезды по программе: трансферы, поезд Фошань — Яншо, перелёт Гуйлинь — Лицзян',
      'Тренировка винчуна, пуджа в Сонгцзанлине и практики по программе',
      'Сопровождение ведущих от первого до последнего дня',
    ] as Pending<readonly string[]>,
    excluded: [
      'Перелёт в Китай и обратно',
      'Входные билеты в парки, монастыри и на канатную дорогу Юйлуна',
      'Обеды и ужины',
      'Страховка',
      'Активности по выбору: аренда скутера, пещера, квадроциклы',
      'Сувениры и личные расходы',
    ] as Pending<readonly string[]>,
  },

  payment: {
    schedule: 'Остаток — по графику, детали при записи.' as Pending<string>,
    refundPolicy: 'Предоплату вернём, если вы откажетесь от поездки не позднее чем за два месяца до старта — до 23 января 2027 года.' as Pending<string>,
  },

  /**
   * Адрес приёма заявок — переменная окружения PUBLIC_LEAD_FORM_ENDPOINT.
   * Пока не задан, форма передаёт заявку готовым сообщением в Telegram.
   */
  formEndpoint: import.meta.env.PUBLIC_LEAD_FORM_ENDPOINT ?? '',

  contacts: {
    telegram: 'https://t.me/vsemaya',
    telegramHandle: '@vsemaya',
    practiceTelegram: 'https://t.me/barinov_dao',
  },
} as const;

export function formatTripPrice(amount: number) {
  const currency = trip.price.currency;
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}

export const hero = {
  kicker: 'Авторское путешествие',
  lead: 'Цигун и винчун, три дня в горах Яншо и сплав на бамбуковых плотах. В Шангри-Ла встретим закат у храма Байцзи.',
  cta: 'Хочу поехать',
  secondary: 'Программа по дням',
  views: [
    { photo: 'yangshuo-valley', place: 'Долина Яншо', alt: 'Река среди полей и зелёных карстовых пиков Яншо с высоты', focus:'50% 45%' },
    { photo: 'xingping-spring', place: 'Река Ли, Синпин', alt: 'Утренний свет на реке Ли, скалы и бамбук у воды в окрестностях Яншо', focus:'54% 55%' },
    { photo: 'yulong-evening', place: 'Закат на реке Юйлун', alt: 'Бамбуковый плот и отражение закатного неба в реке Юйлун', focus:'36% 50%' },
    { photo: 'songzanlin-smoke', place: 'Монастырь Сонгцзанлин', alt: 'Золотые крыши монастыря Сонгцзанлин в Шангри-Ла', focus:'50% 44%' },
    { photo: 'lijiang-snow-street', place: 'Старый Лицзян', alt: 'Заснеженные вершины Юйлуна над крышами Лицзяна', focus:'62% 40%' },
  ],
} as const;

/** Профиль высот маршрута. */
export const manifesto = {
  title: 'Высота по дням',
  lead: 'Первые пять дней проведём на юге Китая. На шестой день поднимемся в Шангри-Ла на высоту 3 300 метров. В Лицзяне можно будет выбрать подъём к леднику или прогулку по старому городу.',
  note: 'Высоты — над уровнем моря. Ледник Юйлун — по желанию, в последний полный день.',
} as const;

checkProductionContent([
  { path: 'trip.price.tiers', value: trip.price.tiers, need: 'стоимость участия' },
  { path: 'trip.price.deposit', value: trip.price.deposit, need: 'размер предоплаты для брони' },
  {
    path: 'trip.price.singleSupplement',
    value: trip.price.singleSupplement,
    need: 'доплата за одноместное размещение',
  },
  {
    path: 'trip.inclusions.included',
    value: trip.inclusions.included,
    need: 'что входит в стоимость',
  },
  {
    path: 'trip.inclusions.excluded',
    value: trip.inclusions.excluded,
    need: 'что не входит в стоимость',
  },
  { path: 'trip.groupSize', value: trip.groupSize, need: 'размер группы' },
  { path: 'trip.payment.refundPolicy', value: trip.payment.refundPolicy, need: 'условия возврата предоплаты' },
  {
    path: 'trip.formEndpoint',
    value: trip.formEndpoint,
    need: 'адрес приёма заявок в переменной PUBLIC_LEAD_FORM_ENDPOINT',
  },
]);
