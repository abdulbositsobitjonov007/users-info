let userName = document.getElementById("name");
let userPosts = document.getElementById("user-posts");
userPosts.innerHTML = `<div class="">Loading</div>`

let query = new URLSearchParams(location.search);

let id = query.get("userId");
console.log(id);

getData("posts", (posts) => {
    userPosts.innerHTML = "";
    let res = posts.filter((el) => el.userId === +id);

    res.map((post) => {
        userPosts.innerHTML += `
        <div  class="cards text-white text-[24px] font-bold p-[20px] flex flex-col">
        <div class="flex justify-between">
        <h1>UserId: ${post.userId}</h1>
        <h2>PostId: ${post.id}</h2>
        </div>
          <h2>Title: ${post.title}</h2>
          <h3>Email: ${post.email}</h3>
          <h4>Description: ${post.body}</h4>
      </div>

      <style>
      :root {
    --m: 4rem;

    --red: #FF6565;
    --pink: #FF64F9;
    --purple: #6B5FFF;
    --blue: #4D8AFF;
    --green: #5BFF89;
    --yellow: #FFEE55;
    --orange: #FF6D1B;

}


.cards{
    border: 8px solid transparent;
    position: relative;
    color: #F3F3F3;
    font-family: 'Space Grotesk';

    border-radius: 23px;
    
    display: flex;
    justify-content: center;
    cursor: pointer;

    background: linear-gradient(#121213, #121213),  linear-gradient(90deg, var(--red), var(--pink), var(--purple), var(--blue), var(--purple), var(--pink), var(--red));
    background-origin: border-box;
    background-clip: padding-box, border-box, border-box;
    background-size: 200%;
    animation: animate 2s infinite linear;
}

.cards::before {
    content: '';
    background: linear-gradient(90deg, var(--red), var(--pink), var(--purple), var(--blue), var(--purple), var(--pink), var(--red));
    height: 30%;
    width: 60%;
    position: absolute;
    bottom: -20%;
    z-index: -5;
    background-size: 200%;
    animation: animate 2s infinite linear;
    filter: blur(calc(0.8 * var(--m)));
}

.cards:hover,
.cards:hover::before {
    animation: animate 0.5s infinite linear;
}

@keyframes animate {
    0% {
        background-position: 0
    }

    100% {
        background-position: 200%
    }
}

@media screen and (max-width: 1000px) {
    :root {
        --m: 2rem;
    }
}

      </style>
    `;
    });
});
