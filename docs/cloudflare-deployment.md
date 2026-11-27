# Cloudflare Workers 이전 가이드

## 배포 구조

대산 ERP는 Route Handler, Supabase SSR 세션, 관리자 API를 사용하므로 정적
Cloudflare Pages가 아닌 Cloudflare Workers에 배포합니다. Cloudflare 공식
권장 Next.js 경로인 vinext를 사용하며 기존 `next dev`와 `next build`도 유지합니다.

- Worker 이름: `daesan`
- 프로덕션 브랜치: `main`
- Cloudflare 빌드 명령: 비워 둠
- Cloudflare 배포 명령: `npm run deploy:vinext`
- Cloudflare 프리뷰 명령: `npx vinext-cloudflare previews deploy`
- Node.js: `24.22.0`

## 필수 환경변수

Cloudflare 대시보드의 **Workers & Pages → daesan → Settings → Variables and
Secrets**에서 아래 3개를 모두 Secret으로 등록합니다.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `TEAM_COMPARE_SECRET`

`NEXT_PUBLIC_*` 두 값은 클라이언트 번들에도 필요하므로 **Settings → Build →
Build variables and secrets**에도 같은 이름으로 등록합니다. `TEAM_COMPARE_SECRET`은
빌드 변수에 등록하지 않고 Worker 런타임 Secret으로만 유지합니다.

Vercel의 `VERCEL_OIDC_TOKEN`과 `.vercel` 설정은 Cloudflare로 복사하지 않습니다.
`public/files`의 Excel 원본과 통화녹음은 `public/.assetsignore`로 정적 자산
업로드에서도 제외합니다. Git ignore만으로는 Cloudflare 자산 업로드를 막을 수
없으므로 이 파일을 삭제하지 않습니다.

## 최초 배포

CLI로 최초 배포할 때는 Cloudflare 인증 후 현재 `.env.local` 값으로 별도의
비공개 secrets 파일을 준비하고 다음 순서로 진행합니다. secrets 파일은 Git에
커밋하지 않습니다.

```bash
npx cf auth login
npm run build:vinext
npx cf deploy --prebuilt --mode production --secrets-file <비공개-secrets-file>
```

GitHub 연동 배포를 사용할 경우 Worker 이름이 `cloudflare.config.ts`의 `daesan`과
같아야 하며, Build command는 비우고 Deploy command만 `npm run deploy:vinext`로
설정합니다.

## Supabase Auth 전환

Cloudflare 배포 URL이 확정되면 Supabase Dashboard의 **Authentication → URL
Configuration**에서 기존 Vercel 주소를 즉시 삭제하지 말고 다음 주소를 먼저
추가해 로그인·비밀번호 재설정을 검증합니다.

- Site URL: 새 Cloudflare 프로덕션 URL
- Redirect URL: `<Cloudflare URL>/auth/confirm`
- Redirect URL: `<Cloudflare URL>/auth/set-password`

검증이 끝난 뒤 Site URL을 Cloudflare 주소로 바꾸고 Vercel Redirect URL을
제거합니다.

## 무료 플랜 적합성

현재 구성은 KV, D1, R2, Durable Objects, Cloudflare Images를 사용하지 않습니다.
따라서 추가 유료 제품 없이 Workers Free에 배포할 수 있습니다.

- 동적 Worker 요청: 100,000건/일
- 정적 자산 요청: 무료·무제한
- CPU: 요청당 10ms
- 메모리: 128MB
- Worker 크기: 64MiB
- 빌드: 월 3,000분, 빌드당 최대 20분

주의: Cloudflare 문서상 인증, SSR, 큰 payload 처리는 보통 10~20ms CPU를 사용할
수 있습니다. 팀 Excel은 브라우저에서 파싱하지만 서버에서 기준 데이터 조회와
비교·검증을 수행하므로 시연 전에 Workers Metrics에서 `/api/teams/compare`와
`/api/teams/apply`의 CPU 시간 및 Error 1102 발생 여부를 확인해야 합니다.
지속적으로 10ms를 초과하면 무료 플랜 최적화 또는 Workers Paid(월 최소 US$5)를
검토합니다.

## 배포 후 점검

1. `/login` 로그인 및 `/teams` 이동
2. 새로고침 후 세션 유지
3. 현재 DB 팀 목록 조회
4. 최신 Excel 업로드 및 비교
5. 신규/변경 검토 후 관리자 DB 반영
6. Workers Metrics의 CPU 시간과 오류
7. 브라우저 응답에 secret, 은행명, 전자팩스가 불필요하게 노출되지 않는지 확인
