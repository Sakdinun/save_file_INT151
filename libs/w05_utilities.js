// 039
// หลังบ้าน SIT

// name export
function echo(msg) {
    return msg
}

//default export
function getLength(str) {
    return str.length
}

const GPAAverage = 3.0
class Book {
    constructor(isbn){
        this.isbn = isbn
    }
}


export { echo, getLength as default, Book as BookManagement }