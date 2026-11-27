# 대산유통 ERP

Next.js 16, TypeScript, Supabase, Cloudflare Workers 기반의 대산유통 ERP입니다.

## 로컬 개발

```bash
npm ci
npm run dev
```

기존 Next.js 개발 서버는 `http://localhost:3000`에서 실행됩니다.

Cloudflare Workers 런타임과 동일한 개발 환경은 다음 명령으로 실행합니다.

```bash
npm run dev:vinext
```

기본 주소는 `http://localhost:3001`입니다. 환경변수는 `.env.local` 또는
`.dev.vars`에 등록하며 실제 값은 Git에 커밋하지 않습니다.

## 검증

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run build:vinext
npm run start:vinext
```

Cloudflare 설정과 이전 절차는 [docs/cloudflare-deployment.md](docs/cloudflare-deployment.md)를 참고하세요.
