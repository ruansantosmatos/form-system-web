import type { Metadata } from 'next'
import { LegalDocumentLayout } from '@/src/components'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Política de Privacidade da plataforma FormSystem.',
}

export default function Privacy() {
  return (
    <LegalDocumentLayout title="Política de Privacidade" updatedAt="5 de julho de 2026">
      <section>
        <h2>1. Sobre este documento</h2>
        <p>
          Esta Política de Privacidade explica como o FormSystem coleta, usa, armazena e protege os dados pessoais dos
          usuários que criam formulários na plataforma, em conformidade com a Lei Geral de Proteção de Dados Pessoais
          (Lei nº 13.709/2018 — LGPD). Ela complementa os nossos{' '}
          <a href="/terms" className="text-indigo-600 hover:underline">
            Termos de Uso
          </a>
          . Ao criar uma conta ou utilizar o FormSystem, você concorda com as práticas descritas aqui.
        </p>
      </section>

      <section>
        <h2>2. Dados que coletamos</h2>
        <p>Coletamos as seguintes categorias de dados:</p>
        <ul>
          <li>
            <strong>Dados de cadastro:</strong> nome, e-mail e senha (armazenada de forma criptografada), informados no
            momento do registro.
          </li>
          <li>
            <strong>Login social:</strong> quando você entra com Google ou GitHub, recebemos do provedor as informações
            básicas do seu perfil (nome, e-mail e, quando disponível, foto).
          </li>
          <li>
            <strong>Dados de uso da plataforma:</strong> formulários criados, seções, campos, configurações, publicações
            e preferências de exibição (como ordenação e favoritos).
          </li>
          <li>
            <strong>Dados de sessão e cookies:</strong> tokens de autenticação e identificadores de sessão, necessários
            para manter você conectado com segurança.
          </li>
          <li>
            <strong>Dados de respostas coletadas em formulários:</strong> quando terceiros respondem a um formulário
            criado por você, as respostas enviadas são armazenadas na plataforma para que você possa acessá-las.
          </li>
        </ul>
      </section>
      <section>
        <h2>3. Como usamos os dados</h2>
        <p>Utilizamos os dados coletados para:</p>
        <ul>
          <li>Criar e manter sua conta, autenticando seu acesso de forma segura;</li>
          <li>Disponibilizar as funcionalidades de criação, edição, publicação e resposta de formulários;</li>
          <li>Manter sua sessão ativa e lembrar suas preferências de uso;</li>
          <li>Enviar comunicações essenciais sobre sua conta, como redefinição de senha;</li>
          <li>Prevenir fraudes, abusos e garantir a segurança da plataforma.</li>
        </ul>
      </section>
      <section>
        <h2>4. Base legal para o tratamento</h2>
        <p>
          Tratamos seus dados com base na execução de contrato (art. 7º, V, da LGPD), para viabilizar o funcionamento do
          serviço que você contratou ao criar uma conta; no seu consentimento (art. 7º, I), quando aplicável, como no
          uso de login social; e no legítimo interesse (art. 7º, IX), para fins de segurança e prevenção a fraudes.
        </p>
      </section>
      <section>
        <h2>5. Compartilhamento de dados</h2>
        <p>
          Não vendemos seus dados pessoais. Compartilhamos dados apenas nas seguintes situações: com provedores de
          autenticação social (Google e GitHub), estritamente para viabilizar o login; com provedores de infraestrutura
          e hospedagem, na medida necessária para operar a plataforma; ou quando exigido por lei, ordem judicial ou
          autoridade competente.
        </p>
      </section>
      <section>
        <h2>6. Seu papel como criador de formulários</h2>
        <p>
          Ao criar formulários que coletam dados pessoais de terceiros (respondentes), você atua como controlador desses
          dados, sendo responsável por garantir uma base legal adequada para a coleta, informar os respondentes sobre o
          tratamento e atender a eventuais solicitações desses titulares. O FormSystem atua como operador, processando e
          armazenando essas respostas em seu nome, apenas conforme as instruções fornecidas pela própria plataforma.
        </p>
      </section>
      <section>
        <h2>7. Armazenamento, segurança e retenção</h2>
        <p>
          Adotamos medidas técnicas e organizacionais para proteger seus dados, como senhas armazenadas com hash e
          cookies de sessão com atributos de segurança (HttpOnly). Os dados são mantidos enquanto sua conta estiver
          ativa ou pelo tempo necessário para cumprir obrigações legais, sendo excluídos ou anonimizados após esse
          período, mediante solicitação de exclusão de conta.
        </p>
      </section>
      <section>
        <h2>8. Seus direitos como titular dos dados</h2>
        <p>Nos termos do art. 18 da LGPD, você pode, a qualquer momento, solicitar:</p>
        <ul>
          <li>Confirmação da existência de tratamento e acesso aos seus dados;</li>
          <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>
            Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;
          </li>
          <li>Portabilidade dos dados a outro fornecedor de serviço;</li>
          <li>Eliminação dos dados tratados com base no seu consentimento;</li>
          <li>Revogação do consentimento e informação sobre com quem seus dados foram compartilhados.</li>
        </ul>
        <p>Para exercer esses direitos, entre em contato pelo e-mail informado ao final deste documento.</p>
      </section>
      <section>
        <h2>9. Cookies</h2>
        <p>
          Utilizamos cookies essenciais para autenticação e manutenção da sessão (como tokens de acesso e identificador
          de sessão). Esses cookies são necessários para o funcionamento da plataforma e não são usados para
          rastreamento publicitário.
        </p>
      </section>
      <section>
        <h2>10. Crianças e adolescentes</h2>
        <p>
          O FormSystem não é direcionado a menores de 18 anos e não coleta intencionalmente dados de crianças ou
          adolescentes sem o devido consentimento dos responsáveis legais, conforme exigido pela LGPD.
        </p>
      </section>
      <section>
        <h2>11. Alterações nesta política</h2>
        <p>
          Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas práticas ou na
          legislação aplicável. A data da última atualização estará sempre indicada no topo deste documento.
        </p>
      </section>
      <section>
        <h2>12. Contato</h2>
        <p>
          Para dúvidas, solicitações relacionadas aos seus dados pessoais ou exercício dos direitos previstos na LGPD,
          entre em contato pelo e-mail indicado ao final desta página.
        </p>
      </section>
    </LegalDocumentLayout>
  )
}
