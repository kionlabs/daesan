'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { PageHeader, StatusBadge } from '@/components/erp-ui';

interface InternalCoordinator {
  id: string;
  name: string;
  source_sheet: string;
  source_row_number: number | null;
  is_active: boolean;
}

export default function CoordinatorsPage() {
  const [rows, setRows] = useState<InternalCoordinator[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data, error: fetchError } = await supabase
        .from('internal_coordinators')
        .select('id, name, source_sheet, source_row_number, is_active')
        .order('source_row_number');

      if (fetchError) setError(fetchError.message);
      else setRows(data || []);
      setLoading(false);
    };
    void load();
  }, []);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLocaleLowerCase('ko');
    if (!keyword) return rows;
    return rows.filter((row) => row.name.toLocaleLowerCase('ko').includes(keyword));
  }, [query, rows]);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="OPERATIONS" title="내부 담당자" description="Excel `기초` 시트의 담당자 명단을 기준으로 내부 일정 담당자를 구분합니다." action={<div className="flex gap-2"><Link href="/teams" className="secondary-button">팀 관리</Link><Link href="/staffs" className="secondary-button">행사 인력 관리</Link></div>} />

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="surface-card p-5">
          <p className="text-xs font-semibold text-gray-500">등록 담당자</p>
          <p className="mt-2 text-2xl font-bold text-gray-950">{loading ? '-' : `${rows.length}명`}</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs font-semibold text-gray-500">기준 원본</p>
          <p className="mt-2 text-base font-bold text-gray-950">기초!P9:P13</p>
        </div>
      </div>

      <section className="surface-card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-gray-950">담당자 목록</h2>
            <p className="mt-1 text-xs text-gray-500">행사팀 연락처나 관리자 로그인 계정과 자동으로 합치지 않습니다.</p>
          </div>
          <input
            aria-label="담당자 검색"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="이름 검색"
            className="form-control h-10 w-full sm:w-64"
          />
        </div>

        {error ? (
          <div className="m-4 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            내부 담당자 목록을 불러오지 못했습니다. 데이터베이스 마이그레이션 적용 여부를 확인해 주세요.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table w-full min-w-[560px] text-sm">
              <thead className="bg-gray-50 text-left text-xs text-gray-500">
                <tr><th className="px-5 py-3">Excel 행</th><th className="px-5 py-3">성명</th><th className="px-5 py-3">구분</th><th className="px-5 py-3">상태</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((row) => (
                  <tr key={row.id}>
                    <td className="px-5 py-4 text-gray-500">{row.source_sheet}!P{row.source_row_number ?? '-'}</td>
                    <td className="px-5 py-4 font-semibold text-gray-950">{row.name}</td>
                    <td className="px-5 py-4">내부 일정 담당자</td>
                    <td className="px-5 py-4"><StatusBadge tone={row.is_active ? 'green' : 'gray'}>{row.is_active ? '사용' : '중지'}</StatusBadge></td>
                  </tr>
                ))}
                {!loading && filtered.length === 0 && <tr><td colSpan={4} className="p-10 text-center text-gray-500">표시할 담당자가 없습니다.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
