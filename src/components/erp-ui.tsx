import Link from 'next/link';

export function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
    <div>
      {eyebrow && <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#8585aa]">{eyebrow}</p>}
      <h1 className="text-[28px] font-extrabold tracking-[-0.035em] text-[#202235] sm:text-[32px]">{title}</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-[#6b7085]">{description}</p>
    </div>
    {action}
  </div>;
}

export function StatusBadge({ children, tone = 'gray' }: { children: React.ReactNode; tone?: 'gray' | 'green' | 'amber' | 'blue' | 'red' }) {
  const tones = {
    gray: 'bg-gray-100 text-gray-700',
    green: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100',
    amber: 'bg-amber-50 text-amber-800 ring-1 ring-amber-100',
    blue: 'bg-[#eeeef8] text-[#33337c] ring-1 ring-[#dcdcf0]',
    red: 'bg-red-50 text-red-700 ring-1 ring-red-100',
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ${tones[tone]}`}>{children}</span>;
}

export function EmptyState({ title, description, href, action }: { title: string; description: string; href?: string; action?: string }) {
  return <div className="rounded-2xl border border-dashed border-[#dcdcf0] bg-[#fafafd] px-5 py-12 text-center"><p className="font-bold text-[#292b40]">{title}</p><p className="mt-1 text-sm text-[#777b90]">{description}</p>{href && action && <Link href={href} className="primary-button mt-5">{action}</Link>}</div>;
}

export function DemoNotice({ children }: { children: React.ReactNode }) {
  return <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-950"><strong className="mr-2 inline-flex rounded-full bg-amber-200/70 px-2.5 py-1 text-[10px] tracking-wide">MVP · 연동 예정</strong>{children}</div>;
}

const workflowItems = [
  { label: '행사', href: '/events' },
  { label: '통합 일정', href: '/schedules' },
  { label: '매출', href: '/revenues' },
  { label: '정산', href: '/settlements' },
];

export function WorkflowNav({ current }: { current: '행사' | '통합 일정' | '매출' | '정산' }) {
  return <nav aria-label="ERP 업무 흐름" className="surface-card mb-6 flex flex-wrap items-center px-4 py-3">
    <span className="mr-4 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#8a8da1]">업무 흐름</span>
    {workflowItems.map((item, index) => <span key={item.href} className="flex items-center">
      {index > 0 && <span className="mx-2 text-[#c8cad7]">→</span>}
      <Link href={item.href} className={`rounded-lg px-3 py-1.5 text-sm font-bold ${current === item.label ? 'bg-[#33337c] text-white' : 'text-[#696d83] hover:bg-[#eeeef8] hover:text-[#33337c]'}`}>{item.label}</Link>
    </span>)}
  </nav>;
}
