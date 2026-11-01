// const person = {
//     name: 'Arman',

//     greet: () => {
//         console.log(this.name);
//     }
// };
// person.greet()

// const person = {
//     name: 'Arman',

//     greet: function() {
//         console.log(this.name);
//     }
// };
// person.greet();

// const user1 = {
//   name: "Arman",

//   greet() {
//     console.log(this.name);
//   }
// };

// const user2 = {
//   name: "Yousuf"
// };

// user2.greet = user1.greet;

// user1.greet();
// user2.greet();

// const person1 = {
//   name: "Ali",
// };
// const person2 = {
//     name: 'Umar',
// };

// function introduce() {
//     console.log(this.name);
// }

// person1.greet = introduce;
// person2.greet = introduce;

// person1.greet();
// person2.greet();

// function introduce() {
//   console.log(this.name);
// }

// const person1 = {
//   name: "Ali"
// };

// const person2 = {
//   name: "Umar"
// };

// const greet = introduce;

// greet();

// "use strict";

// const user = {
//   name: "Arman",

//   greet() {
//     console.log(this.name);
//   }
// };

// const greet = user.greet;

// greet();

// "use strict";

// const user = {
//   name: "Arman",

//   greet() {
//     console.log(this.name);
//   }
// };

// const greet = user.greet;

// user.greet();
// greet.call(user);

"use strict";

function calculate(a, b) {
  console.log(this.number + a + b);
}

const calculator = {
  number: 10
};

calculate.call(calculator, 5, 15);

calculate.apply(calculator, [5, 15]);