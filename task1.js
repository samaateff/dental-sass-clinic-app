function printName(name) {
    return `Hello, ${name}! Welcome to the coding world.`;
}
console.log(printName("Alice"));
//---------------
const printName2 = (name) => {
    return `Hello, ${name}! Welcome to the coding world.`;
};
console.log(printName2("Bob"));
//---------------
const patients = [
    { id: 1, age: 25, phone: "123-456-7890", name: "John Doe" },
    { id: 2, age: 30, phone: "987-654-3210", name: "Jane Smith" }
];
for (const patient of patients) {
    console.log(patient.name);
}
//---------------------------------
patients.forEach((patient) => {
    console.log(`Patient ID: ${patient.id}, Name: ${patient.name}, Age: ${patient.age}, Phone: ${patient.phone}`);
});
//---------------------------------
function printNames(list) {
    for (const item of list) {
        console.log(item.name);
    }
}
printNames(patients);
//---------------------------------
const sick = patients.filter((patient) => {
 return patient.age < 30;
})
console.log(sick);
//---------------------------------
function sickPatients(list){
    return list.filter((item) => item.age < 30);
}
sickPatients(patients);
console.log(sickPatients(patients));
//---------------------------------
//forEach بتلف وخلاص ومبترجعش حاجة. أما map فبترجع array جديد فيه ناتج التحويل على كل عنصر. هنستخدمها كتير في React عشان نحول الداتا لعناصر على الشاشة.
const treatments = [
  { id: 1, name: "Cleaning", price: 300 },
  { id: 2, name: "Filling", price: 600 },
];

const names = treatments.map((t) => t.name);
console.log(names); // ["Cleaning", "Filling"]
// const name = treatments[0].name;
// const price = treatments[0].price;
const { name, price } = treatments[0];
console.log(name, price); // Cleaning 300
const printTreatment = ({ name, price }) => {
  console.log(`${name}: ${price} EGP`);
};
printTreatment(treatments[1]);
//3. Spread: نسخ وتعديل من غير ما نغير الأصل
const patient = { id: 1, name: "Sara", age: 25 };
const updated = { ...patient, age: 26 };
console.log(updated); // { id: 1, name: "Sara", age: 26 }
console.log(patient.age); // 25 (الأصل ما اتغيرش)