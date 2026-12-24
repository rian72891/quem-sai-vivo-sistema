# quem sai vivo — sistema de vídeos

Sistema privado do Rian para organizar os duelos do canal **quem sai vivo**: aba TikTok com 204 vídeos melhorados (parte 1/2 separadas), aba Instagram com 68 confrontos completos, busca, filtro por personagem, usados/favoritos/descartados independentes por plataforma, contadores e botão “pegar próximo não usado”.

Os vídeos **não ficam neste repositório** (são cerca de 10 GB). O catálogo (`data/catalog.json`) guarda apenas metadados e o caminho de cada arquivo; a prévia e o download apontam para o armazenamento configurado nas variáveis de ambiente.

## Rodar local

```bash
npm install
cp .env.example .env.local
# edite .env.local com sua senha e as URLs dos vídeos
npm run dev
```

Abra http://localhost:3000 e entre com a senha definida em `OWNER_PASSWORD`.

## Variáveis de ambiente

| Variável | Para que serve |
|---|---|
| `OWNER_PASSWORD` | Senha de acesso do dono. Sem ela, ninguém entra. |
| `SESSION_SECRET` | Segredo longo e aleatório que assina o cookie de sessão. |
| `NEXT_PUBLIC_TIKTOK_VIDEO_BASE_URL` | Base onde ficam os vídeos do TikTok, sem barra no fim. |
| `NEXT_PUBLIC_INSTAGRAM_VIDEO_BASE_URL` | Base onde ficam os vídeos do Instagram, sem barra no fim. |

A URL final de cada vídeo é montada como `<BASE>/<Personagem>/<arquivo>.mp4`, seguindo o caminho do catálogo. Exemplo: se a base do TikTok for `https://videos.exemplo.com/tiktok`, o arquivo `Aizen/aizen-vs-itachi-01.mp4` é buscado em `https://videos.exemplo.com/tiktok/Aizen/aizen-vs-itachi-01.mp4`.

## Conectar o armazenamento dos vídeos

Qualquer armazenamento que sirva os arquivos por URL funciona, mantendo a mesma estrutura de pastas por personagem:

1. Suba as pastas melhoradas do TikTok e do Instagram para um armazenamento de objetos (Cloudflare R2, Supabase Storage, Vercel Blob ou similar), preservando `Personagem/arquivo.mp4`.
2. Use URLs assinadas/privadas quando possível — o sistema tem login, mas a URL direta do vídeo, se pública, pode ser aberta por quem tiver o link.
3. Aponte `NEXT_PUBLIC_TIKTOK_VIDEO_BASE_URL` e `NEXT_PUBLIC_INSTAGRAM_VIDEO_BASE_URL` para as bases correspondentes e faça um novo deploy.

Enquanto as bases não forem configuradas, o catálogo, a busca e as marcações funcionam normalmente; só a prévia e o download ficam indisponíveis.

## Deploy na Vercel

1. Entre em [vercel.com](https://vercel.com) com a conta do GitHub.
2. Clique em **Add New → Project** e importe o repositório `quem-sai-vivo-sistema`.
3. Framework: **Next.js** (detectado automaticamente). Não precisa mudar build nem output.
4. Em **Environment Variables**, cadastre `OWNER_PASSWORD`, `SESSION_SECRET`, `NEXT_PUBLIC_TIKTOK_VIDEO_BASE_URL` e `NEXT_PUBLIC_INSTAGRAM_VIDEO_BASE_URL`.
5. Clique em **Deploy**. A cada push na branch principal, a Vercel publica uma nova versão automaticamente.

## Trocar a senha

Na Vercel: projeto → **Settings → Environment Variables** → edite `OWNER_PASSWORD` → salve → faça um redeploy (Deployments → ⋯ → Redeploy). A senha antiga para de funcionar e as sessões abertas continuam válidas até expirar; para derrubar todas, troque também o `SESSION_SECRET`.

## Marcações de usados/favoritos

As marcações ficam salvas no navegador de quem usa (localStorage), separadas por plataforma. Isso mantém o sistema simples e sem banco de dados; se um dia precisar sincronizar entre aparelhos ou vender o sistema para outras pessoas, o próximo passo é ligar um banco (Supabase/Neon) e contas de usuário.

## Segurança

- Repositório privado; nenhum vídeo, senha ou token versionado (`.gitignore` cobre `.env*` e mídia).
- Todas as páginas exigem login; a sessão é um cookie `httpOnly` assinado com `SESSION_SECRET`.
- Não compartilhe a URL do sistema nem as URLs diretas dos vídeos publicamente.
