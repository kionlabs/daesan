'use client';
import WorkIcon from '@/components/WorkIcon';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { PageHeader, StatusBadge } from '@/components/erp-ui';

type Schedule = { id: string; schedule_date?: string; start_date?: string; end_date?: string; business_type: string; weekly_revenue?: number; status?: string; staffs?: { name?: string } | { name?: string }[]; markets?: { market_name?: string } | { market_name?: string }[] };
const formatMoney = (value: number) => new Intl.NumberFormat('ko-KR').format(value) + '원';
const dateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const joinedName = (value: Schedule['staffs']) => Array.isArray(value) ? value[0]?.name : value?.name;
const marketName = (value: Schedule['markets']) => Array.isArray(value) ? value[0]?.market_name : value?.market_name;

export default function DashboardPage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [staffCount, setStaffCount] = useState(0);
  const [marketCount, setMarketCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => { (async () => {
    try {
      const [staffs, markets, scheduleResult] = await Promise.all([
        supabase.from('staffs').select('id', { count: 'exact', head: true }),
        supabase.from('markets').select('id', { count: 'exact', head: true }),
        supabase.from('schedules').select('*, staffs(name), markets(market_name)').order('schedule_date'),
      ]);
      setStaffCount(staffs.count || 0);
      setMarketCount(markets.count || 0);
      setSchedules((scheduleResult.data || []) as Schedule[]);
      setConnected(!staffs.error && !markets.error && !scheduleResult.error);
    } catch { setConnected(false); } finally { setLoading(false); }
  })(); }, []);

  const metrics = useMemo(() => {
    const now = new Date();
    const today = dateKey(now);
    const weekEnd = new Date(now); weekEnd.setDate(now.getDate() + 7);
    const month = today.slice(0, 7);
    const active = schedules.filter((s) => { const start = s.start_date || s.schedule_date || ''; const end = s.end_date || s.schedule_date || start; return start <= today && end >= today; });
    const week = schedules.filter((s) => { const start = s.start_date || s.schedule_date || ''; return start >= today && start <= dateKey(weekEnd); });
    const confirmed = schedules.filter((s) => s.status !== 'completed').length;
    const monthRevenue = schedules.filter((s) => (s.start_date || s.schedule_date || '').startsWith(month)).reduce((sum, s) => sum + (s.weekly_revenue || 0), 0);
    return { active, week, confirmed, monthRevenue };
  }, [schedules]);

  const operationRows = (metrics.active.length ? metrics.active : schedules).slice(0, 4);
  const selected = operationRows[selectedIndex] || null;

  return <div>
    <PageHeader
      eyebrow="DAESAN CONTROL CENTER"
      title="통합 운영 관제"
      description="오늘의 행사와 현장 인력 배정 상태를 확인하고, 향후 실시간 위치와 빠른 연락을 한 화면에서 관리합니다."
      action={<div className="flex items-center gap-2 rounded-full border border-[#dcdcf0] bg-white px-3 py-2 text-xs shadow-sm"><span className={`h-2 w-2 rounded-full ${connected ? 'bg-emerald-500' : 'bg-red-500'}`} /><span className="font-semibold text-[#62667b]">{connected ? '업무 데이터 연결됨' : '연결 확인 필요'}</span></div>}
    />

    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="오늘 진행 행사" value={`${metrics.active.length}건`} note={`이번 주 ${metrics.week.length}건`} href="/schedules" />
      <MetricCard label="확정 행사" value={`${metrics.confirmed}건`} note="예정·진행 상태" href="/events" />
      <MetricCard label="등록 행사 인력" value={`${staffCount}명`} note={`${marketCount}개 마트 운영`} href="/staffs" />
      <MetricCard label="이번 달 매출" value={formatMoney(metrics.monthRevenue)} note="등록된 일정 매출 기준" href="/revenues" />
    </section>

    <section className="mt-6 grid min-w-0 gap-5 2xl:grid-cols-[1.55fr_0.75fr]">
      <div className="surface-card min-w-0 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-[#ececf3] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div><div className="flex items-center gap-2"><h2 className="font-extrabold text-[#25273b]">현장 운영 지도</h2><StatusBadge tone="amber">위치 연동 준비</StatusBadge></div><p className="mt-1 text-xs text-[#7a7e93]">기사 동의와 위치 수집 정책 적용 후 실시간 갱신됩니다.</p></div>
          <Link href="/schedules" className="secondary-button self-start">전체 일정 보기</Link>
        </div>
        <div className="grid min-h-[520px] lg:grid-cols-[340px_1fr]">
          <div className="border-b border-[#ececf3] bg-white lg:border-b-0 lg:border-r">
            <div className="border-b border-[#ececf3] px-4 py-3"><p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#8b8fa4]">오늘의 운영 목록</p></div>
            <div className="divide-y divide-[#f0f0f5]">
              {operationRows.map((row, index) => <button key={row.id} type="button" onClick={() => setSelectedIndex(index)} className={`w-full p-4 text-left transition-colors ${selectedIndex === index ? 'bg-[#f0f0f9]' : 'hover:bg-[#fafafd]'}`}>
                <div className="flex items-center justify-between gap-3"><strong className="truncate text-sm text-[#292b40]">{marketName(row.markets) || '마트 미지정'}</strong><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${index === 0 ? 'bg-emerald-500' : index === 1 ? 'bg-[#c58b24]' : 'bg-[#9699aa]'}`} /></div>
                <p className="mt-1 text-xs font-semibold text-[#33337c]">{joinedName(row.staffs) || '인력 미지정'} · {row.business_type || '업종 미지정'}</p>
                <p className="mt-2 text-[11px] text-[#8a8da0]">{row.start_date || row.schedule_date || '-'}{row.end_date && row.end_date !== row.start_date ? ` ~ ${row.end_date}` : ''}</p>
              </button>)}
              {!loading && operationRows.length === 0 && <div className="p-8 text-center text-sm text-[#8a8da0]">표시할 일정이 없습니다.</div>}
            </div>
          </div>
          <OperationMap selected={selected} />
        </div>
      </div>

      <div className="space-y-5">
        <div className="surface-card overflow-hidden">
          <div className="border-b border-[#ececf3] px-5 py-4"><h2 className="font-extrabold text-[#25273b]">선택 행사 상세</h2></div>
          {selected ? <div className="p-5">
            <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold text-[#8a8da1]">행사 마트</p><h3 className="mt-1 text-xl font-extrabold text-[#292b40]">{marketName(selected.markets) || '미지정'}</h3></div><StatusBadge tone="green">배정</StatusBadge></div>
            <dl className="mt-5 grid grid-cols-[90px_1fr] gap-y-3 border-y border-[#eeeeF4] py-4 text-sm"><dt className="text-[#8a8da1]">행사 인력</dt><dd className="font-bold">{joinedName(selected.staffs) || '미지정'}</dd><dt className="text-[#8a8da1]">업종</dt><dd>{selected.business_type || '-'}</dd><dt className="text-[#8a8da1]">행사 기간</dt><dd>{selected.start_date || selected.schedule_date || '-'}</dd><dt className="text-[#8a8da1]">위치 상태</dt><dd className="text-amber-700">연동 전</dd></dl>
            <div className="mt-4 grid grid-cols-2 gap-2"><button disabled className="secondary-button opacity-60">전화 연결</button><Link href="/messenger" className="primary-button">메시지 열기</Link></div>
          </div> : <div className="p-10 text-center text-sm text-[#8a8da1]">선택된 행사가 없습니다.</div>}
        </div>

        <div className="surface-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#ececf3] px-5 py-4"><h2 className="font-extrabold text-[#25273b]">빠른 업무</h2><span className="text-[10px] font-bold tracking-wide text-[#a0a2b1]">SHORTCUTS</span></div>
          <div className="grid grid-cols-2 gap-3 p-4">
            {[['팀 원장 확인','/teams'],['행사 배정','/schedules'],['매출 업로드','/revenues'],['정산 검토','/settlements']].map(([label, href]) => <Link key={href} href={href} className="rounded-xl border border-[#e6e6f0] bg-[#fafafd] p-4 hover:border-[#bdbddd] hover:bg-[#f2f2f9]"><span className="brand-gold-gradient flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold text-[#292653]"><WorkIcon href={href} /></span><p className="mt-3 text-sm font-bold text-[#34364c]">{label}</p></Link>)}
          </div>
        </div>
      </div>
    </section>
  </div>;
}

function MetricCard({ label, value, note, href }: { label: string; value: string; note: string; href: string }) {
  return <Link href={href} className="surface-card group flex items-start justify-between gap-4 p-5 transition-transform hover:-translate-y-0.5 hover:border-[#c7c7e0]">
    <div><p className="text-xs font-bold text-[#7d8195]">{label}</p><p className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#24263a]">{value}</p><p className="mt-1 text-xs text-[#999cad]">{note}</p></div>
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eeeef8] text-sm font-extrabold text-[#33337c] transition group-hover:bg-[#f2c94c] group-hover:text-[#292966]"><WorkIcon href={href} /></span>
  </Link>;
}

function OperationMap({ selected }: { selected: Schedule | null }) {
  return <div className="relative min-h-[390px] overflow-hidden bg-[#edeef3] lg:min-h-[520px]">
    <svg aria-hidden viewBox="0 0 760 520" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="760" height="520" fill="#eff0f4" />
      <path d="M-40 90C140 90 170 220 340 208s218-130 460-68M90-30c50 115 78 186 42 305s17 185 116 280M510-20c-18 105 10 193 86 250s97 151 90 320" fill="none" stroke="#fff" strokeWidth="30" />
      <path d="M-40 90C140 90 170 220 340 208s218-130 460-68M90-30c50 115 78 186 42 305s17 185 116 280M510-20c-18 105 10 193 86 250s97 151 90 320" fill="none" stroke="#d5d7e1" strokeDasharray="5 8" strokeWidth="2" />
      <path d="M225 365c60-95 138-165 278-192" fill="none" stroke="#33337c" strokeDasharray="7 7" strokeWidth="5" />
      <circle cx="226" cy="365" r="17" fill="#fff" stroke="#33337c" strokeWidth="6" />
      <circle cx="503" cy="173" r="21" fill="#33337c" />
      <circle cx="503" cy="173" r="7" fill="#f2c94c" />
      <circle cx="365" cy="251" r="12" fill="#c58b24" stroke="#fff" strokeWidth="5" />
    </svg>
    <div className="absolute left-5 top-5 rounded-xl border border-white/70 bg-white/90 px-4 py-3 shadow-lg backdrop-blur"><p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8a8da1]">Selected operation</p><p className="mt-1 max-w-[220px] truncate text-sm font-bold text-[#292b40]">{selected ? marketName(selected.markets) || '마트 미지정' : '행사를 선택하세요'}</p></div>
    <div className="absolute bottom-5 right-5 rounded-xl bg-[#292966] px-4 py-3 text-white shadow-xl"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#f2c94c]" /><strong className="text-xs">실시간 위치 서비스 준비 중</strong></div><p className="mt-1 text-[10px] text-white/55">기사 동의·권한·수집 주기 적용 후 활성화</p></div>
    <div className="absolute bottom-5 left-5 flex flex-col gap-2"><button aria-label="확대" disabled className="flex h-9 w-9 items-center justify-center rounded-lg border border-white bg-white/90 font-bold text-[#33337c] shadow">+</button><button aria-label="축소" disabled className="flex h-9 w-9 items-center justify-center rounded-lg border border-white bg-white/90 font-bold text-[#33337c] shadow">−</button></div>
  </div>;
}
