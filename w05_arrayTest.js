console.log(Array.isArray([])); // true
console.log(Array.isArray(["a",12, false])); // true
console.log(Array.isArray(new Array(2))); // true

console.log(Array.isArray("[]")); // false
console.log(Array.isArray(123)); // false
console.log(Array.isArray(false)); // false
console.log(Array.isArray("1")); //false
console.log(Array.isArray({})); //false


const num1 = [1,2,3]
const num2 = [4,5,6]

console.log([...num1, ...num2]);
console.log(num1.concat(num2));


console.log(num1.toString());
console.log(num1.toString());
console.log(num1.join("."));
console.log(num1.join(","));
console.log(num1.join("_"));
console.log(num1.join(" "));

console.log("mangoteen".includes("go")); // true
console.log(["mangoteen", 'mango'].includes("go")); // false

console.log(num1);
console.log(num1.reverse());
console.log(num1);


const array14 = [2,4,1,21,100000]
let sortedArray14 = [...array14].sort((a,b) => a-b )
console.log(sortedArray14);

const students5 = [
  { id: 66500102, name: "Suda", gpa: 2.5 },
  { id: 66500555, name: "ada", gpa: 2.8 },
  { id: 66500589, name: "pornchai", gpa: 3.25 },
  { id: 66500104, name: "Pornsak", gpa: 3.8 },
]

let newStudent = [...students5].map( (n) => n.name.toLowerCase()).sort()

let newBeautyArray = []

console.log(newStudent);

for (let i = 0; i < newStudent.length; i++){
    let findIt = null
    for (let j = 0; j < students5.length; j++){
        if (newStudent[i] === students5[j].name.toLowerCase()) {
            findIt = students5[j]
            break;
        }
    }
    newBeautyArray.push(findIt)
}




console.log(newBeautyArray);







