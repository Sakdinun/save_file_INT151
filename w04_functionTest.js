const words = ["apaple","Mango","orange","Banana"]
words.reverse() //ปรับแก้ array ต้นฉบับ
// console.log(words);

// 1. annonymouse arrow function
const startAwords = words.filter(    word   => word.startsWith('o')      )
console.log(startAwords);


// 2. annoymouse function declaration
const startAwords2 = words.filter(function (word) {
    return word.startsWith("o")
})
console.log(startAwords2);

// 3. named arrow function
const checkSTartA = (word) => word.startsWith("o")
const startAwords3 = words.filter(checkSTartA)
console.log(startAwords3);


// 4. named function declaration
function checkStartO (word) {
    return word.startsWith("B")
}
const startAwords4 = words.filter(checkStartO)
console.log(startAwords4);


let startAwords5_Ar = []
words.forEach(word => {
    if (checkStartO(word)){
        startAwords5_Ar.push(word)
    }
})

const employees=[
    {
    id: "e1001",
    firstname: "Somchai",
    lastname: "Jaidee",
  },
  {
    id: "e1002",
    firstname: "Pornchai",
    lastname: "Deejai",
  },
  {
    id: "e1005",
    firstname: "Suda",
    lastname: "Rakdee",
  },
]

const showName = employees.map((info) => `${info["firstname"]} ${info["lastname"]}`.toUpperCase())
console.log(showName);

const meeJai = employees
    .map(
        (info) => `${info["firstname"]} ${info["lastname"]}`.toUpperCase()
    )
    .filter(
        (fullname) => fullname.includes("JAI")
    )
console.log(showName);
console.log(meeJai);



const carts = [
  { productId: 1002, price: 10, amount: 5 },
  { productId: 2005, price: 100, amount: 2 },
  { productId: 5001, price: 5, amount: 4 },
]
//net price = total price * VAT 7%

//039
//หลังบ้าน SIT
const net_price = carts.reduce((total, cart) => total + (cart.price * cart.amount), 0)* 1.07
console.log(net_price );


