const user = {
  name: "",
  todos: [],
  completedTodos: [],
};

function getReply(command) {
  const lowerCommand = command.toLowerCase();
  if (lowerCommand.startsWith("hello my name is ")) {
    user.name = command.slice("Hello my name is ".length).trim();
    return "Nice to meet you " + user.name;
  }
  if (command.toLowerCase().replace("?", "").trim() === "what is my name") {
    if (user.name === "") {
      return "You haven't told me your name yet.";
    }
    return "Your name is " + user.name;
  }
  if (lowerCommand.includes("add ") && lowerCommand.includes(" to my todo")) {
    const addIndex = lowerCommand.indexOf("add ");
    const todoStart = addIndex + "add ".length;
    const todoEnd = lowerCommand.indexOf(" to my todo", todoStart);
    const todo = command.slice(todoStart, todoEnd).trim();
    user.todos.push(todo);
    return todo + " added to your todo";
  }

  if (command.startsWith("Remove ") && command.endsWith(" from my todo")) {
    const todo = command
      .slice("Remove ".length, command.length - " from my todo".length)
      .trim();
    const index = user.todos.indexOf(todo);
    if (index !== -1) {
      user.todos.splice(index, 1);
      return "Removed " + todo + " from your todo";
    }
    return todo + " is not on your todo list";
  }

  if (command === "What is on my todo?") {
    if (user.todos.length === 0) {
      return "You have no todos.";
    }

    let todoWord = "todos";

    if (user.todos.length === 1) {
      todoWord = "todo";
    }

    return (
      "You have " +
      user.todos.length +
      " " +
      todoWord +
      " - " +
      user.todos.join(" and ")
    );
  }

  if (command === "What day is it today?") {
    const currentDate = new Date();
    const day = currentDate.getDate();
    const year = currentDate.getFullYear();
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const month = months[currentDate.getMonth()];
    return day + ". of " + month + " " + year;
  }

  if (command.startsWith("what is ")) {
    const parts = command.split(" ");
    const firstNumber = Number(parts[2]);
    const operator = parts[3];
    const secondNumber = Number(parts[4]);

    if (operator === "+") {
      return firstNumber + secondNumber;
    }

    if (operator === "*") {
      return firstNumber * secondNumber;
    }

    if (operator === "-") {
      return firstNumber - secondNumber;
    }

    if (operator === "/") {
      return firstNumber / secondNumber;
    }
  }

  if (command.startsWith("Set a timer for ") && command.endsWith(" minutes")) {
    const minutes = Number(
      command
        .slice("Set a timer for ".length, command.length - " minutes".length)
        .trim(),
    );

    const milliseconds = minutes * 60 * 1000;
    setTimeout(function () {
      console.log("Timer done");
    }, milliseconds);
    return "Timer set for " + minutes + " minutes";
  }

  if (command === "Clear my todo") {
    user.todos.length = 0;
    return "Your todo list is now empty.";
  }

  if (command === "How many todos are left?") {
    let todoWord = "todos";
    if (user.todos.length === 1) {
      todoWord = "todo";
    }
    return "You have " + user.todos.length + " " + todoWord + " left.";
  }

  if (command.startsWith("Complete ")) {
    const todo = command.slice("Complete ".length).trim();

    const index = user.todos.indexOf(todo);
    if (index === -1) {
      return todo + " is not on your todo list";
    }
    user.completedTodos.push(todo);
    user.todos.splice(index, 1);
    return "Completed " + todo;
  }
}

// 1. Ask for the name before introducing yourself
console.log(getReply("What is my name?"));

// 2. Save and remember a name
console.log(getReply("Hello my name is Benjamin"));
console.log(getReply("What is my name?"));

// 3. Introduce yourself twice
console.log(getReply("Hello my name is Aysenur"));
console.log(getReply("Hello my name is Aysenur"));
console.log(getReply("What is my name?"));

// 4. Use different capitalisation
console.log(getReply("hello my name is Vadim"));
console.log(getReply("WHAT IS MY NAME?"));

// 5. Check an empty todo list
console.log(getReply("What is on my todo?"));
console.log(getReply("How many todos are left?"));

// 6. Add one todo
console.log(getReply("Add fishing to my todo"));
console.log(getReply("What is on my todo?"));
console.log(getReply("How many todos are left?"));

// 7. Add a todo containing several words
console.log(getReply("Add singing in the shower to my todo"));
console.log(getReply("What is on my todo?"));

// 8. Add todos using extra words and different capitalisation
console.log(getReply("Can you please add study JavaScript to my todo"));
console.log(getReply("Can you add reading to my todo please"));
console.log(getReply("ADD shopping TO MY TODO"));
console.log(user.todos);

// 9. Remove an existing todo
console.log(getReply("Remove fishing from my todo"));
console.log(getReply("What is on my todo?"));

// 10. Try to remove a todo that does not exist
console.log(getReply("Remove swimming from my todo"));

// 11. Complete an existing todo
console.log(getReply("Complete reading"));
console.log(user.todos);
console.log(user.completedTodos);

// 12. Try to complete a todo that does not exist
console.log(getReply("Complete swimming"));

// 13. Check the remaining todos
console.log(getReply("How many todos are left?"));
console.log(getReply("What is on my todo?"));

// 14. Get today's date
console.log(getReply("What day is it today?"));

// 15. Addition
console.log(getReply("what is 3 + 3")); // 6

// 16. Multiplication
console.log(getReply("what is 4 * 12")); // 48

// 17. Subtraction
console.log(getReply("what is 10 - 4")); // 6
console.log(getReply("what is 4 - 10")); // -6

// 18. Division
console.log(getReply("what is 20 / 5")); // 4
console.log(getReply("what is 7 / 2")); // 3.5

// 19. Set a timer for 3 seconds
console.log(getReply("Set a timer for 0.05 minutes"));

// 20. Clear the pending todos
console.log(getReply("Clear my todo"));
console.log(user.todos); // []
console.log(getReply("What is on my todo?"));
console.log(getReply("How many todos are left?"));

// 21. Completed todos are still stored
console.log(user.completedTodos); // ["reading"]

// 22. Clear an already empty list
console.log(getReply("Clear my todo"));
console.log(getReply("What is on my todo?"));

// 23. Check that the name is still stored
console.log(getReply("What is my name?")); // Your name is Vadim
