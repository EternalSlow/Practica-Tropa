import { computed, reactive } from 'vue'
import {
  applications as initialApplications,
  currentUser,
  expenses as initialExpenses,
  gearItems as initialGear,
  members as initialMembers,
  messages as initialMessages,
  notificationPreferences,
  notifications as initialNotifications,
  routeDistance,
  routePoints,
  tasks as initialTasks,
  trips as initialTrips,
} from '@/data/mockData'
import { countTripDays, currentTime, toIsoDate } from '@/utils/format'

let toastSequence = 0
let applicationSequence = 0

const state = reactive({
  user: { ...currentUser },
  signedIn: true,
  trips: initialTrips.map((trip) => ({ ...trip })),
  members: initialMembers.map((member) => ({ ...member })),
  applications: initialApplications.map((application) => ({ ...application })),
  route: {
    points: routePoints.map((point) => ({ ...point })),
    distance: routeDistance,
  },
  gear: initialGear.map((item) => ({ ...item })),
  tasks: initialTasks.map((task) => ({ ...task })),
  expenses: initialExpenses.map((expense) => ({ ...expense })),
  messages: initialMessages.map((message) => ({ ...message })),
  notifications: initialNotifications.map((notification) => ({ ...notification })),
  preferences: {
    ...notificationPreferences,
    channels: { ...notificationPreferences.channels },
  },
  review: null,
  toasts: [],
  confirmation: null,
})

const primaryTrip = computed(() => state.trips.find((trip) => trip.id === 'arhyz') || state.trips[0])
const activeMembers = computed(() => state.members.filter((member) => member.status === 'approved'))
const pendingApplications = computed(() =>
  state.applications.filter((application) => application.tripId === primaryTrip.value.id && application.status === 'pending'),
)
const unreadCount = computed(() => state.notifications.filter((notification) => notification.unread).length)
const gearDoneCount = computed(() => state.gear.filter((item) => item.done).length)
const expenseTotal = computed(() =>
  state.expenses.reduce((total, expense) => total + (Number(expense.amount) || 0), 0),
)
const perPersonShare = computed(() =>
  Math.round(expenseTotal.value / (Number(primaryTrip.value.capacity) || 1)),
)
const expensesByCategory = computed(() => {
  const totals = new Map()
  state.expenses.forEach((expense) => {
    const category = expense.category || 'Прочее'
    totals.set(category, (totals.get(category) || 0) + (Number(expense.amount) || 0))
  })
  return Array.from(totals, ([category, amount]) => ({ category, amount })).sort((a, b) => b.amount - a.amount)
})
const upcomingTasks = computed(() =>
  state.tasks
    .filter((task) => !task.done)
    .slice()
    .sort((first, second) => first.due.localeCompare(second.due)),
)

function getTrip(id) {
  return state.trips.find((trip) => trip.id === id)
}

function findMyApplication(tripId) {
  return state.applications.find(
    (application) => application.tripId === tripId && application.mine && application.status !== 'withdrawn',
  )
}

function notify(text, tone = 'success') {
  const id = ++toastSequence
  state.toasts.push({ id, text, tone })
  window.setTimeout(() => dismissToast(id), 3400)
}

function dismissToast(id) {
  const index = state.toasts.findIndex((toast) => toast.id === id)
  if (index !== -1) state.toasts.splice(index, 1)
}

function askConfirmation(options) {
  return new Promise((resolve) => {
    state.confirmation = {
      id: `${Date.now()}-${Math.random()}`,
      title: 'Подтвердите действие',
      message: '',
      confirmLabel: 'Подтвердить',
      cancelLabel: 'Отмена',
      tone: 'danger',
      ...options,
      resolve,
    }
  })
}

function resolveConfirmation(value) {
  const confirmation = state.confirmation
  if (!confirmation) return
  state.confirmation = null
  confirmation.resolve(value)
}

function createTrip(payload) {
  const id = `trip-${Date.now()}`
  const days = countTripDays(payload.startDate, payload.endDate)
  const shortTitle = payload.title.split(':')[0].trim() || payload.title
  const trip = {
    id,
    title: payload.title,
    shortTitle,
    region: payload.region,
    startDate: payload.startDate,
    endDate: payload.endDate,
    distance: 0,
    days,
    capacity: Number(payload.capacity) || 8,
    joined: 1,
    difficulty: 'Средняя',
    status: 'draft',
    description: payload.description || '',
    price: 0,
    accent: '#1F4A3B',
  }
  state.trips.unshift(trip)
  return trip
}

function updateTrip(id, payload) {
  const trip = getTrip(id)
  if (!trip) return null
  Object.assign(trip, payload)
  trip.days = countTripDays(trip.startDate, trip.endDate)
  if (payload.title) {
    trip.shortTitle = payload.title.split(':')[0].trim() || payload.title
  }
  return trip
}

function saveRoute(points, distance) {
  state.route.points = points.map((point) => ({ ...point }))
  state.route.distance = Number(distance) || 0
  const trip = getTrip('arhyz')
  if (trip) trip.distance = state.route.distance
}

