'use client';

import { Suspense, useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import { loginAction, type LoginState } from './actions';
import BrandLogo from '@/components/BrandLogo';

const initialState: LoginState = { error: null };

function LoginForm() {
  const searchParams = useSearchParams();
  const requestedNext = searchParams.get('next');
  const next = requestedNext?.startsWith('/') && !requestedNext.startsWith('//') ? requestedNext : '/teams';
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f6fa] px-4 py-12">
    <div className="absolute -left-36 -top-36 h-96 w-96 rounded-full bg-[#33337c]/[0.06]" />
    <div className="absolute -bottom-44 -right-32 h-[430px] w-[430px] rounded-full bg-[#c58b24]/[0.08]" />
    <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-[#e0e0ed] bg-white shadow-[0_30px_80px_rgba(43,43,96,0.14)] lg:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden min-h-[610px] flex-col justify-between bg-[#292966] p-12 text-white lg:flex">
        <BrandLogo inverse />
        <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f2c94c]">Integrated operations</p><h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-[-0.04em]">현장의 일정과 인력을<br />하나의 흐름으로.</h2><p className="mt-5 max-w-md text-sm leading-7 text-white/55">행사 일정, 팀·인력, 매출과 정산을 연결하는 대산유통 통합 업무 시스템입니다.</p></div>
        <div className="grid grid-cols-3 gap-3 text-xs">{['행사 운영','인력 관리','매출 정산'].map((item) => <div key={item} className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-3 text-center text-white/70">{item}</div>)}</div>
      </section>
      <section className="flex min-h-[540px] items-center p-7 sm:p-12">
        <div className="w-full">
          <div className="lg:hidden"><BrandLogo /></div>
          <p className="mt-10 text-xs font-extrabold uppercase tracking-[0.18em] text-[#8b8fac] lg:mt-0">Administrator access</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.035em] text-[#24263a]">관리자 로그인</h1>
          <p className="mt-2 text-sm text-[#7b7f93]">초대받은 관리자 계정으로 접속해 주세요.</p>
          <form action={formAction} className="mt-8 space-y-5">
        <input type="hidden" name="next" value={next} />
            <label className="block"><span className="mb-2 block text-sm font-bold text-[#505469]">이메일</span><input name="email" type="email" autoComplete="email" required placeholder="name@example.com" className="form-control h-12 w-full" /></label>
            <label className="block"><span className="mb-2 block text-sm font-bold text-[#505469]">비밀번호</span><input name="password" type="password" autoComplete="current-password" required placeholder="비밀번호 입력" className="form-control h-12 w-full" /></label>
            {state.error && <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-700">{state.error}</p>}
            <button type="submit" disabled={pending} className="primary-button h-12 w-full">{pending ? '로그인 중...' : '대산유통 ERP 로그인'}</button>
          </form>
          <p className="mt-6 text-center text-xs leading-5 text-[#9396a8]">계정 또는 비밀번호 문의는 시스템 관리자에게 연락해 주세요.</p>
        </div>
      </section>
    </div>
  </div>;
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-sm text-gray-500">로그인 화면을 불러오는 중...</div>}>
      <LoginForm />
    </Suspense>
  );
}
