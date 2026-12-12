'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';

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
      <div className="flex flex-col gap-3 border-b border-gray-200 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Operations</p>
          <h1 className="mt-1 text-3xl font-bold text-gray-950">내부 담당자</h1>
          <p className="mt-2 text-sm text-gray-600">Excel `기초` 시트의 담당자 명단을 기준으로 내부 일정 담당자를 구분합니다.</p>
        </div>
        <div className="flex gap-2 text-sm">
          <Link href="/teams" className="border border-gray-300 bg-white px-3 py-2 font-semibold text-gray-700 hover:bg-gray-50">팀 관리</Link>
          <Link href="/staffs" className="border border-gray-300 bg-white px-3 py-2 font-semibold text-gray-700 hover:bg-gray-50">행사 인력 관리</Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="border border-gray-200 bg-white p-5">
          <p className="text-xs font-semibold text-gray-500">등록 담당자</p>
          <p className="mt-2 text-2xl font-bold text-gray-950">{loading ? '-' : `${rows.length}명`}</p>
        </div>
        <div className="border border-gray-200 bg-white p-5">
          <p className="text-xs font-semibold text-gray-500">기준 원본</p>
          <p className="mt-2 text-base font-bold text-gray-950">기초!P9:P13</p>
        </div>
      </div>

      <section className="border border-gray-200 bg-white">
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
            className="h-10 w-full border border-gray-300 px-3 text-sm outline-none focus:border-emerald-700 sm:w-64"
          />
        </div>

        {error ? (
          <div className="m-4 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            내부 담당자 목록을 불러오지 못했습니다. 데이터베이스 마이그레이션 적용 여부를 확인해 주세요.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-gray-50 text-left text-xs text-gray-500">
                <tr><th className="px-5 py-3">Excel 행</th><th className="px-5 py-3">성명</th><th className="px-5 py-3">구분</th><th className="px-5 py-3">상태</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((row) => (
                  <tr key={row.id}>
                    <td className="px-5 py-4 text-gray-500">{row.source_sheet}!P{row.source_row_number ?? '-'}</td>
                    <td className="px-5 py-4 font-semibold text-gray-950">{row.name}</td>
                    <td className="px-5 py-4">내부 일정 담당자</td>
                    <td className="px-5 py-4"><span className="bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">{row.is_active ? '사용' : '중지'}</span></td>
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
