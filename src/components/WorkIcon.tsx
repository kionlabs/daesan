const paths: Record<string, string> = {
  "/": "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "/teams": "M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 1 0 0 7M16 3a3.5 3.5 0 0 1 0 7m2 3q4 1 4 7",
  "/staffs": "M14 20H3v-2a6 6 0 0 1 6-6h1q2 0 3 1M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 1 0 0 7M15 16l2 2 5-6",
  "/coordinators": "M9 5H3v16h18V5h-6M9 3h6v4H9zM12 14a2 2 0 1 0 0-4 2 2 0 1 0 0 4M8 18q4-5 8 0",
  "/markets": "M4 12v9h16v-9M2 9l2-6h16l2 6q0 6-5 2-5 4-10 0-5 4-5-2ZM9 21v-6h6v6",
  "/events": "M5 22V4q4-3 8-1t7 0v11q-3 2-7 0t-8 1",
  "/schedules": "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m4 0h2m-8 3h2",
  "/revenues": "M3 3v18h18M7 16l5-6 3 3 6-8m-6 0h6v6",
  "/settlements": "M5 2h14v20l-4-2-3 2-3-2-4 2zM9 7h6M9 11h4m-4 4 2 2 4-4",
  "/finance": "M2 9l10-6 10 6zM5 12v6m7-6v6m7-6v6M2 21h20",
  "/messenger": "M7 4h10a5 5 0 0 1 5 5v4a5 5 0 0 1-5 5H9l-6 4 1-5q-2-1-2-4V9a5 5 0 0 1 5-5ZM7 10h10M7 14h6",
  "/assistant": "M10 4q1 9 9 9-8 1-9 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6",
  "/schedules/share": "M8 11l8-5M8 13l8 5M5 15a3 3 0 1 0 0-6 3 3 0 1 0 0 6M19 8a3 3 0 1 0 0-6 3 3 0 1 0 0 6M19 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6"
};

export default function WorkIcon({ href }: { href: string }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[href]} />
  </svg>;
}
