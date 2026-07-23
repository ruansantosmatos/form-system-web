export type LoginData = {
  email: string
  password: string
  remember_me?: boolean
}

export type LoginSuccessResponse = {
  session: {
    session_id: number
  }
}

export type LoginChallengeResponse = {
  requires_2fa: true
  challenge_token: string
}

export type LoginResponse = LoginSuccessResponse | LoginChallengeResponse

export type VerifyTwoFactorData = {
  challenge_token: string
  code: string
}
