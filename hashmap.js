class Pair {
    constructor(first, second) {
        this.first = first;
        this.second = second;
    }
}

export class HashMap {
    constructor() {
        this.len = 0;
        this.loadFactor = 0.75;
        this.capacity = 16;

        this.bins = Array(16).fill(1).map(() => []);
    }
    
    hash(str) {
        const p = 277;
        let sum = 0, pow = 1;
        for (let i = 0; i < str.length; i++) {
            sum = (sum + str.charCodeAt(i) * pow) % this.capacity;
            pow = (pow * p) % this.capacity;
        }
        return sum;
    }

    doubleCap() {
        this.capacity *= 2;
        const temp = Array(this.capacity).fill(1).map(() => []);

        for (const arr of this.bins) {
            for (const pair of arr) {
                const hashVal = this.hash(pair.first);
                temp[hashVal].push(pair);
            }
        }

        this.bins = temp;
    }

    set(key, value) {
        const hashVal = this.hash(key), bin = this.bins[hashVal];
        const idx = bin.findIndex(p => p.first === key);
        if (idx != -1) {
            bin[idx].second = value;
        } else {
            this.len++;
            bin.push(new Pair(key, value));
        }

        if (this.len > this.loadFactor * this.capacity) this.doubleCap();
    }

    get(key) {
        const hashVal = this.hash(key), bin = this.bins[hashVal];
        return bin.find(p => p.first === key)?.second ?? null; 
    }

    has(key) {
        const hashVal = this.hash(key), bin = this.bins[hashVal];
        return bin.findIndex(p => p.first === key) != -1;
    }

    remove(key) {
        const hashVal = this.hash(key), bin = this.bins[hashVal];
        const idx = bin.findIndex(p => p.first === key);
        if (idx == -1) return false;
        
        this.len--;
        bin.splice(idx, 1);
    }

    length() {
        return this.len;
    }

    clear() {
        this.len = 0;
        this.bins.forEach(arr => arr.length = 0);
    }

    keys() {
        return this.bins.reduce((acc, bin) => acc.concat(bin.map(p => p.first)), []);
    }

    values() {
        return this.bins.reduce((acc, bin) => acc.concat(bin.map(p => p.second)), []);
    }

    entries() {
        return this.bins.reduce((acc, bin) => acc.concat(bin), []);
    }
}

