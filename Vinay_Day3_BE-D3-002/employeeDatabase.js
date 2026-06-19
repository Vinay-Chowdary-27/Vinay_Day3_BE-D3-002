// Employee Database using Objects

const employees = [
    {
        id: 101,
        name: "Vinay",
        department: "IT",
        salary: 50000
    },
    {
        id: 102,
        name: "Rahul",
        department: "HR",
        salary: 45000
    },
    {
        id: 103,
        name: "Priya",
        department: "Finance",
        salary: 55000
    }
];

// Display Employees
console.log("===== Employee Database =====");
employees.forEach(emp => {
    console.log(emp);
});

// Search Employee
const employeeId = 101;
const employee = employees.find(emp => emp.id === employeeId);

console.log("\nEmployee Found:");
console.log(employee);

// Update Salary
employee.salary = 60000;

console.log("\nUpdated Employee Record:");
console.log(employee);