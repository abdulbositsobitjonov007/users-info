let userName = document.getElementById("name");
let userComments = document.getElementById("user-comments");
userComments.innerHTML = `<div class="">Loading</div>`

let query = new URLSearchParams(location.search);

let id = query.get("userId");
console.log(id);

getData("posts", (posts) => {
    userComments.innerHTML = "";
    let res = posts.filter((el) => el.userId === +id);

    res.map((post) => {
        userComments.innerHTML += `
        <div  class="bg-[green] text-white text-[24px] font-bold p-[20px] flex flex-col">
        <div class="flex justify-between">
        <h1>UserId: ${post.userId}</h1>
        <h2>PostId: ${post.id}</h2>
        </div>
          <h2>Title: ${post.title}</h2>
          <h4>Description: ${post.body}</h4>
      </div>
    `;
    });
});
