let employees = [
    { name: "Rahul", salary: 45000 },
    { name: "Priya", salary: 65000 },
    { name: "Arun", salary: 120000 },
    { name: "Kiran", salary: 55000 },
    { name: "Divya", salary: 90000 }
];

let employeeNames = employees.map(function (employee) {
    return employee.name;
});

console.log("Employee Names:", employeeNames);

let highSalaryEmployees = employees.filter(function (employee) {
    return employee.salary > 50000;
});

console.log("Employees earning above ₹50,000:", highSalaryEmployees);

let firstEmployeeAboveOneLakh = employees.find(function (employee) {
    return employee.salary > 100000;
});

console.log(
    "First employee earning above ₹1,00,000:",
    firstEmployeeAboveOneLakh
);

let totalSalary = employees.reduce(function (total, employee) {
    return total + employee.salary;
}, 0);

console.log("Total Salary Expense: ₹" + totalSalary);


let electronicProducts = ["Laptop", "Mouse", "Keyboard"];
let homeProducts = ["Chair", "Table"];

let allProducts = [...electronicProducts, ...homeProducts];

console.log("Merged Products:", allProducts);

let updatedProducts = [...electronicProducts, "Headphones"];

console.log("Original Products:", electronicProducts);
console.log("Updated Products:", updatedProducts);


function checkout(...products) {
    console.log("Products Received:", products);
    console.log("Total Number of Products:", products.length);
}

checkout("Laptop", "Mouse", "Keyboard", "Headphones");


//Task 3


let student = {
    name: "Rahul",
    department: "Computer Science",
    marks: [85, 90, 78]
};

let { name, department, marks } = student;

let [javascript, html, css] = marks;

let totalMarks = javascript + html + css;

let averageMarks = totalMarks / marks.length;

console.log("Student Name:", name);
console.log("Department:", department);
console.log("JavaScript Marks:", javascript);
console.log("HTML Marks:", html);
console.log("CSS Marks:", css);
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks.toFixed(2));


let productName = "Apple iPhone 16 Pro";
let searchText = "   IPHONE   ";

let cleanedSearch = searchText.trim();

console.log("After trim:", cleanedSearch);

let lowercaseSearch = cleanedSearch.toLowerCase();
let lowercaseProduct = productName.toLowerCase();

console.log("Lowercase Search:", lowercaseSearch);

let productFound = lowercaseProduct.includes(lowercaseSearch);

console.log("Product Found:", productFound);

if (productFound) {
    let highlightedProduct = productName.replace(
        /iphone/i,
        "[iPhone]"
    );

    console.log("Highlighted Product:", highlightedProduct);
} else {
    console.log("Product not found");
}


// Task 5


let movies = [
    "Inception",
    "Interstellar",
    "Avengers",
    "Titanic"
];

console.log("Original Movies:", movies);

movies.push("Batman");
movies.push("Joker");

console.log("After push:", movies);

let removedLastMovie = movies.pop();

console.log("Removed Last Movie:", removedLastMovie);
console.log("After pop:", movies);

// 3. Remove the first movie using shift()
let removedFirstMovie = movies.shift();

console.log("Removed First Movie:", removedFirstMovie);
console.log("After shift:", movies);

movies.unshift("Featured: Avatar");

console.log("After unshift:", movies);


let movieIndex = movies.indexOf("Avengers");

if (movieIndex !== -1) {
    movies.splice(movieIndex, 1, "The Avengers");
}

console.log("After splice:", movies);

let ratings = [8.5, 9.2, 7.8, 8.9, 9.0];

ratings.sort(function (a, b) {
    return b - a;
});

console.log("Ratings in Descending Order:", ratings);


let movieExists = movies.includes("Interstellar");

console.log("Does Interstellar exist?", movieExists);