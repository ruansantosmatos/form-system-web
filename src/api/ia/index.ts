import { activateModel } from './activateModel'
import { deactivateModel } from './deactivateModel'
import { deleteCredential } from './deleteCredential'
import { getActiveModel } from './getActiveModel'
import { getCredentials } from './getCredentials'
import { getModelConfig } from './getModelConfig'
import { getProviders } from './getProviders'
import { updateModelConfig } from './updateModelConfig'
import { upsertCredential } from './upsertCredential'

export const Ia = {
  getProviders,
  getCredentials,
  upsertCredential,
  deleteCredential,
  getActiveModel,
  deactivateModel,
  activateModel,
  getModelConfig,
  updateModelConfig,
}
