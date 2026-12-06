# Test Case Design

| ID | Requirement | Technique | Input / state | Expected result |
|---|---|---|---|---|
| TC-MEM-EP-01 | LIB-01,02 | Equivalence partitioning | Active member, available copy, 0 loans | Borrow succeeds |
| TC-MEM-EP-02 | LIB-01 | Equivalence partitioning | Inactive member, available copy | Refused: MEMBER_INACTIVE |
| TC-BOR-EP-01 | LIB-02 | Equivalence partitioning | Active member, unavailable copy | Refused: COPY_UNAVAILABLE |
| TC-BOR-BVA-01 | LIB-03 | Boundary value analysis | 2 current loans | Third loan succeeds |
| TC-BOR-BVA-02 | LIB-03 | Boundary value analysis | 3 current loans | Refused: LOAN_LIMIT_REACHED |
| TC-BOR-BVA-03 | Input validation | Boundary / invalid class | Negative loan count | Refused: INVALID_LOAN_COUNT |
| TC-BOR-DT-01 | LIB-01,02 | Decision table | Active=yes, available=yes | Borrow succeeds |
| TC-BOR-DT-02 | LIB-01,02 | Decision table | Active=no, available=yes | Refused: MEMBER_INACTIVE |
| TC-BOR-DT-03 | LIB-01,02 | Decision table | Active=yes, available=no | Refused: COPY_UNAVAILABLE |
| TC-RET-ST-01 | LIB-04 | State transition | BORROWED, return action | State becomes RETURNED |
| TC-RET-ST-02 | LIB-04 | State transition | RETURNED, return action | Refused: LOAN_NOT_ACTIVE |
| TC-FEE-BVA-01 | LIB-05 | Boundary value analysis | Returned on due date | Fine = 0 |
| TC-FEE-BVA-02 | LIB-05 | Boundary value analysis | Returned one day after due date | Fine = 1 |

## Decision table

| Rule | Member active | Copy available | Outcome |
|---|---|---|---|
| R1 | Yes | Yes | Allow borrowing, subject to loan limit |
| R2 | No | Yes | Refuse: member inactive |
| R3 | Yes | No | Refuse: copy unavailable |
| R4 | No | No | Refuse: member inactive first |

## Traceability

| Requirement | Cases |
|---|---|
| LIB-01 | TC-MEM-EP-01, TC-MEM-EP-02, TC-BOR-DT-01, TC-BOR-DT-02, TC-BOR-DT-03 |
| LIB-02 | TC-MEM-EP-01, TC-BOR-EP-01, TC-BOR-DT-01, TC-BOR-DT-02, TC-BOR-DT-03 |
| LIB-03 | TC-BOR-BVA-01, TC-BOR-BVA-02 |
| LIB-04 | TC-RET-ST-01, TC-RET-ST-02 |
| LIB-05 | TC-FEE-BVA-01, TC-FEE-BVA-02 |
