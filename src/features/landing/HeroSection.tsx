import Link from 'next/link'
import { Label } from '@/src/components/ui/label'
import { Button } from '@/src/components/ui/button'
import { Checkbox } from '@/src/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/src/components/ui/radio-group'

const optionLabel = 'flex cursor-default items-center gap-2.5 text-sm font-normal text-gray-700'
const indicatorClass =
  'border-gray-400 shadow-none data-[state=checked]:border-indigo-500 data-[state=checked]:text-indigo-500'
const checkboxClass =
  'border-gray-400 shadow-none data-[state=checked]:border-indigo-500 data-[state=checked]:bg-indigo-500'

export function HeroSection() {
  return (
    <section className="bg-indigo-50/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Crie formulários online em minutos
          </h1>
          <p className="text-muted-foreground mt-5 text-base sm:text-lg">
            Publique, colete respostas e acompanhe tudo em um só lugar — sem complicação.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-11 bg-indigo-600 px-6 text-base text-white hover:bg-indigo-700">
              <Link href="/register">Criar conta grátis</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 px-6 text-base">
              <Link href="/login">Já tenho conta</Link>
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-md rounded-2xl border bg-white p-5 shadow-lg sm:p-6">
          <div className="h-3 w-2/3 rounded bg-indigo-500" />
          <p className="mt-4 text-sm font-medium text-gray-700">Qual desses recursos você mais precisa?</p>
          <RadioGroup className="mt-3 gap-2.5" defaultValue="link">
            <Label className={optionLabel}>
              <RadioGroupItem value="link" className={indicatorClass} />
              Link compartilhável
            </Label>
            <Label className={optionLabel}>
              <RadioGroupItem value="dashboard" className={indicatorClass} />
              Painel de respostas
            </Label>
          </RadioGroup>
          <div className="mt-4 border-t pt-4">
            <p className="text-sm font-medium text-gray-700">Selecione todas que se aplicam</p>
            <div className="mt-2.5 grid gap-2.5">
              <Label className={optionLabel}>
                <Checkbox defaultChecked className={checkboxClass} />
                Salvamento automático
              </Label>
              <Label className={optionLabel}>
                <Checkbox className={checkboxClass} />
                Controle de acesso
              </Label>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
