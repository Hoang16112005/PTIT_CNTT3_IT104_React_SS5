class Employee {
    constructor(name_value, company_value, phone_value) {
        this.name = name_value;
        this.company = company_value;
        this.phone = phone_value;
    }
    printInfo() {
        return `Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`;
    }
}
let emplpyee1 = new Employee("Nguyen Van B", "Tech Corp", "0123456789");
let emplpyee2 = new Employee("Tran Thi C", "Biz Solutions", "0987654321");
let emplpyee3 = new Employee("Le Van D", "Innovate Ltd", "1234567890");
console.log(emplpyee1.printInfo());
console.log(emplpyee2.printInfo());
console.log(emplpyee3.printInfo());
