'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import BrandLogo from '@/components/BrandLogo';
import { createClient } from '@/lib/supabase/client';

const navGroups = [
  { label: '운영', items: [
    { name: '운영 관제', href: '/', icon: '⌖' },
    { name: '팀 관리', href: '/teams', icon: '組' },
    { name: '행사 인력 관리', href: '/staffs', icon: '人' },
    { name: '내부 담당자', href: '/coordinators', icon: '担' },
    { name: '마트 관리', href: '/markets', icon: '店' },
    { name: '행사 관리', href: '/events', icon: '旗' },
    { name: '통합 일정', href: '/schedules', icon: '日' },
  ] },
  { label: '재무', items: [
    { name: '매출 관리', href: '/revenues', icon: '₩' },
    { name: '정산 관리', href: '/settlements', icon: '計' },
    { name: '금융 관리', href: '/finance', icon: '銀' },
  ] },
  { label: '협업', items: [
    { name: '사내 메신저', href: '/messenger', icon: '話' },
    { name: 'AI 업무비서', href: '/assistant', icon: 'AI' },
    { name: '일정 공유판', href: '/schedules/share', icon: '共' },
  ] },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [adminName, setAdminName] = useState('관리자');
  const active = (href: string) => href === '/' ? pathname === '/' : pathname?.startsWith(href);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return;
      const { data } = await supabase.from('profiles').select('display_name').eq('id', user.id).maybeSingle();
      if (data?.display_name) setAdminName(data.display_name);
    });
  }, []);

  const logout = async () => {
    await createClient().auth.signOut();
    router.push('/login');
    router.refresh();
  };

  return <>
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-[#e2e2ef] bg-white/95 px-4 backdrop-blur lg:hidden">
      <Link href="/" onClick={() => setOpen(false)}><BrandLogo /></Link>
      <button type="button" aria-label="메뉴 열기" onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dcdcf0] bg-[#f7f7fc] text-xl text-[#33337c]">{open ? '×' : '☰'}</button>
    </header>
    {open && <button aria-label="메뉴 닫기" className="fixed inset-0 z-40 bg-[#17172d]/45 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[276px] flex-col bg-[#292966] text-white shadow-[18px_0_45px_rgba(31,31,73,0.12)] transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex h-[92px] items-center border-b border-white/10 px-6">
        <Link href="/" onClick={() => setOpen(false)}><BrandLogo inverse /></Link>
      </div>
      <div className="mx-4 mt-4 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3">
        <div className="flex items-center justify-between"><span className="text-xs font-semibold text-white/70">운영 시스템</span><span className="h-2 w-2 rounded-full bg-[#f2c94c] shadow-[0_0_0_4px_rgba(242,201,76,0.12)]" /></div>
        <p className="mt-1 text-[11px] text-white/45">행사 · 인력 · 매출 통합 관리</p>
      </div>
      <nav className="flex-1 overflow-y-auto px-4 py-5">
        {navGroups.map((group) => <div key={group.label} className="mb-6">
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">{group.label}</p>
          <div className="space-y-1">{group.items.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all ${active(item.href) ? 'bg-white text-[#33337c] shadow-[0_6px_18px_rgba(20,20,60,0.18)]' : 'text-white/72 hover:bg-white/[0.08] hover:text-white'}`}>
            <span aria-hidden className={`flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold ${active(item.href) ? 'brand-gold-gradient text-[#2b2853]' : 'border border-white/15 bg-white/[0.04] text-white/70 group-hover:border-white/25'}`}>{item.icon}</span>
            <span className="font-semibold">{item.name}</span>
            {active(item.href) && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#c58b24]" />}
          </Link>)}</div>
        </div>)}
      </nav>
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-3">
          <div className="brand-gold-gradient flex h-9 w-9 items-center justify-center rounded-lg text-xs font-extrabold text-[#2b2853]">관</div>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{adminName}</p><p className="text-[11px] text-white/40">관리자 세션</p></div>
          <button type="button" onClick={logout} className="rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] text-white/65 hover:bg-white/10 hover:text-white">로그아웃</button>
        </div>
      </div>
    </aside>
  </>;
}