function addGear(payload) {
  const item = {
    id: `gear-${Date.now()}`,
    title: payload.title,
    category: payload.category,
    quantity: Number(payload.quantity) || 1,
    owner: payload.owner || 'Не назначен',
    done: false,
  }
  state.gear.push(item)
  return item
}

function toggleGear(id) {
  const item = state.gear.find((entry) => entry.id === id)
  if (item) item.done = !item.done
}

function removeGear(id) {
  const index = state.gear.findIndex((entry) => entry.id === id)
  if (index !== -1) state.gear.splice(index, 1)
}

function addTask(payload) {
  const task = {
    id: `task-${Date.now()}`,
    title: payload.title,
    due: payload.due,
    owner: payload.owner,
    status: payload.status,
    done: payload.status === 'Готово',
  }
  state.tasks.push(task)
  return task
}

function toggleTask(id) {
  const task = state.tasks.find((entry) => entry.id === id)
  if (!task) return
  task.done = !task.done
  task.status = task.done ? 'Готово' : 'Запланировано'
}

function removeTask(id) {
  const index = state.tasks.findIndex((entry) => entry.id === id)
  if (index !== -1) state.tasks.splice(index, 1)
}

function addExpense(payload) {
  const expense = {
    id: `expense-${Date.now()}`,
    title: payload.title,
    amount: Number(payload.amount) || 0,
    category: payload.category,
    split: payload.split,
  }
  state.expenses.push(expense)
  return expense
}

function removeExpense(id) {
  const index = state.expenses.findIndex((entry) => entry.id === id)
  if (index !== -1) state.expenses.splice(index, 1)
}

function submitApplication(tripId, payload) {
  const existing = findMyApplication(tripId)
  if (existing) return existing
  const application = {
    id: `application-${++applicationSequence}-${Date.now()}`,
    tripId,
    name: state.user.name,
    experience: payload.experience,
    comment: payload.comment,
    summary: payload.experience.toLowerCase(),
    status: 'pending',
    datesConfirmed: payload.datesConfirmed,
    submitted: toIsoDate(new Date()),
    mine: true,
  }
  state.applications.push(application)
  return application
}

function withdrawApplication(id) {
  const application = state.applications.find((entry) => entry.id === id)
  if (application) application.status = 'withdrawn'
}

function decideApplication(id, decision) {
  const application = state.applications.find((entry) => entry.id === id)
  if (!application) return
  application.status = decision.decision === 'approve' ? 'approved' : 'rejected'
  application.role = decision.role
  application.feedback = decision.message
  if (decision.decision !== 'approve') return
  const trip = getTrip(application.tripId)
  if (trip && trip.joined < trip.capacity && !state.members.some((member) => member.name === application.name)) {
    state.members.push({
      id: `member-${application.id}`,
      name: application.name,
      role: decision.role,
      status: 'approved',
    })
    trip.joined += 1
  }
}

function addMessage(payload) {
  const message = {
    id: `message-${Date.now()}`,
    author: state.user.name,
    time: currentTime(),
    text: payload.text,
    channel: payload.channel,
    own: true,
  }
  state.messages.push(message)
  return message
}

function markAllNotificationsRead() {
  state.notifications.forEach((notification) => {
    notification.unread = false
  })
}

function markNotificationRead(id) {
  const notification = state.notifications.find((entry) => entry.id === id)
  if (notification) notification.unread = false
}

function savePreferences(payload) {
  state.preferences.events = payload.events
  state.preferences.reminder = payload.reminder
  state.preferences.channels = { ...state.preferences.channels, ...payload.channels }
}

function updateProfile(payload) {
  Object.assign(state.user, payload)
}

function toggleProfileVisibility() {
  state.user.visible = !state.user.visible
}

function publishReview(payload) {
  const trip = getTrip(payload.tripId)
  state.review = {
    rating: payload.rating,
    text: payload.text,
    tripId: payload.tripId,
    date: trip?.endDate || toIsoDate(new Date()),
  }
}

function signIn(credentials = {}) {
  state.signedIn = true
  if (credentials.email) state.user.email = credentials.email
  if (credentials.name) state.user.name = credentials.name
  state.user.lastLogin = toIsoDate(new Date())
}

function signOut() {
  state.signedIn = false
}

const store = {
  state,
  primaryTrip,
  activeMembers,
  pendingApplications,
  unreadCount,
  gearDoneCount,
  expenseTotal,
  perPersonShare,
  expensesByCategory,
  upcomingTasks,
  getTrip,
  findMyApplication,
  notify,
  dismissToast,
  askConfirmation,
  resolveConfirmation,
  createTrip,
  updateTrip,
  saveRoute,
  addGear,
  toggleGear,
  removeGear,
  addTask,
  toggleTask,
  removeTask,
  addExpense,
  removeExpense,
  submitApplication,
  withdrawApplication,
  decideApplication,
  addMessage,
  markAllNotificationsRead,
  markNotificationRead,
  savePreferences,
  updateProfile,
  toggleProfileVisibility,
  publishReview,
  signIn,
  signOut,
}

export function useAppStore() {
  return store
}
