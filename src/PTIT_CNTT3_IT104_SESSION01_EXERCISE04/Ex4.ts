class Vehicle02 {
    public name: string;
    protected year: number;
    private company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}