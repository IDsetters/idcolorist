import test from 'node:test';import assert from 'node:assert/strict';import {report} from '../src/analyze.js';
const colors=[{rgb:[12,13,17],weight:.55},{rgb:[84,203,209],weight:.25},{rgb:[179,76,179],weight:.2}];
test('report is structured',()=>{const r=report(colors,{name:'test'});assert.equal(r.palette.length,3);assert.equal(r.source.uploaded,false);assert.equal(r.aestheticAffinities.length,3);assert.ok(r.limitations.length)});
