# Freitas Outlet — tênis masculino, feminino e infantil

Plataforma de e-commerce em construção, com Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL, Prisma e Three.js/React Three Fiber. O catálogo não contém produtos fictícios: produtos e categorias são consultados no banco e serão gerenciados pelo painel administrativo nas próximas etapas.

## Arquitetura

- `app/`: páginas, metadados e Route Handlers REST.
- `components/`: cabeçalho, experiência 3D, cartões de produto e sacola.
- `lib/`: acesso ao PostgreSQL, consultas de catálogo e formatação.
- `prisma/`: modelo relacional e migrations.
- `docker-compose.yml`: PostgreSQL e MinIO para desenvolvimento local.
- `Dockerfile`: imagem de aplicação Next.js em modo standalone.

As páginas e a API consultam o PostgreSQL por meio de Prisma. A sacola persiste no navegador; o checkout valida preço e estoque no servidor, reserva as unidades e cria uma sessão hospedada pela Stripe. O modelo também prevê usuários, produtos, imagens, pedidos, pagamentos, cupons, frete e consentimento da newsletter.

## Requisitos

- Node.js 22+
- npm
- Docker Desktop com Docker Compose (para PostgreSQL/MinIO)

## Executar localmente

No PowerShell:

```powershell
Copy-Item .env.example .env
docker compose up -d postgres minio
npm install
npm run db:generate
npm run db:deploy
npm run db:seed
npm run dev
```

Abra `http://localhost:3000`. O painel do MinIO fica em `http://localhost:9001`; as credenciais de desenvolvimento estão no `.env.example`. Elas são somente para uso local e devem ser substituídas em qualquer ambiente compartilhado ou de produção.

Sem banco configurado, ou enquanto não houver produtos ativos, a vitrine e a coleção exibem as fotos de `public` como prévias não compráveis, com preço e disponibilidade pendentes de confirmação. Quando há produtos ativos no banco, o catálogo exibe os produtos cadastrados. A migration inicial cria o esquema sem popular produtos. `npm run db:seed` agrupa as fotos por marca e modelo, associa cada cor ao mesmo produto e importa os modelos como rascunhos inativos, com preço e estoque zerados e numerações 38 a 43 para cada cor. O seed preserva preços e estoques já configurados. Para criar migrations durante o desenvolvimento, use `npm run db:migrate -- --name nome-da-alteracao`.

## API disponível nesta etapa

`GET /api/products`

`POST /api/newsletter` — recebe `{ "email": "...", "consent": true }` e registra o consentimento no banco.

`POST /api/checkout` — cria pedido e sessão Stripe com os IDs de tamanho e quantidades da sacola.

`POST /api/webhooks/stripe` — valida a assinatura Stripe e atualiza pagamento, pedido e estoque.

Parâmetros opcionais: `search`, `category` (slug), `collection` (`featured` ou `new`) e `limit` (1–48). Entradas inválidas retornam `400`; sem `DATABASE_URL`, a API retorna `503`.

## Ambiente e segredos

Copie `.env.example` para `.env` e ajuste as variáveis. Não publique chaves secretas da Stripe, segredos de autenticação ou chaves de armazenamento no cliente. As chaves prefixadas `NEXT_PUBLIC_` são públicas.

- PostgreSQL: `DATABASE_URL`
- Auth.js: `AUTH_SECRET`, `NEXTAUTH_URL`
- Armazenamento compatível com S3: `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`
- Stripe: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_SITE_URL`

O checkout oferece cartão e Pix em BRL, coleta o endereço de entrega no Stripe Checkout e usa frete grátis. Configure as chaves da Stripe em modo de teste e registre `POST /api/webhooks/stripe` para `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed` e `checkout.session.expired`. Para desenvolvimento local, encaminhe eventos com `stripe listen --forward-to localhost:3000/api/webhooks/stripe` e use o segredo de assinatura retornado como `STRIPE_WEBHOOK_SECRET`.

O checkout só aceita produtos ativos com preço positivo e estoque suficiente; o seed mantém os produtos inativos, sem preço e sem estoque até que esses dados reais sejam configurados. Ative Pix na conta Stripe. Não use pagamentos reais antes de validar as chaves de produção, o webhook público e o fluxo de atendimento dos pedidos.

## Validação

O seed também importa as fotos de `public/products/`, agrupando-as por marca e modelo. Duplicatas e imagens de catálogo geral são ignoradas; identificações visuais incertas ficam marcadas para conferência. Os produtos importados continuam inativos, sem preço e sem estoque até a confirmação comercial. Quando o banco está configurado e ainda não há produtos ativos, a vitrine consulta esses rascunhos no banco e os exibe como prévias não compráveis; assim que houver produtos ativos, somente eles são publicados.

```powershell
npm run lint
npm run build
npm audit
```
