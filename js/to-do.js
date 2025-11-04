let userName = document.getElementById("name");
let userToDos = document.getElementById("user-to-dos");
userToDos.innerHTML = `<div class="">Loading</div>`

let query = new URLSearchParams(location.search);
console.log(query);


let id = query.get("userId");
console.log(id);


getData("todos", (todos) => {
    userToDos.innerHTML = "";
    let res = todos.filter((el) => el.userId === +id);

    res.map((todo) => {
        userToDos.innerHTML += `
        <div  class="cards text-white text-[24px] font-bold p-[20px] flex flex-col">
        <div class="flex justify-between">
        <h1>UserId: ${todo.userId}</h1>
        <h2>PostId: ${todo.id}</h2>
        </div>
          <h2>Title: ${todo.title}</h2>
          <h4>Description: ${todo.completed}</h4>
      </div>
    `;
    });
});
