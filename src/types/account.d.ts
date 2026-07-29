export type AccountSettings = {
  email: string
  recovery_email: string | null
  recovery_email_verified: boolean
  recovery_email_pending: string | null
  is_2fa_enabled: boolean
  has_ai_access: boolean
}

export type UpdateRecoveryEmailData = {
  recovery_email: string
}

export type VerifyRecoveryEmailData = {
  code: string
}

export type TwoFactorSetupResponse = {
  secret: string
  otpauth_url: string
  qr_code_data_uri: string
}

export type ConfirmTwoFactorData = {
  code: string
}

export type ConfirmTwoFactorResponse = {
  message: string
  backup_codes: string[]
}

export type DisableTwoFactorData = {
  code: string
}
