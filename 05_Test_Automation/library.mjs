export const MAX_ACTIVE_LOANS = 3;
export const DAILY_FINE = 1;
const DAY_MS = 24 * 60 * 60 * 1000;

export function borrowBook({ memberActive, copyAvailable, activeLoans }) {
  if (!memberActive) return { ok: false, reason: 'MEMBER_INACTIVE' };
  if (!copyAvailable) return { ok: false, reason: 'COPY_UNAVAILABLE' };
  if (!Number.isInteger(activeLoans) || activeLoans < 0) return { ok: false, reason: 'INVALID_LOAN_COUNT' };
  if (activeLoans >= MAX_ACTIVE_LOANS) return { ok: false, reason: 'LOAN_LIMIT_REACHED' };
  return { ok: true, reason: 'BORROWED' };
}

export function returnBook(status) {
  if (status !== 'BORROWED') return { ok: false, reason: 'LOAN_NOT_ACTIVE' };
  return { ok: true, status: 'RETURNED' };
}

export function calculateFine(dueDate, returnDate) {
  const due = Date.parse(`${dueDate}T00:00:00Z`);
  const returned = Date.parse(`${returnDate}T00:00:00Z`);
  if (!Number.isFinite(due) || !Number.isFinite(returned)) throw new RangeError('Dates must use YYYY-MM-DD.');
  const daysLate = Math.max(0, Math.floor((returned - due) / DAY_MS));
  return daysLate * DAILY_FINE;
}
