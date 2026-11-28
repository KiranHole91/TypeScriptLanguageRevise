type Employee = {
    name: string;
    salary: number;
};

const employees: Employee[] = [
    { name: "Amit", salary: 85000 },
    { name: "Priya", salary: 120000 },
    { name: "Rahul", salary: 150000 },
    { name: "Sneha", salary: 95000 },
    { name: "Vikram", salary: 200000 },
];

// filter: keep employees earning over 100000
const highEarners: Employee[] = employees.filter(emp => emp.salary > 100000);
console.log("High earners:", highEarners);

// map: get only their names
const highEarnerNames: string[] = highEarners.map(emp => emp.name);
console.log("Names:", highEarnerNames);

// filter + map chained together
const result: string[] = employees
    .filter(emp => emp.salary > 100000)
    .map(emp => `${emp.name} earns ${emp.salary}`);
console.log(result);
