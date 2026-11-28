import { LinkedList } from "./LinkedList.js";

class HashMap {
    constructor(loadFactor = 0.75, capacity = 16) {
        this.loadFactor = loadFactor;
        this.capacity = capacity;
        this.buckets = new Array(capacity)

        for (let i = 0; i < capacity; i++) {
            this.buckets[i] = new LinkedList()
        }
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    set(key, value) {
        const bucket = this.buckets[this.hash(key)]

        if(this.has(key)) {
            let current = bucket.getHead();
            while (current !== null) {
                if (current.value.key === key) {
                    current.value.value = value;
                    return;
                } else {
                    current = current.nextNode;
                }
            }
        } else {
            const currentCapacity = this.length() / this.capacity;

            if(currentCapacity >= this.loadFactor) {
                const entries = this.entries();
                this.clear();
                this.capacity *= 2;
                for (let i = 0; i < this.capacity; i++) {
                    this.buckets[i] = new LinkedList()
                }
                for(let entry of entries) {
                    this.set(entry[0], entry[1]);
                }
            }

            if (bucket.getHead() === undefined) {
                this.buckets[this.hash(key)].append({ key: key, value: value });
                return;
            } else {
                let current = bucket.getHead();
                while (current !== null) {
                    if (current.value.key === key) {
                        current.value.value = value;
                        return;
                    } else {
                        current = current.nextNode;
                    }
                }
                this.buckets[this.hash(key)].append({ key: key, value: value });
                return;
            }
        }
    }

    get(key) {
        const bucket = this.buckets[this.hash(key)];
        let current = bucket.getHead();

        while (current) {
            if (current.value.key === key) return current.value.value;
            else current = current.nextNode;
        }
        return undefined;
    }

    has(key) {
        const bucket = this.buckets[this.hash(key)];
        let current = bucket.getHead();

        while (current) {
            if (current.value.key === key) return true;
            else current = current.nextNode;
        }

        return false;
    }

    remove(key) {
        if (this.has(key)) {
            const bucket = this.buckets[this.hash(key)];
            let before = bucket.getHead();
            let current = before.nextNode;

            if (before.value.key === key) {
                bucket.head = current
                return true;
            } else {
                while (current.value.key !== key) {
                    before = current;
                    current = current.nextNode;
                }
                before.nextNode = current.nextNode;
                return true;
            }
        } else return false
    }

    length() {
        let count = 0;
        for (let bucket of this.buckets) {
            //console.log(bucket.head)
            if (bucket.head !== null) {
                let current = bucket.getHead();
                while (current !== null) {
                    count++;
                    current = current.nextNode;
                }
            } else continue
        }
        return count;
    }

    clear() {
        for (let bucket of this.buckets) {
            bucket.head = null;
        }
    }

    keys() {
        let arr = [];
        for (let bucket of this.buckets) {
            if (bucket.getHead() === undefined) {
                continue;
            } else {
                let current = bucket.getHead();
                while(current !== null) {
                    arr.push(current.value.key);
                    current = current.nextNode;
                }
            }
        }
        return arr;
    }

    values() {
        let arr = [];
        for(let bucket of this.buckets) {
            if(bucket.getHead() === undefined) {
                continue;
            } else {
                let current = bucket.getHead();
                while(current !== null) {
                    arr.push(current.value.value);
                    current = current.nextNode;
                }
            }
        }
        return arr;
    }

    entries() {
        let arr = [];

        for(let bucket of this.buckets) {
            if(bucket.getHead() === undefined) {
                continue;
            } else {
                let current = bucket.getHead();
                while(current !== null) {
                    let tuple = []
                    tuple.push(current.value.key);
                    tuple.push(current.value.value);
                    arr.push(tuple);
                    current = current.nextNode;
                }
            }
        }
        return arr;
    }

    log() {
       for (let i = 0; i < this.capacity; i++) {
            let str = `bucket[${i}]: `;
            if (this.buckets[i].getHead() !== undefined) {
                let current = this.buckets[i].getHead();
                while (current !== null) {
                    str += `( ${current.value.key} : ${current.value.value} ) -> `;
                    current = current.nextNode;
                }
                str = str.slice(0, -3)
            }
            console.log(str)
        } 
    }
}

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

console.log(`load factor: ${test.loadFactor} | capacity: ${test.capacity}`)

test.log()

test.set('ice cream', 'purple')
test.set('jacket', 'yellow')
console.log("\nBEGIN TEST 1\n")
console.log(`load factor: ${test.length() / test.capacity} | capacity: ${test.capacity}`)
test.log()
test.set('moon', 'silver')
console.log("\nBEGIN TEST 2\n")
console.log(`load factor: ${test.length() / test.capacity} | capacity: ${test.capacity}`)
test.log()
/*
let hash = new HashMap()
console.log(`load factor: ${hash.loadFactor} | capacity: ${hash.capacity}`)

hash.set("a", "1")
hash.set("b", "2")
hash.set("c", "3")
hash.set("d", "4")
hash.set("e", "5")
hash.set("f", "6")
hash.set("g", "7")
hash.set("h", "8")
hash.set("i", "9")
hash.set("j", "10")
hash.set("k", "11")
hash.set("l", "12")
hash.set("m", "13")
hash.set("n", "14")
hash.set("o", "15")
hash.set("p", "16")
hash.set("q", "17")
hash.set("r", "18")
hash.set("s", "19")
hash.set("t", "20")
hash.set("vnob", "data")
hash.set("vnob", "data overwrite")


for (let i = 0; i < hash.capacity; i++) {
    let str = `bucket[${i}]: `;
    if (hash.buckets[i].getHead() !== undefined) {
        let current = hash.buckets[i].getHead();
        while (current !== null) {
            str += `( ${current.value.key} : ${current.value.value} ) -> `;
            current = current.nextNode;
        }
        str = str.slice(0, -3)
    }
    console.log(str)
}

console.log("begin test")
//hash.clear()
hash.set("vnob", "data")

for (let i = 0; i < hash.capacity; i++) {
    let str = `bucket[${i}]: `;
    if (hash.buckets[i].getHead() !== undefined) {
        let current = hash.buckets[i].getHead();
        while (current !== null) {
            str += `( ${current.value.key} : ${current.value.value} ) -> `;
            current = current.nextNode;
        }
        str = str.slice(0, -3)
    }
    console.log(str)
}

let arr = hash.entries()

for(let item of arr) { console.log(item) }

*/