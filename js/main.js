let usersContent = document.getElementById("users-content");

usersContent.innerHTML = `<div>Loading...</div>`

getData("users", (users) => {
    usersContent.innerHTML = "";
    users.map((user) => {
        usersContent.innerHTML += `
        <div id="user-card" class="cards text-white text-[24px] font-bold p-[20px] flex flex-col">
          <h1 class = "text-[24px] leading-[35px] pb-[10px]">User Name:<br> <span class = "text-[34px] text-[yellow]">${user.name}</span></h2>
          <h2 class = "text-[24px] leading-[35px] pb-[10px]">User Id: <span class = "text-[34px] text-[yellow]">${user.id}</span></h2>
          <h3 class = "text-[24px] leading-[35px] pb-[10px]">Company Name:<br> <span  class = "text-[34px] text-[yellow]">${user.company.name}</span></h3>
          <div class="flex items-center flex-wrap justify-around">
        <a class="bg-transparent duration-300 border-[5px] border-[] px-[15px] py-[5px] border-[white] text-[white] rounded-[15px] text-[20px] font-bold hover:bg-[white] hover:text-[black]"
            href="../pages/to-do.html?userId=${user.id}">to do</a>
            <a class="bg-transparent duration-300 border-[5px] border-[] px-[15px] py-[5px] border-[white] text-[white] rounded-[15px] text-[20px] font-bold hover:bg-[white] hover:text-[black]"
                href="../pages/posts.html?userId=${user.id}">posts</a>
                <a class="bg-transparent duration-300 border-[5px] border-[] px-[15px] py-[5px] border-[white] text-[white] rounded-[15px] text-[20px] font-bold hover:bg-[white] hover:text-[black]"
                    href="../pages/comments.html?userId=${user.id}">comments</a>
    </div>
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

