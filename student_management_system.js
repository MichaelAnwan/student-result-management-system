// student_management_system.js

// Array of student objects
const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        department: "Computer Science",
        scores: [70, 85, 90]
    },
    {
        id: 2,
        name: "Mary",
        age: 21,
        department: "Information Technology",
        scores: [40, 45, 50]
    },
    {
        id: 3,
        name: "David",
        age: 22,
        department: "Software Engineering",
        scores: [88, 92, 95]
    },
    {
        id: 4,
        name: "Grace",
        age: 19,
        department: "Computer Science",
        scores: [60, 75, 80]
    },
    {
        id: 5,
        name: "Sarah",
        age: 20,
        department: "Cyber Security",
        scores: [55, 65, 70]
    }
];

// Function to calculate average score
function calculateAverage(scores) {
    let total = 0;

    for (let score of scores) {
        total += score;
    }

    return total / scores.length;
}

// 1. Display All Students
console.log("=== ALL STUDENTS ===");

for (let student of students) {
    console.log(
        `ID: ${student.id}, Name: ${student.name}, Department: ${student.department}`
    );
}

// 2. Calculate Average Score
console.log("\n=== AVERAGE SCORES ===");

for (let student of students) {
    const average = calculateAverage(student.scores);

    console.log(
        `${student.name} - Average Score: ${average.toFixed(2)}`
    );
}

// 3. Determine Pass or Fail
console.log("\n=== PASS OR FAIL ===");

for (let student of students) {
    const average = calculateAverage(student.scores);

    if (average >= 50) {
        console.log(`${student.name} - PASS`);
    } else {
        console.log(`${student.name} - FAIL`);
    }
}

// 4. Find the Best Student
let bestStudent = students[0];
let highestAverage = calculateAverage(bestStudent.scores);

for (let student of students) {
    const average = calculateAverage(student.scores);

    if (average > highestAverage) {
        highestAverage = average;
        bestStudent = student;
    }
}

console.log("\n=== BEST STUDENT ===");
console.log(`Name: ${bestStudent.name}`);
console.log(`Average Score: ${highestAverage.toFixed(2)}`);