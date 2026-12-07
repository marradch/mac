export interface AuthResponse {
    token: string
    name: string
    hasSubscription: boolean
}

export interface AuthSession {
    token: string
    name: string
}

export interface SubscriptionResponse {
  hasSubscription: boolean
}

export interface VerifyEmailResponse {
  token: string
  name: string
}