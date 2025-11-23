let savedUser = JSON.parse(localStorage.getItem("user"));
if (!savedUser) {
    window.location.href = "signup.html";
}


let posts = JSON.parse(localStorage.getItem("posts")) || [];

if (posts.length === 0) {
    posts = [
        { id: Date.now() + 1, content: "Welcome to MySocial! ", likes: 0, likedByUser: false, timestamp: new Date().getTime() - 60000 },
        { id: Date.now() + 2, content: "Post your thoughts here! ", likes: 0, likedByUser: false, timestamp: new Date().getTime() - 120000 },
        { id: Date.now() + 3, content: "Tailwind CSS makes UI easy! ", likes: 0, likedByUser: false, timestamp: new Date().getTime() - 180000 }
    ];
    localStorage.setItem("posts", JSON.stringify(posts));
}

let postContent = document.getElementById("post-content");
let createPostBtn = document.getElementById("createPostBtn");
let postsContainer = document.getElementById("posts-container");
let searchInput = document.getElementById("search-input");
let sortSelect = document.getElementById("sort-select");
let logoutBtn = document.getElementById("logoutBtn");

createPostBtn.addEventListener("click", () => {
    const content = postContent.value.trim();
    if (!content) return alert("Please write something!");

    const post = {
        id: Date.now(),
        content,
        likes: 0,
        likedByUser: false,
        timestamp: new Date().getTime()
    };

    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));
    postContent.value = "";
    renderPosts();
});

function likePost(id) {
    posts = posts.map(post => {
        if (post.id === id) {
            if (post.likedByUser) {
                post.likes -= 1;
                post.likedByUser = false;
            } else {
                post.likes += 1;
                post.likedByUser = true;
            }
        }
        return post;
    });
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
}

function deletePost(id) {
    if (!confirm("Are you sure you want to delete this post?")) return;
    posts = posts.filter(post => post.id !== id);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
}

function renderPosts() {
    postsContainer.innerHTML = "";
    let filteredPosts = [...posts];
    const searchQuery = searchInput.value.toLowerCase();
    const sortOption = sortSelect.value;

    if (searchQuery) {
        filteredPosts = filteredPosts.filter(post => post.content.toLowerCase().includes(searchQuery));
    }

    if (sortOption === "newest") filteredPosts.sort((a, b) => b.timestamp - a.timestamp);
    if (sortOption === "oldest") filteredPosts.sort((a, b) => a.timestamp - b.timestamp);
    if (sortOption === "liked") filteredPosts.sort((a, b) => b.likes - a.likes);

    filteredPosts.forEach(post => {
        const postEl = document.createElement("div");
        postEl.className = "bg-gray-800 p-4 rounded-xl shadow-md flex flex-col gap-2";
        postEl.innerHTML = `
            <p>${post.content}</p>
            <div class="flex justify-between items-center text-gray-300 text-sm">
                <span>${new Date(post.timestamp).toLocaleString()}</span>
                <div class="flex gap-2 items-center">
                    <button onclick="likePost(${post.id})" class="px-3 py-1 rounded-xl font-bold transition ${post.likedByUser ? 'bg-green-500 hover:bg-green-400' : 'bg-cyan-500 hover:bg-cyan-400'}">
                        Like (${post.likes})
                    </button>
                    <button onclick="deletePost(${post.id})" class="bg-red-500 hover:bg-red-400 px-3 py-1 rounded-xl font-bold transition">
                        Delete
                    </button>
                </div>
            </div>
        `;
        postsContainer.appendChild(postEl);
    });

    if (filteredPosts.length === 0) {
        postsContainer.innerHTML = `<p class="text-gray-400 text-center mt-4">No posts found</p>`;
    }
}

searchInput.addEventListener("input", renderPosts);
sortSelect.addEventListener("change", renderPosts);

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "signup.html";
});


renderPosts();
