import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_ITEMS, INITIAL_CHATS, INITIAL_USERS } from '../data/seedData';
import { UNJ_LOCATIONS, UNJ_ZONES } from '../data/unjLocations';
import {
  authenticateStudent,
  buildStarterMessage,
  filterItems,
  getInstagramProfileUrl,
  getTotalUnreadMessages,
  normalizeInstagramHandle,
  syncUserInstagramToItems,
  validateRegistrationInput,
  validateReportInput,
} from './temuKampusLogic';

test('UNJ master locations has exactly 16 points across 4 zones', () => {
  assert.equal(UNJ_ZONES.length, 4);
  assert.equal(UNJ_LOCATIONS.length, 16);
});

test('filterItems filters by keyword, status, zone, and exact UNJ location', () => {
  const byKeyword = filterItems(INITIAL_ITEMS, {
    query: 'earbuds',
    status: 'Semua',
    category: 'Semua',
    zone: 'Semua',
    location: 'Semua',
  });
  assert.equal(byKeyword.length, 1);
  assert.equal(byKeyword[0].id, 'item-101');

  const byZone = filterItems(INITIAL_ITEMS, {
    query: '',
    status: 'Semua',
    category: 'Semua',
    zone: 'Zona Kantin',
    location: 'Semua',
  });
  assert.equal(byZone.length, 1);
  assert.equal(byZone[0].location, 'Kantin Blok M');

  const byStatus = filterItems(INITIAL_ITEMS, {
    query: '',
    status: 'Selesai',
    category: 'Semua',
    zone: 'Semua',
    location: 'Semua',
  });
  assert.equal(byStatus.length, 1);
  assert.equal(byStatus[0].status, 'Selesai');
});

test('validateReportInput rejects empty fields and accepts valid report', () => {
  const invalid = validateReportInput({
    reportType: 'Temuan',
    title: 'ab',
    category: '',
    location: '',
    eventTime: '',
    description: 'pendek',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.title);
  assert.ok(invalid.errors.category);
  assert.ok(invalid.errors.location);
  assert.ok(invalid.errors.eventTime);
  assert.ok(invalid.errors.description);

  const valid = validateReportInput({
    reportType: 'Temuan',
    title: 'Payung Lipat Biru',
    category: 'Aksesoris',
    location: 'Kantin Blok M',
    eventTime: 'Hari ini, 13:00 WIB',
    description: 'Payung lipat warna biru navy tertinggal di kursi pojok Kantin Blok M.',
  });
  assert.equal(valid.valid, true);
});

test('validateRegistrationInput checks NIM, phone, email, and password', () => {
  const bad = validateRegistrationInput({
    fullName: 'A',
    nim: 'abc',
    phone: '1234',
    email: 'not-an-email',
    password: '12',
  });
  assert.equal(bad.valid, false);

  const good = validateRegistrationInput({
    fullName: 'Disa Azzahra',
    nim: '1414425099',
    phone: '085812345678',
    email: 'disa@mhs.unj.ac.id',
    password: 'password123',
  });
  assert.equal(good.valid, true);
});

test('normalizeInstagramHandle & syncUserInstagramToItems propagate profile updates', () => {
  assert.equal(normalizeInstagramHandle('naufalputra.p'), '@naufalputra.p');
  assert.equal(
    getInstagramProfileUrl('https://instagram.com/naufalputra.p/'),
    'https://instagram.com/naufalputra.p'
  );
  assert.equal(getInstagramProfileUrl('   '), null);

  const updated = syncUserInstagramToItems(INITIAL_ITEMS, 'usr-naufal', 'naufal.unj.baru');
  const naufalItems = updated.filter((i) => i.authorId === 'usr-naufal');
  assert.equal(naufalItems.length, 2);
  assert.ok(naufalItems.every((i) => i.authorInstagram === '@naufal.unj.baru'));
});

test('authenticateStudent supports NIM or email login and rejects wrong password', () => {
  const byNim = authenticateStudent(INITIAL_USERS, '1414425024', 'unj2026');
  assert.equal(byNim?.fullName, 'Naufal Putra Pratama');

  const byEmail = authenticateStudent(INITIAL_USERS, 'naufal.putra@mhs.unj.ac.id', 'unj2026');
  assert.equal(byEmail?.nim, '1414425024');

  const wrong = authenticateStudent(INITIAL_USERS, '1414425024', 'salah');
  assert.equal(wrong, null);
});

test('buildStarterMessage & getTotalUnreadMessages work as expected', () => {
  const msg = buildStarterMessage(INITIAL_ITEMS[0]);
  assert.ok(msg.includes('Earbuds TWS Soundwave Putih'));
  assert.ok(msg.includes('UPT Perpustakaan UNJ'));
  assert.equal(getTotalUnreadMessages(INITIAL_CHATS), 2);
});
