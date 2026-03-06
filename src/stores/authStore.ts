const TOKEN_KEY = 'accessToken'
const USER_KEY = 'user'

export interface User {
  id: string
  email: string
  name?: string
}

let listeners: (() => void)[] = []

function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export const authStore = {
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY)
  },
  getUser(): User | null {
    return getStoredUser()
  },
  get isLoggedIn(): boolean {
    return !!localStorage.getItem(TOKEN_KEY)
  },
  setAuth(token: string, user: User) {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    listeners.forEach((fn) => fn())
  },
  clearAuth() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    listeners.forEach((fn) => fn())
  },
  subscribe(fn: () => void) {
    listeners.push(fn)
    return () => {
      listeners = listeners.filter((l) => l !== fn)
    }
  },
}
