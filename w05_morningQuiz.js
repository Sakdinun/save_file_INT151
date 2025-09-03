function getPassingNames(studentScores){
    return studentScores.filter( (e) => e["score"] >= 70 )
                        .map( (n) => n["name"].toUpperCase())
}



const studentScores = [
    {name:'Alice',score:85},
    {name:'Bob',score:92},
    {name:'Charile',score:68},
    {name:'David',score:55},
    {name:'Eve',score:78}
]

const passingNames = getPassingNames(studentScores);
console.log(passingNames);
