//---------------------
//1. Throttle Function
//---------------------
function throttle(fn, limit) {
  lastcall = 0;

  return function(...args) {
    const now = Date.now();

    if(now-lastcall >= limit){
      lastcall=now;
      fn.apply(this, args);
    }
  };
}

//--------------------------
// 2.POST GENERATOR (Mock API)
// -------------------------
function generatePosts(count = 5) {
  const posts = [];

  for (let i = 0; i < count; i++) {
    const id = Math.floor(Math.random()*10000);

    posts.push({
      username: "user_"+id,
      profile: `https://i.pravatar.cc/150?img=${Math.floor(Math.random()*70)}`,
      image: `https://picsum.photos/seed/${id}/600/600`,
      caption: "This is an auto-generated post #" + id
    });
  }
  return posts;
}

//-----------------------
// 3. LOAD POSTS INTO DOM
// -------------------------
const postContainer = document.getElementById("post-container");
const loader = document.getElementById("loader")

function renderPosts(posts) {
  posts.forEach(post =>{
    const div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
        <div class="post-header">
        <img src="${post.profile}" alt="" />
                <strong>${post.username}</strong>
            </div>

            <div class="post-image">
                <img src="${post.image}" alt="" />
            </div>

            <div class="post-content">
                <p><strong>${post.username}</strong> ${post.caption}</p>
            </div>
    `;

    postContainer.appendChild(div);
  });
}

//-------------------------
//4. load initial posts 
//-------------------------
async function loadInitialPosts() {
  const posts = generatePosts(7);
  renderPosts(posts);
}

loadInitialPosts();

// -------------------------
// 5. LOAD MORE POSTS ON SCROLL
// -------------------------
async function loadMorePosts() {
  loader.style.display = "block";

  // Simulate loading delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  const newPosts = generatePosts(5);
  renderPosts(newPosts);

  loader.style.display = "none";
}

// -------------------------
// 6. SCROLL LISTENER (THROTTLED)
// -------------------------
window.addEventListener(
  "scroll",
  throttle(() =>{
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight-100){
      loadMorePosts();
    }
  },800)
);