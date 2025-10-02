import Cookies from 'universal-cookie'
import { UHS_SESSION } from '@/utils/fixtures'
import * as signalR from '@microsoft/signalr'

let connection: signalR.HubConnection | null = null
const cookies = new Cookies()
const session = cookies.get(UHS_SESSION)

// Store multiple subscribers (callbacks)
const listeners: ((message: UserNotificationResponseType) => void)[] = []

const normalizeKeys = (
  data: Record<string, unknown>,
): UserNotificationResponseType =>
  Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key.charAt(0).toLowerCase() + key.slice(1),
      value,
    ]),
  ) as UserNotificationResponseType

export const startSignalRConnection = async (ws: string) => {
  if (!session?.token) {
    console.error('No access token found!')
    return
  }

  if (connection && connection.state === signalR.HubConnectionState.Connected) {
    return
  }

  connection = new signalR.HubConnectionBuilder()
    .withUrl(ws, {
      accessTokenFactory: () => session?.token,
      transport:
        signalR.HttpTransportType.WebSockets |
        signalR.HttpTransportType.ServerSentEvents |
        signalR.HttpTransportType.LongPolling,
    })
    .withAutomaticReconnect([0, 2000, 5000, 10000])
    .build()

  connection.onclose(async () => {
    console.warn('SignalR Disconnected. Attempting to reconnect...')
    await startSignalRConnection(ws)
  })

  try {
    await connection.start()
  } catch (err) {
    //TODO: Revert to console.error later
    console.log('SignalR Connection Error:', err)
  }

  // Notify all subscribers when a notification is received
  connection.on('ReceiveNotification', (message: unknown) => {
    if (!message) return

    if (typeof message === 'string') {
      try {
        const parsedMessage = JSON.parse(message)

        if (!parsedMessage || Object.keys(parsedMessage).length === 0) {
          return
        }

        const normalizedData = normalizeKeys(parsedMessage)
        listeners.forEach(listener => listener(normalizedData))
      } catch (error) {
        console.error('Failed to parse message:', message, error)
      }
    }
  })
}

// Add a new listener
export const subscribeToNotifications = (
  callback: (message: UserNotificationResponseType) => void,
) => {
  listeners.push(callback)

  return () => {
    unsubscribeFromNotifications(callback)
  }
}

// Remove a specific listener
export const unsubscribeFromNotifications = (
  callback: (message: UserNotificationResponseType) => void,
) => {
  const index = listeners.indexOf(callback)
  if (index !== -1) {
    listeners.splice(index, 1)
  }
}

export const stopSignalRConnection = async () => {
  if (connection) {
    await connection.stop()
  }
}
