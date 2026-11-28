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
