// const name: string = "Sara";
// const age: number = 25;
// const isActive: boolean = true;
// const phones: string[] = ["0101", "0102"];   // array of strings
// export { name, age, isActive, phones };
// console.log(name, age, isActive, phones);

// const name2 : string = 'sama';
// const age2 : number = 29;
// const isActive2 : boolean = false;
// const phones2 : string[] = ['0103', '0104'];
// export { name2, age2, isActive2, phones2 };
// console.log(name2, age2, isActive2, phones2);

// interface Person {
//     name: string;
//     age: number;
//     isActive: boolean;
//     phones: string[];
// }
// const p1: Person = {
//     name: 'sama',
//     age: 29,
//     isActive: false,
//     phones: ['0103', '0104']
// };
// console.log(p1.name, p1.age, p1.isActive, p1.phones);
// interface Patient {
//   id: number;
//   name: string;
//   email?: string;  // ? يعني اختياري
//   age: number;
//   status: "active" | "inactive";               // لازم واحدة من القيمتين بس
// }
// function getPatientsOver30(patients: Patient[]): Patient[] {
//   return patients.filter((p) => p.age > 30);
// }
// console.log(getPatientsOver30([
//   { id: 1, name: "Sara", age: 25, status: "active" },
//   { id: 2, name: "Ali", age: 35, status: "inactive" },
//   { id: 3, name: "John", age: 40, status: "active" },
// ]));
// const greet = (name: string): string => `Welcome ${name}`;
// console.log(greet("Sara"));

// async function getUser(id: number): Promise<Patient> {
//   const res = await fetch(`https://dummyjson.com/users/${id}`);
//   return res.json();
// }

// // async function main() {
// //   const user = await getUser(1);
// //   console.log(user);
// // }
// // main();
// interface PaginatedResponse<T> {
//   data: T[];
//   total: number;
//   page: number;
// }

// const res: PaginatedResponse<Patient> = { data: [], total: 2, page: 1 };
// const res: PaginatedResponse<Appointment> = { data: [], total: 2, page: 1 };
// const res: PaginatedResponse<Invoice> = { data: [], total: 2, page: 1 };
// console.log(res);
interface Patient {
  id: number;
  name: string;
  phone: string;
  email?: string;  // ? يعني اختياري
  age: number;
  status: "active" | "inactive";               // لازم واحدة من القيمتين بس
}
interface Appointment{
    id: number;
    patientId: number;
    date: string;
    status: "scheduled" | "completed" | "cancelled";
}
const patients: Patient[] = [
  { id: 1, name: "Sara", phone: "0101", age: 25, status: "active" },
  { id: 2, name: "Ali", phone: "0102", age: 35, status: "inactive" },
    { id: 3, name: "John", phone: "0103", age: 40, status: "active" }
];
function getActivePatients(patients: Patient[]): Patient[] {
  return patients.filter((p) => p.status === "active");
}
console.log(getActivePatients(patients));