// DOM attributes & Properties
// DOM Attributes: "It provides additional information or configuration to HTML elements."
// getAttribute(): "used to retrieve the value of a specified HTML attribute from an element"
const myLink = document.getElementById("myLink");
console.log(myLink.getAttribute("href"));
console.log(myLink.getAttribute("id"));
console.log(myLink.getAttribute("target"));

// setAttribute(): "used to set a new attribute or update an existing attribute on an HTML element"
const image = document.getElementById("image");
image.setAttribute("alt", "image Test");

// Updating an existing attribute
const secondImage = document.getElementById("secondImage");
secondImage.setAttribute("alt", "Updated alt");

// removeAttribute(): "removes a specified attribute from an HTML element"
const username = document.getElementById("username");
username.removeAttribute("placeholder");
console.log(username);

// hasAttribute(): "checks whether a specified attribute exists on an HTML element"
const buttonTest = document.getElementById("buttonTest");
buttonTest.hasAttribute("disabled");
console.log(buttonTest);

// DOM Properties:
// attributes property: "It returns a live NamedNodeMap containing all attributes of an HTML element"
const name = document.getElementById("name");
console.log(name.attributes);

// Task
const profileImage = document.getElementById("profileImage");
const userName = document.getElementById("userName");
const email = document.getElementById("email");
const accountStatus = document.getElementById("accountStatus");
const profileLink = document.getElementById("profileLink");

profileImage.getAttribute("src");
console.log(profileImage);
profileImage.setAttribute("alt", "Profile Picture");
console.log(profileImage);
email.value = "kashifkhan@gmail.com";
accountStatus.textContent = "Account is Activated";
console.log(profileImage.hasAttribute("alt"));
console.log(profileImage.attributes);
console.log(profileImage.attributes.length);
console.log(email.value);
console.log(email.getAttribute("value"));
profileLink.removeAttribute("href");
console.log(profileLink.attributes);
