import type { Metadata } from 'next'
import { LegalDocumentLayout } from '@/src/components'

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Termos de Uso da plataforma FormSystem.',
}

export default function Terms() {
  return (
    <LegalDocumentLayout title="Termos de Uso" updatedAt="5 de julho de 2026">
      <section>
        <h2>1. Aceitação dos termos</h2>
        <p>
          Estes Termos de Uso regem o acesso e uso da plataforma FormSystem. Ao criar uma conta ou utilizar o serviço,
          você declara que leu, compreendeu e concorda integralmente com estes termos e com a nossa{' '}
          <a href="/privacy" className="text-indigo-600 hover:underline">
            Política de Privacidade
          </a>
          . Caso não concorde, você não deve utilizar a plataforma.
        </p>
      </section>
      <section>
        <h2>2. Descrição do serviço</h2>
        <p>
          O FormSystem é uma plataforma que permite criar, personalizar, publicar e coletar respostas de formulários e
          pesquisas, além de acompanhar as submissões recebidas.
        </p>
      </section>
      <section>
        <h2>3. Cadastro e conta</h2>
        <p>
          Para utilizar a maior parte das funcionalidades, é necessário criar uma conta, informando dados verdadeiros,
          completos e atualizados. Você é responsável por manter a confidencialidade da sua senha e por todas as
          atividades realizadas em sua conta. Notifique-nos imediatamente em caso de uso não autorizado.
        </p>
      </section>
      <section>
        <h2>4. Login social</h2>
        <p>
          Você pode se cadastrar e entrar utilizando sua conta Google ou GitHub. Ao fazer isso, você autoriza o
          FormSystem a acessar as informações básicas de perfil disponibilizadas por esses provedores, conforme descrito
          na nossa Política de Privacidade.
        </p>
      </section>
      <section>
        <h2>5. Uso aceitável</h2>
        <p>Ao utilizar o FormSystem, você concorda em não:</p>
        <ul>
          <li>Utilizar a plataforma para fins ilícitos, fraudulentos ou que violem direitos de terceiros;</li>
          <li>
            Criar formulários para coletar dados sensíveis sem base legal ou consentimento adequado dos respondentes;
          </li>
          <li>Tentar acessar áreas restritas, contas de outros usuários ou dados sem autorização;</li>
          <li>Interferir no funcionamento da plataforma, incluindo tentativas de burlar mecanismos de segurança;</li>
          <li>Distribuir spam, malware ou conteúdo ofensivo por meio dos formulários criados.</li>
        </ul>
      </section>
      <section>
        <h2>6. Formulários e respostas coletadas</h2>
        <p>
          Você é o único responsável pelo conteúdo dos formulários que cria e pelos dados pessoais que coleta por meio
          deles. Isso inclui garantir que possui base legal adequada para a coleta, informar os respondentes sobre a
          finalidade do tratamento e atender a eventuais solicitações relacionadas aos direitos desses titulares,
          conforme detalhado na nossa Política de Privacidade. O FormSystem atua apenas como fornecedor da
          infraestrutura utilizada para armazenar e disponibilizar essas respostas a você.
        </p>
      </section>
      <section>
        <h2>7. Propriedade intelectual</h2>
        <p>
          A marca, o layout, o código-fonte e demais elementos da plataforma FormSystem são de propriedade exclusiva de
          seus desenvolvedores, sendo protegidos pela legislação de propriedade intelectual aplicável. Os formulários
          criados por você e os dados neles coletados permanecem de sua titularidade.
        </p>
      </section>
      <section>
        <h2>8. Disponibilidade do serviço</h2>
        <p>
          Envidamos esforços para manter o FormSystem disponível e funcionando corretamente, mas não garantimos que o
          serviço será ininterrupto, livre de erros ou totalmente seguro. Podemos realizar manutenções, atualizações ou
          suspensões temporárias, sempre que necessário, buscando minimizar impactos aos usuários.
        </p>
      </section>
      <section>
        <h2>9. Limitação de responsabilidade</h2>
        <p>
          Na máxima extensão permitida pela legislação aplicável, o FormSystem não se responsabiliza por danos
          indiretos, perda de dados decorrentes de uso indevido da plataforma, ou por conteúdo e dados inseridos pelos
          próprios usuários em seus formulários.
        </p>
      </section>
      <section>
        <h2>10. Suspensão e encerramento de conta</h2>
        <p>
          Podemos suspender ou encerrar contas que violem estes Termos de Uso, mediante aviso prévio sempre que
          possível. Você também pode encerrar sua conta a qualquer momento, entrando em contato pelo e-mail indicado ao
          final deste documento.
        </p>
      </section>
      <section>
        <h2>11. Alterações nestes termos</h2>
        <p>
          Podemos atualizar estes Termos de Uso periodicamente. Alterações relevantes serão comunicadas por meio da
          plataforma ou por e-mail, e a data da última atualização estará sempre indicada no topo deste documento. O uso
          continuado do FormSystem após as alterações implica concordância com os novos termos.
        </p>
      </section>
      <section>
        <h2>12. Legislação aplicável</h2>
        <p>
          Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil, incluindo a Lei Geral de
          Proteção de Dados Pessoais (LGPD), sendo eleito o foro do domicílio do usuário para dirimir eventuais
          controvérsias, salvo disposição legal em contrário.
        </p>
      </section>
      <section>
        <h2>13. Contato</h2>
        <p>Para dúvidas sobre estes Termos de Uso, entre em contato pelo e-mail indicado ao final desta página.</p>
      </section>
    </LegalDocumentLayout>
  )
}
