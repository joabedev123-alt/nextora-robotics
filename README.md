# Nextora Robotics Corp.

Landing page institucional em inglês americano para a Nextora Robotics Corp. A página usa Next.js App Router, TypeScript e CSS com tokens de design.

## Execução

```bash
npm install
npm run dev
```

A página fica em `http://localhost:3000`.

```bash
npm run build
npm run lint
npm run typecheck
```

## Configuração

Tudo o que depende de dados oficiais está em `src/config/site.ts`.

- **Logo:** preencha `siteConfig.logo` com `src`, `alt`, `width` e `height`. Enquanto o valor for `null`, o cabeçalho mostra o nome em tipografia. O favicon atual é uma marca tipográfica temporária em `src/app/icon.svg`.
- **Imagens:** os arquivos em `public/images` são fotos licenciadas usadas como ilustração. Troque pelos arquivos aprovados e mantenha dimensões explícitas. Imagens conceituais devem continuar identificadas como ilustrativas quando acompanharem aplicações.
- **Domínio:** defina `officialUrl` com a URL oficial. Canonical, Open Graph com URL e o sitemap passam a usar esse domínio. Indexação só ocorre quando `NEXT_PUBLIC_SITE_ENV=production` e o domínio oficial estiver configurado.
- **E-mails:** `commercialEmail`, `engineeringEmail`, `technicalEmail` e `hrEmail` só aparecem quando forem endereços válidos.
- **WhatsApp:** informe o número em E.164, por exemplo `+15551234567`. O botão flutuante e o link `wa.me` só são renderizados com um número válido.
- **Redes:** preencha `social.linkedin`, `social.instagram`, `social.facebook` e `social.youtube` somente com URLs oficiais. LinkedIn aparece primeiro. YouTube fica reservado a demonstrações e projetos quando houver conteúdo.
- **Agenda:** defina `scheduleUrl` com a agenda oficial. Sem agenda, o site usa **Request a Technical Consultation** e coleta a solicitação sem indicar horário confirmado.
- **Cases:** adicione itens aprovados em `siteConfig.cases`. Enquanto a lista estiver vazia, Projects fica fora da navegação e do rodapé, e a página mostra **Example Applications**.
- **Vagas:** adicione vagas aprovadas em `siteConfig.openings`. Sem vagas e sem canal de RH, a página mostra **Current openings will be published here.** Com canal de RH, aparece **Express Interest**.
- **Textos legais:** publique Privacy Notice e Terms somente depois de aprovar o conteúdo, definindo `privacyApproved` / `termsApproved` e o texto correspondente. O aviso de uso dos dados do formulário está em `legal.dataUseNotice` e ainda depende de aprovação.
- **Idiomas:** a estrutura aceita `pt-BR` e `es`. O seletor só aparece quando houver pelo menos duas traduções completas.
- **Crédito Camaly:** `showCamalyCredit` permanece `false` até confirmação para este projeto.

## Formulário

Copie `.env.example` para `.env.local`. As credenciais ficam somente no servidor.

Sem `CONTACT_PROVIDER`, o envio permanece indisponível e a interface informa isso.

Para testar o fluxo localmente:

```bash
CONTACT_PROVIDER=test
```

Nesse modo, pedidos válidos são aceitos e registrados no servidor, sem envio de e-mail.

Para entrega real:

- `CONTACT_PROVIDER=webhook` com `CONTACT_WEBHOOK_URL` e, se necessário, `CONTACT_WEBHOOK_SECRET`
- `CONTACT_PROVIDER=resend` com `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL`

O endpoint valida no servidor, limita o tamanho do payload e a frequência, usa campo honeypot e tempo mínimo de preenchimento, e só confirma o recebimento depois que o provedor aceita a entrega.

Para testar falha, configure `CONTACT_PROVIDER=webhook` com uma URL que recuse a entrega. O formulário deve manter os campos e mostrar a mensagem de erro.

## Pendências antes da publicação

Dependem da Jessy / Nextora:

- Logo e favicon oficiais
- Domínio oficial
- E-mails comercial, de engenharia, técnico e de RH
- Número de WhatsApp validado
- URLs oficiais das redes
- Agenda oficial, se existir
- Cases aprovados, imagens autorizadas e resultados documentados
- Vagas aprovadas
- Textos aprovados de Privacy Notice, Terms e aviso de uso dos dados
- Confirmação do crédito da Camaly
- Provedor de e-mail ou CRM
- Fotos e renders aprovados para substituir as imagens ilustrativas
- Traduções completas em pt-BR e es, se forem publicadas
