class Person {
    constructor(value_fullname, value_age) {
        this.fullname = value_fullname;
        this.age = value_age;
    }
    //hàm lấy thông tin
    getInfo() {
        return `Name: ${this.fullname}, Age: ${this.age}`;
    }
    //hàm cập nhật thông tin
    setName(newName) {
        this.fullname = newName;
    }
    getAge() {
        return `Tuổi hiện tại ${this.age}`;
    }
    setAge(newAge) {
        this.age = newAge;
    }
}
let sv1 = new Person("Nguyen Van A", 20);
