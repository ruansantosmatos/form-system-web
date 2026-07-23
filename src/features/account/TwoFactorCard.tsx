'use client'
import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import type { AccountSettings } from '@/src/types'
import { SectionCard } from '@/src/components/SectionCard'
import { SettingRow } from '@/src/components/SettingRow'
import { DisableTwoFactorDialog } from './DisableTwoFactorDialog'
import { TwoFactorSetupDialog } from './TwoFactorSetupDialog'

interface TwoFactorCardProps {
  settings: AccountSettings
  onChange: () => void
}

export function TwoFactorCard({ settings, onChange }: TwoFactorCardProps) {
  const [setupOpen, setSetupOpen] = useState(false)
  const [disableOpen, setDisableOpen] = useState(false)

  return (
    <>
      <SectionCard icon={<ShieldCheck className="size-4 text-indigo-600" />} title="Autenticação em duas etapas">
        <SettingRow
          stackOnMobile
          label={settings.is_2fa_enabled ? 'Verificação em duas etapas ativada' : 'Peça um código extra ao entrar'}
          description={
            settings.is_2fa_enabled
              ? 'Sua conta está protegida por um código do aplicativo autenticador a cada login.'
              : 'Além da senha, peça um código do seu aplicativo autenticador toda vez que fizer login.'
          }
        >
          {settings.is_2fa_enabled ? (
            <Button
              className="cursor-pointer border border-indigo-600 bg-white text-indigo-600 hover:bg-indigo-50"
              onClick={() => setDisableOpen(true)}
            >
              Desativar
            </Button>
          ) : (
            <Button
              className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
              onClick={() => setSetupOpen(true)}
            >
              Ativar
            </Button>
          )}
        </SettingRow>
      </SectionCard>
      <TwoFactorSetupDialog 
        open={setupOpen} 
        onSuccess={onChange} 
        onOpenChange={setSetupOpen} 
      />
      <DisableTwoFactorDialog
        open={disableOpen}
        onOpenChange={setDisableOpen}
        onSuccess={() => {
          setDisableOpen(false)
          onChange()
        }}
      />
    </>
  )
}
