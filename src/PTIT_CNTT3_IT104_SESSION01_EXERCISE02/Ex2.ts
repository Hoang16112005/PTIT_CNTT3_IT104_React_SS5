class Student {
    id: number;
    age: number;
    email: string;

    constructor (id_value: number, age_value: number, email_value: string) {
        this.id = id_value;
        this.age = age_value;
        this.email = email_value;
    }
} 

let students: Student[] = [];  

let student1 = new Student(1, 20, "nxh16112005@gmail.com");
let student2 = new Student(2, 21, "linhbeo@gmail.com");
let student3 = new Student(3, 22, "nguyenvana@gmail;.com");

students.push(student1, student2, student3);

for (let student of students) {
    console.log(`ID: ${student.id}, Age: ${student.age}, Email: ${student.email}`);
}
         
