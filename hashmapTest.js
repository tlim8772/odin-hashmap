import { HashMap } from "./hashmap.js";
import assert from 'assert';

function test1() {
    const test = new HashMap();
    test.set('apple', 'red')
    test.set('banana', 'yellow')
    test.set('carrot', 'orange')
    test.set('dog', 'brown')
    test.set('elephant', 'gray')
    test.set('frog', 'green')
    test.set('grape', 'purple')
    test.set('hat', 'black')
    test.set('ice cream', 'white')
    test.set('jacket', 'blue')
    test.set('kite', 'pink')
    test.set('lion', 'golden')

    console.log(test.get('lion'));
    console.log(test.keys());
    console.log(test.values());
    console.log(test.entries());

    test.set('moon', 'silver')
    console.log(test.len, test.capacity);

    test.set('hat', '123');
    console.log(test.get('hat'));
}

function test2() {
    // Test 1: Basic set and get
    console.log('Test 1: Basic set and get');
    const map1 = new HashMap();
    map1.set('name', 'Alice');
    map1.set('age', 25);
    assert.strictEqual(map1.get('name'), 'Alice');
    assert.strictEqual(map1.get('age'), 25);
    assert.strictEqual(map1.get('nonexistent'), null);
    console.log('✓ Passed\n');

    // Test 2: Update existing key
    console.log('Test 2: Update existing key');
    const map2 = new HashMap();
    map2.set('color', 'red');
    assert.strictEqual(map2.get('color'), 'red');
    map2.set('color', 'blue');
    assert.strictEqual(map2.get('color'), 'blue');
    assert.strictEqual(map2.length(), 1);
    console.log('✓ Passed\n');

    // Test 3: has() method
    console.log('Test 3: has() method');
    const map3 = new HashMap();
    map3.set('key1', 'value1');
    assert.strictEqual(map3.has('key1'), true);
    assert.strictEqual(map3.has('key2'), false);
    console.log('✓ Passed\n');

    // Test 4: remove() method
    console.log('Test 4: remove() method');
    const map4 = new HashMap();
    map4.set('a', 1);
    map4.set('b', 2);
    map4.set('c', 3);
    assert.strictEqual(map4.length(), 3);
    map4.remove('b');
    assert.strictEqual(map4.length(), 2);
    assert.strictEqual(map4.has('b'), false);
    assert.strictEqual(map4.get('b'), null);
    console.log('✓ Passed\n');

    // Test 5: length() method
    console.log('Test 5: length() method');
    const map5 = new HashMap();
    assert.strictEqual(map5.length(), 0);
    map5.set('x', 10);
    map5.set('y', 20);
    assert.strictEqual(map5.length(), 2);
    map5.set('x', 15);
    assert.strictEqual(map5.length(), 2);
    console.log('✓ Passed\n');

    // Test 6: clear() method
    console.log('Test 6: clear() method');
    const map6 = new HashMap();
    map6.set('item1', 'value1');
    map6.set('item2', 'value2');
    assert.strictEqual(map6.length(), 2);
    map6.clear();
    assert.strictEqual(map6.length(), 0);
    assert.strictEqual(map6.get('item1'), null);
    console.log('✓ Passed\n');

    // Test 7: keys() method
    console.log('Test 7: keys() method');
    const map7 = new HashMap();
    map7.set('apple', 5);
    map7.set('banana', 3);
    map7.set('cherry', 8);
    const keys = map7.keys().sort();
    assert.deepStrictEqual(keys, ['apple', 'banana', 'cherry']);
    console.log('✓ Passed\n');

    // Test 8: values() method
    console.log('Test 8: values() method');
    const map8 = new HashMap();
    map8.set('a', 100);
    map8.set('b', 200);
    map8.set('c', 300);
    const values = map8.values().sort((a, b) => a - b);
    assert.deepStrictEqual(values, [100, 200, 300]);
    console.log('✓ Passed\n');

    // Test 9: entries() method
    console.log('Test 9: entries() method');
    const map9 = new HashMap();
    map9.set('key1', 'val1');
    map9.set('key2', 'val2');
    const entries = map9.entries();
    assert.strictEqual(entries.length, 2);
    assert.strictEqual(entries.every(e => e.first && e.second), true);
    console.log('✓ Passed\n');

    // Test 10: Capacity doubling
    console.log('Test 10: Capacity doubling');
    const map10 = new HashMap();
    for (let i = 0; i < 20; i++) {
        map10.set(`key${i}`, `value${i}`);
    }
    assert.strictEqual(map10.length(), 20);
    assert.strictEqual(map10.get('key0'), 'value0');
    assert.strictEqual(map10.get('key19'), 'value19');
    console.log('✓ Passed\n');

    // Test 11: Hash collisions
    console.log('Test 11: Hash collisions');
    const map11 = new HashMap();
    map11.set('abc', 1);
    map11.set('bca', 2);
    map11.set('cab', 3);
    assert.strictEqual(map11.get('abc'), 1);
    assert.strictEqual(map11.get('bca'), 2);
    assert.strictEqual(map11.get('cab'), 3);
    assert.strictEqual(map11.length(), 3);
    console.log('✓ Passed\n');

    // Test 12: Different value types
    console.log('Test 12: Different value types');
    const map12 = new HashMap();
    map12.set('string', 'text');
    map12.set('number', 42);
    map12.set('boolean', true);
    map12.set('object', { nested: 'value' });
    map12.set('array', [1, 2, 3]);
    assert.strictEqual(map12.get('string'), 'text');
    assert.strictEqual(map12.get('number'), 42);
    assert.strictEqual(map12.get('boolean'), true);
    assert.deepStrictEqual(map12.get('object'), { nested: 'value' });
    assert.deepStrictEqual(map12.get('array'), [1, 2, 3]);
    console.log('✓ Passed\n');

    // Test 13: Empty map operations
    console.log('Test 13: Empty map operations');
    const map13 = new HashMap();
    assert.strictEqual(map13.get('anything'), null);
    assert.strictEqual(map13.has('anything'), false);
    assert.strictEqual(map13.length(), 0);
    assert.deepStrictEqual(map13.keys(), []);
    assert.deepStrictEqual(map13.values(), []);
    console.log('✓ Passed\n');

    // Test 14: Remove from empty map
    console.log('Test 14: Remove from empty map');
    const map14 = new HashMap();
    assert.strictEqual(map14.remove('nonexistent'), false);
    console.log('✓ Passed\n');

    // Test 15: Overwrite and remove
    console.log('Test 15: Overwrite and remove');
    const map15 = new HashMap();
    map15.set('key', 'original');
    map15.set('key', 'updated');
    assert.strictEqual(map15.get('key'), 'updated');
    map15.remove('key');
    assert.strictEqual(map15.get('key'), null);
    assert.strictEqual(map15.length(), 0);
    console.log('✓ Passed\n');

    console.log('✅ All tests passed!');
}

