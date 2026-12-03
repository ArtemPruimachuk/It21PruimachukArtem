{
  console.log("=== Завдання 1 ===");
  let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

  console.log("Весь масив:", colors);
  console.log("Перший елемент:", colors[0]);
  console.log("Третій елемент:", colors[2]);
  console.log("Останній елемент:", colors[colors.length - 1]);
  console.log("Кількість елементів:", colors.length);
}

{
  console.log("=== Завдання 2 ===");
  let numbers = [10, 20, 30, 40, 50];

  numbers[0] = 100;
  numbers[2] = 300;

  console.log(numbers);
}

{
  console.log("=== Завдання 3 ===");
  let fruits = ["Apple", "Banana", "Orange"];

  fruits.push("Kiwi");
  console.log("Після push('Kiwi'):", fruits);

  fruits.unshift("Mango");
  console.log("Після unshift('Mango'):", fruits);

  fruits.pop();
  console.log("Після pop():", fruits);

  fruits.shift();
  console.log("Після shift():", fruits);
}

{
  console.log("=== Завдання 4 ===");
  let numbers = [5, 10, 15, 20, 25];
  let sum = 0;

  for (let num of numbers) {
    console.log(num);
    sum += num;
  }

  console.log("Сума:", sum);
}

{
  console.log("=== Завдання 5 ===");
  let student = {
    name: "Іван",
    surname: "Петренко",
    age: 18,
    group: "КН-21",
    isStudent: true
  };

  console.log("Весь об'єкт:", student);
  console.log("name:", student.name);
  console.log("surname:", student.surname);
  console.log("age:", student.age);
  console.log("group:", student.group);
  console.log("isStudent:", student.isStudent);
}

{
  console.log("=== Завдання 6 ===");
  let phone = {
    brand: "Apple",
    model: "iPhone 15",
    price: 30000
  };

  phone.model = "iPhone 16";
  phone.price = 35000;
  phone.color = "Black";
  phone.memory = 256;
  delete phone.price;

  console.log(phone);
}

{
  console.log("=== Завдання 7 ===");
  let products = [
    { name: "Laptop", price: 25000 },
    { name: "Phone", price: 15000 },
    { name: "Monitor", price: 8000 }
  ];

  for (let product of products) {
    console.log(`${product.name} — ${product.price} грн`);
  }
}