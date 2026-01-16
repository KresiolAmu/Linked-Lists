class Node {
    constructor(value = null, nextNode = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
}

class LinkedList {
    constructor(value = null, nextNode = null) {
        this.node = new Node(value, nextNode);
    }

    append(value) {
        let current = this.node;
        let counter = 0;
        while (current.nextNode !== null) {
            counter++;
            current = current.nextNode;
        }
        let node = new Node(value);
        current.value === null ? (this.node = node) : (current.nextNode = node);
    }

    prepend(value) {
        let node = new Node(value);
        node.nextNode = this.node;
        this.node = node;
    }

    size() {
        let current = this.node;
        let counter = 0;
        while (current !== null) {
            counter++;
            current = current.nextNode;
        }
        return counter;
    }

    head() {
        return this.node.value;
        // this.node === null ? undefined : this.node;
    }

    tail() {
        if (this.node.value === null) return undefined;
        let current = this.node;
        while (current.nextNode !== null) {
            current = current.nextNode;
        }
        return current;
    }

    at(index) {
        let current = this.node;
        let counter = 0;
        let num = parseInt(index);
        if (Number.isNaN(num)) return `Invalid index value`;
        if (index === 0) {
            return current.value;
        }
        while (counter !== index) {
            if (current.nextNode === null) return undefined;
            current = current.nextNode;
            counter++;
        }
        return current.value;
    }

    pop() {
        if (this.node.value === null) return undefined;
        let firstNode = this.node;
        this.node = this.node.nextNode;
        return firstNode.value;
    }

    contains(value) {
        let current = this.node;
        while (true) {
            if (current === null) return false;
            if (current.value === value) return true;
            current = current.nextNode;
        }
    }

    findIndex(value) {
        let current = this.node;
        let counter = 0;
        while (true) {
            if (current === null) return -1;
            if (current.value === value) return counter;
            counter++;
            current = current.nextNode;
        }
    }

    toString() {
        if (this.node.value === null) return `""`;
        let current = this.node;
        let string = "";
        while (current !== null) {
            string = string.concat(`(${current.value}) -> `);
            current = current.nextNode;
        }
        return (string = string.concat(`(null)`));
    }

    insertAt(index, ...values) {
        if (index < 0) throw new RangeError("Index out of bounds");
        if (values.length === 0) return;
        let current = this.node;
        let counter = 1;
        if (index === 0) {
            for (let i = values.length - 1; i >= 0; i--) {
                let node = new Node(values[i]);
                node.nextNode = this.node;
                this.node = node;
            }
        } else {
            // also check if index is invalid
            while (index !== counter) {
                if (current.nextNode === null)
                    throw new RangeError("Index out of bounds");
                current = current.nextNode;
                counter++;
            }
            let rightNode = current.nextNode;
            for (let i = values.length - 1; i >= 0; i--) {
                let node = new Node(values[i]);
                node.nextNode = rightNode;
                rightNode = node;
            }
            current.nextNode = rightNode;
        }
    }

    removeAt(index) {
        if (index < 0) throw new RangeError("Index out of bounds");
        let current = this.node;
        let counter = 1;
        let rightNode = current.nextNode;
        let leftNode = current;
        if (index === 0) {
            this.node = rightNode;
        } else {
            while (index >= counter) {
                leftNode = current;
                current = current.nextNode;
                rightNode = current.nextNode;
                counter++;
            }
            leftNode.nextNode = rightNode;
        }
    }
}

// let list = new LinkedList("dog");
// list.append("dog+1");
// list.prepend("dog-1");
// list.prepend("dog-2");
// console.log(list.size());
// console.log(list.head());
// console.log(list.tail());
// console.log("Index lookup: " + list.at(1));
// console.log("Index lookup: " + list.at(2));
// console.log("Popped: " + list.pop() + ", Current Head: " + list.head());
// console.log("Contains 'cat':" + list.contains("cat"));
// console.log("Contains 'dog':" + list.contains("dog"));
// console.log("Find index of `cat`: " + list.findIndex("cat"));
// console.log("Find index of `dog+1`: " + list.findIndex("dog+1"));
// console.log(list.insertAt(3, "cat", "cat+1", "cat+2"));
// list.removeAt(5);
// console.log(list.toString());
// console.log(list);
// console.log(list.at(5));
// let test = new Node("dog", "cat");
// console.log(test["value"], test["nextNode"]);

// let newList = new LinkedList();
// console.log(newList.tail());
// console.log(newList.toString());

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
console.log(list.toString());
