function getUser() {
    fetch("https://randomuser.me/api/?results=3")
        .then((raw) => raw.json())
        .then((data) => {
            document.querySelector(".user-card").innerHTML = "";
            data.results.forEach((user) => {
                console.log(user);
                const mainDiv = document.createElement("div");
                mainDiv.className = "bg-gray-100 min-h-screen flex items-center justify-center";

                const card = document.createElement("div");
                card.className = "bg-white shadow-lg rounded-lg p-6 flex flex-col items-center w-full max-w-sm";

                const img = document.createElement("img");
                img.src = user.picture.large;
                img.alt = "User Avatar";
                img.className = "w-24 h-24 rounded-full mb-4";

                const name = document.createElement("h2");
                name.textContent = user.name.first + " " + user.name.last;
                name.className = "text-xl font-semibold mb-1";

                const email = document.createElement("p");
                email.textContent = user.email;
                email.className = "text-gray-600 mb-2";

                const city = document.createElement("span");
                city.textContent = user.location.city;
                city.className = "text-gray-500 text-sm";




                card.appendChild(img);
                card.appendChild(name);
                card.appendChild(email);
                card.appendChild(city);


                mainDiv.appendChild(card);
                document.querySelector(".user-card").appendChild(mainDiv);
            })
        })



}
getUser();

const refreshBtn = document.querySelector("#refresh-btn");
refreshBtn.addEventListener("click", () => { getUser(); })