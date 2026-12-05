import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSearchKeyword } from '../utils/search.js';

test('accepts single-character and mixed searches without fetching rules', () => {
    for (const keyword of ['골', '김민재 골', '골 수비']) {
        assert.equal(validateSearchKeyword(keyword), '');
    }
});

test('blank input remains the ordinary list', () => {
    for (const keyword of ['', '  \t\n\u00a0\u3000']) {
        assert.equal(validateSearchKeyword(keyword), '');
    }
});

test('Unicode whitespace separates search terms', () => {
    for (const keyword of [' 김민재\t수비\u00a0분석 ', '김민재\u3000골']) {
        assert.equal(validateSearchKeyword(keyword), '');
    }
});

test('rejects punctuation, Boolean operators and emoji', () => {
    for (const keyword of ['+김민재', '김민재 -수비', '"김민재"', '김민재*', '김민재@2',
        '김민재%', '김민재_수비', '김민재\\수비', "김민재'수비", '김민재!', 'C++', '김민재 ⚽']) {
        assert.match(validateSearchKeyword(keyword), /특수문자/);
    }
});

test('accepts letters and numbers including single Unicode letters', () => {
    for (const keyword of ['A', '2026', '김민재 A1 2026', '\u{10400}']) {
        assert.equal(validateSearchKeyword(keyword), '');
    }
});
