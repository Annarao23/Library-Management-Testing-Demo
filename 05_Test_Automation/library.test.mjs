import test from 'node:test';
import assert from 'node:assert/strict';
import { borrowBook, returnBook, calculateFine } from './library.mjs';

test('TC-MEM-EP-01 active member with available copy can borrow', () => {
  assert.deepEqual(borrowBook({memberActive:true,copyAvailable:true,activeLoans:0}), {ok:true,reason:'BORROWED'});
});
test('TC-MEM-EP-02 inactive member is refused', () => {
  assert.deepEqual(borrowBook({memberActive:false,copyAvailable:true,activeLoans:0}), {ok:false,reason:'MEMBER_INACTIVE'});
});
test('TC-BOR-EP-01 unavailable copy is refused', () => {
  assert.deepEqual(borrowBook({memberActive:true,copyAvailable:false,activeLoans:0}), {ok:false,reason:'COPY_UNAVAILABLE'});
});
test('TC-BOR-BVA-01 member with two active loans may borrow the third', () => {
  assert.equal(borrowBook({memberActive:true,copyAvailable:true,activeLoans:2}).ok,true);
});
test('TC-BOR-BVA-02 member at the three-loan limit is refused another loan', () => {
  assert.deepEqual(borrowBook({memberActive:true,copyAvailable:true,activeLoans:3}), {ok:false,reason:'LOAN_LIMIT_REACHED'});
});
test('TC-BOR-BVA-03 invalid negative loan count is rejected', () => {
  assert.equal(borrowBook({memberActive:true,copyAvailable:true,activeLoans:-1}).reason,'INVALID_LOAN_COUNT');
});
test('TC-BOR-DT-01 active member and available copy are allowed', () => {
  assert.equal(borrowBook({memberActive:true,copyAvailable:true,activeLoans:0}).ok,true);
});
test('TC-BOR-DT-02 inactive member and available copy are denied', () => {
  assert.equal(borrowBook({memberActive:false,copyAvailable:true,activeLoans:0}).reason,'MEMBER_INACTIVE');
});
test('TC-BOR-DT-03 active member and unavailable copy are denied', () => {
  assert.equal(borrowBook({memberActive:true,copyAvailable:false,activeLoans:0}).reason,'COPY_UNAVAILABLE');
});
test('TC-RET-ST-01 borrowed loan moves to returned state', () => {
  assert.deepEqual(returnBook('BORROWED'), {ok:true,status:'RETURNED'});
});
test('TC-RET-ST-02 returned loan cannot be returned a second time', () => {
  assert.deepEqual(returnBook('RETURNED'), {ok:false,reason:'LOAN_NOT_ACTIVE'});
});
test('TC-FEE-BVA-01 return on due date has no fine', () => {
  assert.equal(calculateFine('2026-01-10','2026-01-10'),0);
});
test('TC-FEE-BVA-02 return one day late has a one-unit fine', () => {
  assert.equal(calculateFine('2026-01-10','2026-01-11'),1);
});
