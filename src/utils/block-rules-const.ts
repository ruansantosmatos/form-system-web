import { PublicationConfigStatus } from '../types'

export type BlockContext = {
  configStatus: PublicationConfigStatus
  isAuthenticated: boolean
  editingSubmissionId: number | null
}

export const BLOCK_RULES: Array<[(s: PublicationConfigStatus) => boolean, string]> = [
  [status => status.not_started, 'Este formulário ainda não está aceitando respostas.'],
  [status => status.expired, 'O prazo para envio de respostas encerrou.'],
  [status => status.max_reached, 'O número máximo de respostas foi atingido.'],
  [status => !status.accepting_responses, 'Este formulário não está aceitando respostas no momento.'],
]

export const CUSTOM_BLOCK_RULES: Array<[(ctx: BlockContext) => boolean, string]> = [
  [
    ctx => ctx.configStatus.single_response && ctx.isAuthenticated && !!ctx.editingSubmissionId,
    'Você já enviou uma resposta para este formulário. Apenas uma resposta é permitida por usuário.',
  ],
]
