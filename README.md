# Library Management System: Software Testing Demo

A small, runnable portfolio demo for testing a library borrowing component. The system applies simple borrowing rules: a member must be active, the copy must be available, and a member may hold at most three active loans. Returning an already returned loan is rejected; a fine of one unit is charged for each calendar day after the due date.

## Learning objectives
- Identify the component's requirements and test scope.
- Design cases using equivalence partitioning, boundary value analysis, decision tables, and state transition testing.
- Execute tests, record actual results, and document defects.
- Run automated checks with Node.js's built-in test runner.

## Run
Requires Node.js 18 or newer. From this folder run:

```sh
node --test 05_Test_Automation/library.test.mjs
```

The expected final result is 13 tests passing. No external packages are needed.

## Portfolio folders
- `01_Test_Plan`: scope, approach, environment, entry/exit criteria, risks.
- `02_Test_Case_Design`: test cases and decision table.
- `03_Test_Execution`: saved Cycle 1 and Cycle 2 test output.
- `04_Defect_Reports`: defect summary and individual reports.
- `05_Test_Automation`: JavaScript component and automated tests.
- `06_Test_Reports`: test execution summary.
- `07_Screenshots`: reserved for a student's own demo screenshots.
- `Conclusion.md`: findings and follow-up ideas.

This is an educational component demo. It stores no real library records and is not intended for production use. Add student and course details before submission. The supplied activity sheet asks students to use a GitHub repository and maintain meaningful commits; this folder is ready to upload, but has not been published to GitHub.
