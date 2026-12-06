export const currentUser = {
  name: 'Анна Воронцова',
  city: 'Красноярск',
  email: 'anna@example.com',
  experience: 'Несколько многодневных походов',
  about: 'Хожу в горы, люблю походы выходного дня на 2–4 дня.',
  visible: true,
  memberSince: '2027-03-14',
  lastLogin: '2027-09-05',
}

export const trips = [
  {
    id: 'arhyz',
    title: 'Архыз: к Софийским озёрам',
    shortTitle: 'Архыз',
    region: 'Карачаево-Черкесия',
    startDate: '2027-09-12',
    endDate: '2027-09-14',
    distance: 18.4,
    days: 3,
    capacity: 8,
    joined: 6,
    difficulty: 'Средняя',
    status: 'published',
    description: 'Три дня в горах, ночёвки в палатках, подъём к Софийским водопадам.',
    price: 6400,
    accent: '#1F4A3B',
  },
  {
    id: 'ergaki',
    title: 'Ергаки: озеро Светлое',
    shortTitle: 'Ергаки',
    region: 'Красноярский край',
    startDate: '2027-09-18',
    endDate: '2027-09-20',
    distance: 26.5,
    days: 3,
    capacity: 6,
    joined: 2,
    difficulty: 'Средняя',
    status: 'published',
    description: 'Хвойная тайга, скалы-киты и ночь у Светлого озера.',
    price: 7400,
    accent: '#8FA05B',
  },
  {
    id: 'ladoga',
    title: 'Ладожские шхеры',
    shortTitle: 'Ладога',
    region: 'Ленинградская область',
    startDate: '2027-08-21',
    endDate: '2027-08-23',
    distance: 24,
    days: 3,
    capacity: 6,
    joined: 4,
    difficulty: 'Низкая',
    status: 'published',
    description: 'Гранитные острова, стоянки у воды и лёгкие переходы.',
    price: 5200,
    accent: '#3E6B7A',
  },
  {
    id: 'kamchatka',
    title: 'Камчатка: Авачинский вулкан',
    shortTitle: 'Камчатка',
    region: 'Камчатский край',
    startDate: '2027-10-02',
    endDate: '2027-10-07',
    distance: 46,
    days: 6,
    capacity: 8,
    joined: 3,
    difficulty: 'Высокая',
    status: 'published',
    description: 'Восхождение на Авачинский, океан и горячие источники.',
    price: 12500,
    accent: '#B4653F',
  },
  {
    id: 'krym',
    title: 'Крым: Чатыр-Даг',
    shortTitle: 'Крым',
    region: 'Республика Крым',
    startDate: '2027-11-13',
    endDate: '2027-11-15',
    distance: 21.6,
    days: 3,
    capacity: 6,
    joined: 5,
    difficulty: 'Средняя',
    status: 'published',
    description: 'Плато, пещеры и панорамы утренних гор.',
    price: 4800,
    accent: '#6B8F80',
  },
  {
    id: 'baikal',
    title: 'Байкал: Большая Байкальская тропа',
    shortTitle: 'Байкал',
    region: 'Иркутская область',
    startDate: '2027-07-05',
    endDate: '2027-07-09',
    distance: 52,
    days: 5,
    capacity: 8,
    joined: 6,
    difficulty: 'Средняя',
    status: 'published',
    description: 'Пять дней по береговой линии с ночёвками у Байкала.',
    price: 9700,
    accent: '#7A6A45',
  },
]

export const members = [
  { id: 'member-anna', name: 'Анна Воронцова', role: 'Организатор', status: 'approved' },
  { id: 'member-pavel', name: 'Павел Дорохов', role: 'Участник', status: 'approved' },
  { id: 'member-lena', name: 'Лена Миронова', role: 'Участник', status: 'approved' },
  { id: 'member-maria', name: 'Мария Смирнова', role: 'Участник', status: 'approved' },
  { id: 'member-oleg', name: 'Олег Ким', role: 'Участник', status: 'approved' },
  { id: 'member-nastya', name: 'Настя Крылова', role: 'Участник', status: 'approved' },
]

export const applications = [
  {
    id: 'application-maryam',
    tripId: 'arhyz',
    name: 'Марьям Савельева',
    experience: 'Несколько походов выходного дня',
    comment: 'Могу взять часть общего снаряжения.',
    summary: 'есть опыт ПВД',
    status: 'pending',
    datesConfirmed: true,
    submitted: '2027-09-04',
    mine: false,
  },
  {
    id: 'application-ivan',
    tripId: 'arhyz',
    name: 'Иван Белов',
    experience: 'Первый поход',
    comment: 'Готов помочь с закупкой продуктов.',
    summary: 'первый поход',
    status: 'pending',
    datesConfirmed: true,
    submitted: '2027-09-05',
    mine: false,
  },
]

export const routePoints = [
  { id: 'point-start', title: 'Ледниковая ферма', kind: 'start' },
  { id: 'point-pass', title: 'Перевал Иркиз', kind: 'middle' },
  { id: 'point-finish', title: 'Софийские озёра', kind: 'finish' },
]

export const routeDistance = 18.4

