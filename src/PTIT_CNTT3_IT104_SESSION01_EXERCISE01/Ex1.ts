class Vehicle {
    name: string;
    year: number;
    company: string;

    constructor(name_value: string, year_value: number, company_value: string) {
        this.name = name_value;
        this.year = year_value;
        this.company = company_value;
    }
}

let vehicle1 = new Vehicle("Toyota Camry", 2020, "Toyota");
let vehicle2 = new Vehicle("Honda Accord", 2019, "Honda");
console.log(vehicle1);
console.log(vehicle2);

