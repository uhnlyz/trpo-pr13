import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeItems,filterItems} from '../src/logic.js';
const read = file => JSON.parse(readFileSync(new URL('../public/data/'+file,import.meta.url)));
test('эквивалентность фильтра ПР 12',()=>{const rows=normalizeItems(read('items-pr12.json'));assert.equal(filterItems(rows,'done','').length,4);assert.equal(filterItems(rows,'all','Задача 1').length,4)});
test('новый dataset',()=>{const rows=normalizeItems(read('items.json'));assert.equal(rows.length,10);assert.equal(filterItems(rows,'done','').length,5)});
test('edge_cases',()=>{const [empty,missing]=read('edge_cases.json');assert.deepEqual(normalizeItems(empty.items),[]);assert.equal(normalizeItems(missing.items)[0].status,'new')});
