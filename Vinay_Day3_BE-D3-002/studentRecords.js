// Student Records System

const students = [
    {
        rollNo: 1,
        name: "Vinay",
        marks: [85, 90, 88]
    },
    {
        rollNo: 2,
        name: "Rahul",
        marks: [75, 80, 70]
    },
    {
        rollNo: 3,
        name: "Giri",
        marks: [75, 92, 80]
    }
];

console.log("===== Student Records =====");

students.forEach(student => {
    const total = student.marks.reduce((a, b) => a + b, 0);
    const average = total / student.marks.length;

    console.log(
        `${student.name} | Total: ${total} | Average: ${average.toFixed(2)}`
    );
});

// Find Topper
let topper = students[0];
let highestAverage = 0;

students.forEach(student => {
    const avg =
        student.marks.reduce((a, b) => a + b, 0) /
        student.marks.length;

    if (avg > highestAverage) {
        highestAverage = avg;
        topper = student;
    }
});

console.log("\nTopper:");
console.log(topper.name);