function test3() {
    console.log('Testing keys(), values(), and entries() methods...\n');

    // Test 1: keys() returns all keys
    console.log('Test 1: keys() returns all keys');
    const map1 = new HashMap();
    map1.set('alpha', 1);
    map1.set('beta', 2);
    map1.set('gamma', 3);
    map1.set('delta', 4);
    const keys1 = map1.keys().sort();
    assert.deepStrictEqual(keys1, ['alpha', 'beta', 'delta', 'gamma']);
    console.log('✓ Passed\n');

    // Test 2: values() returns all values
    console.log('Test 2: values() returns all values');
    const map2 = new HashMap();
    map2.set('a', 10);
    map2.set('b', 20);
    map2.set('c', 30);
    const values2 = map2.values().sort((a, b) => a - b);
    assert.deepStrictEqual(values2, [10, 20, 30]);
    console.log('✓ Passed\n');

    // Test 3: entries() returns all key-value pairs
    console.log('Test 3: entries() returns all key-value pairs');
    const map3 = new HashMap();
    map3.set('x', 100);
    map3.set('y', 200);
    const entries3 = map3.entries();
    assert.strictEqual(entries3.length, 2);
    const sortedEntries3 = entries3.sort((a, b) => a.first.localeCompare(b.first));
    assert.strictEqual(sortedEntries3[0].first, 'x');
    assert.strictEqual(sortedEntries3[0].second, 100);
    assert.strictEqual(sortedEntries3[1].first, 'y');
    assert.strictEqual(sortedEntries3[1].second, 200);
    console.log('✓ Passed\n');

    // Test 4: Empty map returns empty arrays
    console.log('Test 4: Empty map returns empty arrays');
    const map4 = new HashMap();
    assert.deepStrictEqual(map4.keys(), []);
    assert.deepStrictEqual(map4.values(), []);
    assert.deepStrictEqual(map4.entries(), []);
    console.log('✓ Passed\n');

    // Test 5: After adding and removing
    console.log('Test 5: After adding and removing');
    const map5 = new HashMap();
    map5.set('one', 1);
    map5.set('two', 2);
    map5.set('three', 3);
    map5.remove('two');
    const keys5 = map5.keys().sort();
    const values5 = map5.values().sort((a, b) => a - b);
    assert.deepStrictEqual(keys5, ['one', 'three']);
    assert.deepStrictEqual(values5, [1, 3]);
    assert.strictEqual(map5.entries().length, 2);
    console.log('✓ Passed\n');

    // Test 6: After clear()
    console.log('Test 6: After clear()');
    const map6 = new HashMap();
    map6.set('a', 1);
    map6.set('b', 2);
    map6.clear();
    assert.deepStrictEqual(map6.keys(), []);
    assert.deepStrictEqual(map6.values(), []);
    assert.deepStrictEqual(map6.entries(), []);
    console.log('✓ Passed\n');

    // Test 7: After updating values
    console.log('Test 7: After updating values');
    const map7 = new HashMap();
    map7.set('key1', 'original');
    map7.set('key2', 'value2');
    map7.set('key1', 'updated');
    const keys7 = map7.keys().sort();
    const values7 = map7.values().sort();
    assert.deepStrictEqual(keys7, ['key1', 'key2']);
    assert.deepStrictEqual(values7, ['updated', 'value2']);
    assert.strictEqual(map7.entries().length, 2);
    console.log('✓ Passed\n');

    // Test 8: Large number of entries
    console.log('Test 8: Large number of entries (25 items)');
    const map8 = new HashMap();
    for (let i = 0; i < 25; i++) {
        map8.set(`key${i}`, i * 10);
    }
    const keys8 = map8.keys();
    const values8 = map8.values();
    const entries8 = map8.entries();
    assert.strictEqual(keys8.length, 25);
    assert.strictEqual(values8.length, 25);
    assert.strictEqual(entries8.length, 25);
    // Check that all keys are present
    for (let i = 0; i < 25; i++) {
        assert.strictEqual(keys8.includes(`key${i}`), true);
        assert.strictEqual(values8.includes(i * 10), true);
    }
    console.log('✓ Passed\n');

    // Test 9: Values with duplicates (different keys, same values)
    console.log('Test 9: Values with duplicates (different keys, same values)');
    const map9 = new HashMap();
    map9.set('key1', 'duplicate');
    map9.set('key2', 'duplicate');
    map9.set('key3', 'unique');
    const keys9 = map9.keys().sort();
    const values9 = map9.values().sort();
    assert.strictEqual(keys9.length, 3);
    assert.deepStrictEqual(keys9, ['key1', 'key2', 'key3']);
    assert.deepStrictEqual(values9, ['duplicate', 'duplicate', 'unique']);
    console.log('✓ Passed\n');

    // Test 10: entries() returns Pair objects with correct structure
    console.log('Test 10: entries() returns Pair objects with correct structure');
    const map10 = new HashMap();
    map10.set('testKey', 'testValue');
    const entries10 = map10.entries();
    assert.strictEqual(entries10.length, 1);
    assert.strictEqual(typeof entries10[0], 'object');
    assert.strictEqual(entries10[0].first, 'testKey');
    assert.strictEqual(entries10[0].second, 'testValue');
    console.log('✓ Passed\n');

    // Test 11: keys() and entries() consistency
    console.log('Test 11: keys() and entries() consistency');
    const map11 = new HashMap();
    map11.set('apple', 5);
    map11.set('banana', 10);
    map11.set('cherry', 15);
    const keys11 = map11.keys().sort();
    const entriesKeys11 = map11.entries().map(e => e.first).sort();
    assert.deepStrictEqual(keys11, entriesKeys11);
    console.log('✓ Passed\n');

    // Test 12: values() and entries() consistency
    console.log('Test 12: values() and entries() consistency');
    const map12 = new HashMap();
    map12.set('a', 100);
    map12.set('b', 200);
    map12.set('c', 300);
    const values12 = map12.values().sort((a, b) => a - b);
    const entriesValues12 = map12.entries().map(e => e.second).sort((a, b) => a - b);
    assert.deepStrictEqual(values12, entriesValues12);
    console.log('✓ Passed\n');

    // Test 13: Mixed value types in values()
    console.log('Test 13: Mixed value types in values()');
    const map13 = new HashMap();
    map13.set('str', 'text');
    map13.set('num', 42);
    map13.set('bool', true);
    map13.set('obj', { a: 1 });
    map13.set('arr', [1, 2, 3]);
    const values13 = map13.values();
    assert.strictEqual(values13.length, 5);
    assert.strictEqual(values13.includes('text'), true);
    assert.strictEqual(values13.includes(42), true);
    assert.strictEqual(values13.includes(true), true);
    console.log('✓ Passed\n');

    // Test 14: No mutation of original map
    console.log('Test 14: Modifying returned arrays doesn\'t affect map');
    const map14 = new HashMap();
    map14.set('key1', 'val1');
    map14.set('key2', 'val2');
    const keys14 = map14.keys();
    const values14 = map14.values();
    const entries14 = map14.entries();
    // Modify returned arrays
    keys14.push('newKey');
    values14.push('newValue');
    entries14.push({ first: 'new', second: 'new' });
    // Original map should be unchanged
    assert.strictEqual(map14.length(), 2);
    assert.strictEqual(map14.has('newKey'), false);
    assert.strictEqual(map14.keys().length, 2);
    console.log('✓ Passed\n');

    console.log('✅ All keys(), values(), and entries() tests passed!');
}

test3();