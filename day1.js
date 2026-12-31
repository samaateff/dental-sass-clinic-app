// function greet(name){
//     return `Hello, ${name}! Welcome to the coding world.`;
// }
// const greet2 = (name) => `Hello, ${name}! Welcome to the coding world.`;
// console.log(greet("Alice"));
// console.log(greet2("Bob"));
// /////////////===============///////////////
// const patients = [
//     { id : 1 , age : 25 , phone : "123-456-7890" , name : "John Doe" },
//     { id : 2 , age : 30 , phone : "987-654-3210" , name : "Jane Smith" },
//     { id : 3 , age : 22 , phone : "555-555-5555" , name : "Alice Johnson" },
//     { id : 4 , age : 28 , phone : "111-222-3333" , name : "Bob Brown" },
//     { id : 5 , age : 35 , phone : "444-444-4444" , name : "Charlie Davis" }
// ];
// for (const patient of patients) {
//   console.log(patient.name);
// }
// patients.forEach(patient => {
//   console.log(`Patient ID: ${patient.id}, Name: ${patient.name}, Age: ${patient.age}, Phone: ${patient.phone}`);
// });
// function printNames(list) {      
//   for (const item of list) {
//     console.log(item.name);
//   }
// }

// printNames(patients); 

// const sick = patients.filter((patient) => patient.age > 30);
// console.log(sick);
// // [ { id: 2, ... }, { id: 5, ... } ]

// function getExpensive(list) {
//   return list.filter((item) => item.age > 30);
// }

// const result = getExpensive(patients);
// console.log(result);
// //====================================================//
// function getPatientNames(list){
//   return list.map((item) => item.name);
// }
// console.log(getPatientNames(patients));
// function printPatient({ id, age, phone, name }) {
//   return `ID: ${id}, Name: ${name}, Age: ${age}, Phone: ${phone}`;
// }
// console.log(printPatient(patients[0]));
// const updatedPatient = { ...patients[0], age: 26 };
// console.log(updatedPatient); // { id: 1, age: 26, phone: "123-456-7890", name: "John Doe" }
// console.log(patients[0]); // { id: 1, age: 25, phone: "123-456-7890", name: "John Doe" }
//===========================================
// async function getAllUsers(){
//   const response = await fetch("https://dummyjson.com/users");
//   const data = await response.json();
//   console.log(data.users.map( (t) => t.firstName));
// }
// getAllUsers();
// async function getAllUsers(){
//   try {
//     const response = await fetch("https://dummyjson.com/users");
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
//     const data = await response.json();
//     console.log(data);
//     return data;
//   } catch (error) {
//     console.error("Error fetching users:", error.message);
//   } finally {
//     console.log("Fetch attempt completed.");
//   }
// }
// getAllUsers();
// fetch("https://dummyjson.com/users")
//   .then((response) => response.json())
//   // .then((data) => console.log(data.users.map((t) => t.firstName)))
//   // .then((data) => console.log(Object.keys(data)))
//   .then((data) => console.dir(data.users[0], { depth: null }))
//   .catch((error) => console.error("Error fetching users:", error.message))
//   .finally(() => console.log("Fetch attempt completed."));
async function getUsers(){
    try{
        const response = await fetch("https://dummyjson.com/users");
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data.users);
        const names = data.users.map((user) => user.firstName);
console.log(names);
    } catch (error) {
        console.error("Error fetching users:", error.message);
    } finally {
        console.log("Fetch attempt completed.");
    }
}
getUsers();
async function getUserById(id) {
  try {
    const response = await fetch(`https://dummyjson.com/users/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const { firstName, lastName, phone } = data;
    console.log(`Name: ${firstName} ${lastName}, Phone: ${phone}`);
  } catch (error) {
    console.error("Error fetching user:", error.message);
  } finally {
    console.log("Fetch attempt completed.");
  }
}

getUserById(1);
getUserById(9999);