export const gearItems = [
  { id: 'gear-tent', title: 'Палатка', category: 'Групповое', quantity: 1, owner: 'Марьям Савельева', done: true },
  { id: 'gear-stove', title: 'Горелка', category: 'Групповое', quantity: 2, owner: 'Лена Миронова', done: true },
  { id: 'gear-kit', title: 'Аптечка', category: 'Общественное', quantity: 1, owner: 'Не назначен', done: false },
  { id: 'gear-sleeping', title: 'Спальник', category: 'Личное', quantity: 1, owner: 'Анна Воронцова', done: true },
  { id: 'gear-mat', title: 'Коврик', category: 'Личное', quantity: 1, owner: 'Анна Воронцова', done: true },
  { id: 'gear-poles', title: 'Треккинговые палки', category: 'Личное', quantity: 2, owner: 'Павел Дорохов', done: true },
  { id: 'gear-headlamp', title: 'Фонарь налобный', category: 'Личное', quantity: 1, owner: 'Олег Ким', done: true },
  { id: 'gear-pot', title: 'Котелок', category: 'Групповое', quantity: 2, owner: 'Мария Смирнова', done: true },
  { id: 'gear-gas', title: 'Газ', category: 'Групповое', quantity: 3, owner: 'Павел Дорохов', done: false },
  { id: 'gear-filter', title: 'Фильтр для воды', category: 'Общественное', quantity: 1, owner: 'Не назначен', done: false },
  { id: 'gear-repair', title: 'Ремонтный набор', category: 'Общественное', quantity: 1, owner: 'Анна Воронцова', done: false },
  { id: 'gear-thermos', title: 'Термос', category: 'Личное', quantity: 1, owner: 'Настя Крылова', done: false },
]

export const tasks = [
  { id: 'task-transfer', title: 'Оплатить трансфер', due: '2027-09-01', owner: 'Анна Воронцова', status: 'Запланировано', done: false },
  { id: 'task-gear', title: 'Собрать групповое снаряжение', due: '2027-09-06', owner: 'Лена Миронова', status: 'Запланировано', done: false },
  { id: 'task-weather', title: 'Проверить прогноз погоды', due: '2027-09-10', owner: 'Анна Воронцова', status: 'Запланировано', done: false },
  { id: 'task-food', title: 'Купить продукты', due: '2027-09-11', owner: 'Мария Смирнова', status: 'Запланировано', done: false },
  { id: 'task-route', title: 'Согласовать маршрут с гидом', due: '2027-08-30', owner: 'Анна Воронцова', status: 'Готово', done: true },
]

export const expenses = [
  { id: 'expense-transfer', title: 'Трансфер', amount: 28000, category: 'Транспорт', split: 'Поровну на 8 участников' },
  { id: 'expense-food', title: 'Продукты', amount: 23200, category: 'Питание', split: 'Поровну на 8 участников' },
]

export const messages = [
  { id: 'message-1', author: 'Павел Дорохов', time: '09:45', text: 'Подтверждаю трансфер в сентябре?', channel: 'Группа похода', own: false },
  { id: 'message-2', author: 'Анна Воронцова', time: '10:05', text: 'Да, уточнил 12–14, водитель свободен.', channel: 'Группа похода', own: true },
  { id: 'message-3', author: 'Лена Миронова', time: '10:12', text: 'Заберу общее снаряжение из гаража в пятницу.', channel: 'Группа похода', own: false },
  { id: 'message-4', author: 'Мария Смирнова', time: '10:20', text: 'Продукты закуплю 11 сентября, скину чек в группу.', channel: 'Группа похода', own: false },
]

export const notifications = [
  { id: 'notification-1', text: 'Марьям Савельева подала заявку', date: 'сегодня', unread: true },
  { id: 'notification-2', text: 'Срок оплаты трансфера — 01.09', date: 'вчера', unread: true },
  { id: 'notification-3', text: 'Маршрут обновлён: добавлен перевал Иркиз', date: '2 сентября', unread: false },
]

export const notificationPreferences = {
  events: 'Заявки и изменения маршрута',
  channels: { app: true, email: false },
  reminder: 'За 24 часа до срока',
}

export const experienceOptions = [
  'Первый поход',
  'Несколько походов выходного дня',
  'Несколько многодневных походов',
  'Много походов, в том числе категорийные',
]

export const gearCategories = ['Личное', 'Групповое', 'Общественное']

export const taskStatuses = ['Запланировано', 'В работе', 'Готово']

export const memberRoles = ['Участник', 'Помощник организатора', 'Организатор']

export const expenseCategories = ['Транспорт', 'Питание', 'Снаряжение', 'Проживание', 'Прочее']

export const eventOptions = ['Заявки и изменения маршрута', 'Только заявки', 'Все события похода']

export const reminderOptions = ['За 24 часа до срока', 'За 3 дня до срока', 'Не напоминать']

export const channelOptions = [
  { key: 'app', label: 'В приложении' },
  { key: 'email', label: 'По электронной почте' },
]

export const ratingLabels = {
  1: 'Ужасно',
  2: 'Плохо',
  3: 'Нормально',
  4: 'Хорошо',
  5: 'Отлично',
}
