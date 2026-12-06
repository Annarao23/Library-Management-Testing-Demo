# TP-LIB-01: Library Borrowing Component Test Plan

## Purpose
Demonstrate a small software testing portfolio using a library borrowing component, a system distinct from the online examination reference.

## Scope and modules
Functional component testing covers borrowing eligibility, the three-loan limit, loan return state, and overdue fine calculation. The demo applies the rules to a single request at a time. User interface, database persistence, book catalog search, security, accessibility, load, and performance are out of scope.

## Test approach
Use equivalence partitioning (active/inactive member; available/unavailable copy), boundary value analysis (loan counts near the maximum and dates on/after the due date), a decision table (member active and copy available), and state transition checks (BORROWED to RETURNED; duplicate return rejected). Automate the checks with Node.js `node:test` and `node:assert`.

## Requirements
- LIB-01: Only active members may borrow.
- LIB-02: Only available copies may be borrowed.
- LIB-03: A member may hold no more than three active loans.
- LIB-04: A loan may be returned only while its state is BORROWED.
- LIB-05: The fine is one unit per calendar day after the due date; return on the due date has no fine.

## Environment and roles
Node.js 18 or newer; no third-party packages. One student may act as tester, test designer, and defect reporter for this demonstration.

## Entry and exit criteria
Entry: requirements and component are available, and Node.js is installed. Exit: all planned cases are run, no failures remain in the final cycle, defects are documented, and limitations are stated.

## Risks
This small isolated component cannot establish that a complete library system is ready for real use. The date calculation assumes ISO calendar dates and a one-unit daily fine. There is no persistent data store.
