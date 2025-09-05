// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    // close mobile search if open
    document.getElementById('mobile-search').classList.add('hidden');
});

// Mobile search toggle
const mobileSearchBtn = document.getElementById('mobile-search-btn');
const mobileSearch = document.getElementById('mobile-search');
mobileSearchBtn.addEventListener('click', () => {
    mobileSearch.classList.toggle('hidden');
    mobileMenu.classList.add('hidden');
    // focus input when opened
    setTimeout(() => document.getElementById('mobile-nav-search').focus(), 50);
});


const userData = [
    {
        "profile_url": "https://randomuser.me/api/portraits/men/11.jpg",
        "name": "Aarav Sharma",
        "occupation": "Web Developer",
        "intro": "Passionate about building clean and responsive websites using the latest technologies."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/women/21.jpg",
        "name": "Priya Mehta",
        "occupation": "UI/UX Designer",
        "intro": "Designing user-friendly and visually appealing interfaces that enhance digital experiences."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/women/21.jpg",
        "name": "Priyanshu Mehta",
        "occupation": "UI/UX Designer",
        "intro": "Designing user-friendly and visually appealing interfaces that enhance digital experiences."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/men/34.jpg",
        "name": "Rohan Kapoor",
        "occupation": "Full Stack Developer",
        "intro": "Loves solving real-world problems through efficient code and modern frameworks."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/women/45.jpg",
        "name": "Neha Verma",
        "occupation": "Content Writer",
        "intro": "Creating engaging content that connects with the audience and drives results."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/men/52.jpg",
        "name": "Kunal Joshi",
        "occupation": "Digital Marketer",
        "intro": "Helping brands grow their online presence through SEO, SEM, and social media strategies."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/women/56.jpg",
        "name": "Ananya Singh",
        "occupation": "Software Engineer",
        "intro": "Dedicated to developing scalable and reliable applications for a better digital future."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/men/62.jpg",
        "name": "Vikram Desai",
        "occupation": "Data Analyst",
        "intro": "Turning raw data into actionable insights that drive business decisions."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/women/64.jpg",
        "name": "Simran Kaur",
        "occupation": "Project Manager",
        "intro": "Efficiently managing projects from concept to delivery with precision and creativity."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/men/73.jpg",
        "name": "Rahul Nair",
        "occupation": "Mobile App Developer",
        "intro": "Specializing in creating high-performance mobile applications for Android and iOS."
    },
    {
        "profile_url": "https://randomuser.me/api/portraits/women/84.jpg",
        "name": "Isha Malhotra",
        "occupation": "Graphic Designer",
        "intro": "Designing stunning visuals that tell stories and inspire audiences."
    }
]


const showUser = (arr) => {
    arr.forEach((user) => {
        // Create card container
        const card = document.createElement("div");
        card.className = "bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow";

        // Profile image
        const img = document.createElement("img");
        img.className = "w-28 h-28 mx-auto rounded-full ring-4 ring-gray-100";
        img.src = user.profile_url;
        img.alt = "Profile";

        // Name
        const name = document.createElement("h3");
        name.className = "mt-4 text-xl font-semibold";
        name.textContent = user.name;

        // Occupation
        const occupation = document.createElement("p");
        occupation.className = "text-gray-500";
        occupation.textContent = user.occupation;

        // Info text
        const info = document.createElement("p");
        info.className = "mt-3 text-gray-600 text-sm";
        info.textContent = user.intro;

        // Button
        const btn = document.createElement("button");
        btn.className = "mt-4 px-5 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600";
        btn.textContent = "View Profile";

        // Append elements to card
        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(occupation);
        card.appendChild(info);
        card.appendChild(btn);


        const cardContainer = document.querySelector(".cardContainer");
        cardContainer.appendChild(card);
    });
}

showUser(userData);

const searchInp = document.querySelector(".searchInput");

searchInp.addEventListener("input", () => {
    let newUser = userData.filter((user) => {
        return user.name.toLowerCase().startsWith(searchInp.value.toLowerCase());
    })
    

    const cardContainer = document.querySelector(".cardContainer");
    cardContainer.innerHTML = "";

    if (newUser.length > 0){
        showUser(newUser)
    }
    else{
        cardContainer.innerHTML = "<p class='text-zinc-400 font-bold'>No user found.!</p>"
    }


})