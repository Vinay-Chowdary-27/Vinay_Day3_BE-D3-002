// JSON Examples

const employee = {
    id: 101,
    name: "Vinay",
    department: "IT"
};

console.log("===== Object =====");
console.log(employee);

// Object to JSON
const jsonData = JSON.stringify(employee);

console.log("\nJSON Format:");
console.log(jsonData);

// JSON to Object
const parsedData = JSON.parse(jsonData);

console.log("\nConverted Back to Object:");
console.log(parsedData);