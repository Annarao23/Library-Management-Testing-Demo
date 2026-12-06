# Defect Log

| ID | Summary | Found by | Severity | Cycle 1 | Cycle 2 |
|---|---|---|---|---|---|
| DEF-LIB-001 | Member with two active loans was refused a third loan | TC-BOR-BVA-01 | High | Open | Closed |
| DEF-LIB-002 | Return on the due date incurred a one-unit fine | TC-FEE-BVA-01 | Medium | Open | Closed |
| DEF-LIB-003 | A loan already returned could be returned again | TC-RET-ST-02 | High | Open | Closed |

## DEF-LIB-001: Loan limit boundary is one loan too low
**Steps:** Set member active, copy available, current loans to 2; attempt another loan. **Expected:** allowed as the third loan. **Actual:** refused. **Resolution:** changed the limit check to refuse only when the existing count is already 3.

## DEF-LIB-002: Due date is charged as late
**Steps:** Calculate the fine for due date and return date 2026-01-10. **Expected:** 0. **Actual:** 1. **Resolution:** calculate elapsed calendar days without adding an extra day.

## DEF-LIB-003: Duplicate return accepted
**Steps:** Return a loan in RETURNED state. **Expected:** refuse because the loan is no longer active. **Actual:** accepted. **Resolution:** permit return only from BORROWED state.

All three defects were fixed and the affected cases passed in Cycle 2.
