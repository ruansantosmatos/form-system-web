export type RegisterData = {
  name: string
  email: string
  password: string
}

export type RegisterResponse = {
  session: {
    session_id: string
  }
  user: {
    id: string
    email: string
    name: string
  }
}
