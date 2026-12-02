import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeItems,filterItems} from '../src/logic.js';
const data=normalizeItems(JSON.parse(readFileSync(new URL('../public/data/items.json',import.meta.url))));
test('dataset и фильтрация',()=>{assert.equal(data.length,12);assert.equal(filterItems(data,'done','').length,4);assert.equal(filterItems(data,'all',' ЗАДАЧА 1 ').length,4);assert.equal(filterItems(data,'all','xxx').length,0)});
