import { useSyncExternalStore } from 'react'
import { authStore } from '../stores/authStore'

let cachedSnapshot: { isLoggedIn: boolean; user: ReturnType<typeof authStore.getUser> } | null = null

function getSnapshot() {
  const isLoggedIn = authStore.isLoggedIn
  const user = authStore.getUser()
  if (
    cachedSnapshot &&
    cachedSnapshot.isLoggedIn === isLoggedIn &&
    cachedSnapshot.user?.id === user?.id &&
    cachedSnapshot.user?.email === user?.email
  ) {
    return cachedSnapshot
  }
  cachedSnapshot = { isLoggedIn, user }
  return cachedSnapshot
}

export function useAuth() {
  return useSyncExternalStore(authStore.subscribe, getSnapshot, getSnapshot)
}
