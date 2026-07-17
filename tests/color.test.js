import test from 'node:test';import assert from 'node:assert/strict';import {hexToRgb,rgbToHex,rgbToOklch,contrast,deltaE,bestText} from '../src/color.js';
test('HEX roundtrip',()=>assert.equal(rgbToHex(hexToRgb('#54cbd1')),'#54CBD1'));
test('OKLCH finite',()=>assert.ok(rgbToOklch([120,30,200]).every(Number.isFinite)));
test('WCAG black white',()=>assert.ok(Math.abs(contrast([0,0,0],[255,255,255])-21)<1e-9));
test('same color deltaE zero',()=>assert.equal(deltaE([1,2,3],[1,2,3]),0));
test('best text is accessible on white',()=>assert.equal(bestText([255,255,255]).hex,'#000000'));
