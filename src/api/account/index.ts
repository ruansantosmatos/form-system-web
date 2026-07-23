import { getSettings } from './getSettings'
import { setupTwoFactor } from './setupTwoFactor'
import { confirmTwoFactor } from './confirmTwoFactor'
import { disableTwoFactor } from './disableTwoFactor'
import { updateRecoveryEmail } from './updateRecoveryEmail'
import { verifyRecoveryEmail } from './verifyRecoveryEmail'

export const Account = {
  getSettings,
  setupTwoFactor,
  confirmTwoFactor,
  disableTwoFactor,
  updateRecoveryEmail,
  verifyRecoveryEmail,
}
