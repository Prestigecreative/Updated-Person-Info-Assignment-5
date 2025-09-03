// Create a person object with properties
let person = {
    name: "Olawunmi M. Bello",   // Person's full name
    age: 29,                     // Age
    city: "Ado Ekiti",           // City
    email: "Olawunmibello@gmail.com",  // Email address
    phone: "+2348102757234",     // Phone number
    interests: ["coding", "reading", "traveling"], // Example interests

    // Method to introduce the person
    introduce: function () {
        return `Hi, my name is ${this.name}. I am ${this.age} years old and I live in ${this.city}.`;
    },

    // Method to update properties
    updateDetails: function (newEmail, newPhone, newInterests) {
         this.email = newEmail || this.email ?.value;""
         this.phone = newPhone || this.phone ?.value;''
         this.interests = newInterests || this.interests ?.value;''
    },

    // Method to display current info
    displayInfo: function () {
        return `
    Name: ${this.name}
    Age: ${this.age}
    City: ${this.city}
    Email: ${this.email}
    Phone: ${this.phone}
    Interests: ${this.interests}
        `;
    }
};

// Log person object and introduction to console
console.log(person);
console.log(person.introduce());

// Display initial info on webpage
document.getElementById("personInfo").textContent = person.displayInfo();

// Handle form submission to update person object
document.getElementById("updateForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page refresh

    // Get values from form fields
    let newEmail = document.getElementById("email").value;
    let newPhone = document.getElementById("phone").value;
    let newInterests = document.getElementById("interests").value;

    // Update person object
    person.updateDetails(newEmail, newPhone, newInterests);

    // Display updated info
    document.getElementById("personInfo").textContent = person.displayInfo();

    // Log to console
    console.log("Updated person:", person);
});
