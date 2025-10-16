// proses ARGV: bisa mengambil input dari terminal.
//command: show,add,delete,update

const command = process.argv[2];
const params = process.argv.slice(3);
const TodoController = require("./controller/TodoController");
// console.log(command);
// console.log(params);

switch (command) {
  case "show":
    //console.log("Command show");
    // const fs = require("fs");
    // let data = fs.readFileSync("./data.json", "utf8");
    // let todos = JSON.parse(data);
    //console.log(TodoController);
    TodoController.show(params);
    break;
  case "add":
    //console.log("Command add");
    TodoController.add(params);
    break;
  case "delete":
    //console.log("Command delete");
    TodoController.delete(params);
    break;
  case "update":
    //console.log("Command update");
    TodoController.update(params);
    break;
  default:
    //console.log("Masukkan Command yang Benar Bro,Thanks...!!");
    TodoController.message("Masukkan Command yang Benar Njing,Thanks...!!");
    break;
}
