export type LoginData = {
  email: string
  password: string
  remember_me?: boolean
}

export type LoginResponse = {
  session: {
    session_id: string
  }
  user: {
    id: string
    email: string
    name: string
  }
}
