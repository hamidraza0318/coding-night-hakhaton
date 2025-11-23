var loginPage = document.getElementById('login-page');
var signupPage = document.getElementById('signup-page');
var dashboardPage = document.getElementById('dashboard-page');

var loginForm = document.getElementById('login-form');
var signupForm = document.getElementById('signup-form');
var foodForm = document.getElementById('food-forms');

var showSignupLink = document.getElementById('show-signup');
var showLoginLink = document.getElementById('show-login');
var logoutBtn = document.getElementById('logout-btn');

var loginemail = document.getElementById("login-email")
var loginUsername = document.getElementById('login-username');
var loginPassword = document.getElementById('login-password');
var signupUsername = document.getElementById('signup-username');
var signupPassword = document.getElementById('signup-password');

var loggedInUserSpan = document.getElementById('logged-in-user');

// serch 



var currentUser = null;
var isEditMode = false;


function initApp() {

    var loggedInUser = localStorage.getItem('currentUser');
    if (loggedInUser) {
        currentUser = loggedInUser;
        showDashboard();
    } else {
        showLogin();
    }


    showSignupLink.addEventListener('click', function (e) {
        e.preventDefault();
        showSignup();
    });

    showLoginLink.addEventListener('click', function (e) {
        e.preventDefault();
        showLogin();
    });

    logoutBtn.addEventListener('click', function () {
        logout();
    });

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleLogin();
    });

    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleSignup();
    });


}


function showLogin() {
    loginPage.classList.remove('hidden');
    signupPage.classList.add('hidden');
    dashboardPage.classList.add('hidden');
}


function showSignup() {
    loginPage.classList.add('hidden');
    signupPage.classList.remove('hidden');
    dashboardPage.classList.add('hidden');
}


function showDashboard() {
    loginPage.classList.add('hidden');
    signupPage.classList.add('hidden');
    dashboardPage.classList.remove('hidden');


    if (currentUser) {
        loggedInUserSpan.textContent = 'Welcome, ' + currentUser;
    }
    return



}

function handleLogin() {
    var username = loginUsername.value.trim();
    var password = loginPassword.value;

    if (!username || !password) {
        alert('Please enter both username and password');
        return;
    }


    var users = JSON.parse(localStorage.getItem('users') || '{}');


    if (users[username] && users[username] === password) {
        currentUser = username;
        localStorage.setItem('currentUser', username);
        showDashboard();
        loadFoods();
    } else {
        alert('Invalid username or password');
    }
}


function handleSignup() {
    var username = signupUsername.value.trim();
    var password = signupPassword.value;

    if (!username || !password) {
        alert('Please enter both username and password');
        return;
    }


    var users = JSON.parse(localStorage.getItem('users') || '{}');


    if (users[username]) {
        alert('Username already exists');
        return;
    }


    users[username] = password;
    localStorage.setItem('users', JSON.stringify(users));

    alert('Account created successfully! Please login.');
    showLogin();
}


function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showLogin();
}



document.addEventListener('DOMContentLoaded', function () {
    initApp();

});

function searchUser() {
    var searchText = document.getElementById("searchInput").value.toLowerCase();
    var users = JSON.parse(localStorage.getItem("users"));
    var foundUser = null;

    for (var i = 0; i < users.length; i++) {
        var name = users[i].name.toLowerCase();
        var username = users[i].username.toLowerCase();

        if (name.indexOf(searchText) !== -1 || username.indexOf(searchText) !== -1) {
            foundUser = users[i];
            break;
        }
    }

    if (foundUser) {
        document.getElementById("profile").innerHTML =
            '<img src="' + foundUser.image + '" alt="Profile">' +
            '<h3>' + foundUser.name + '</h3>' +
            '<p>Username: ' + foundUser.username + '</p>';
    } else {
        document.getElementById("profile").innerHTML = "<p>User not found</p>";
    }
}
var themeBtn = document.getElementById("thm-chngr");

themeBtn.onclick = function () {

    var body = document.body;


    if (body.className.indexOf("dark-mode") === -1) {
        body.className += " dark-mode";
        themeBtn.innerHTML = "Light";
    } else {
        body.className
            = body.className.replace("dark-mode", "").trim();
        themeBtn.innerHTML = "Dark";
    }
};
let sampleStories = [
    { img: "https://randomuser.me/api/portraits/men/1.jpg", name: "Ali" },
    { img: "https://randomuser.me/api/portraits/men/3.jpg", name: "Ahmad" }


];

sampleStories.forEach(s => {
    stories.innerHTML += `
        <div class="story">
            <img src="${s.img}">
            <p>${s.name}</p>
        </div>
    `;
});

document.getElementById("postBtn").addEventListener("click", () => {
    var file = document.getElementById("imageInput").files[0];
    var caption = document.getElementById("captionInput").value;

    if (!file) return alert("Select an image!");

    var reader = new FileReader();
    reader.onload = (e) => {
        var post = {
            img: e.target.result,
            caption,
            likes: 0,
            comments: []
        };

        savePost(post);
        loadPosts();
    };

    reader.readAsDataURL(file);
});
function savePost(post) {
    var posts = JSON.parse(localStorage.getItem("posts") || "[]");
    posts.unshift(post);
    localStorage.setItem("posts", JSON.stringify(posts));
}

// ---------- LOAD POSTS ----------
function loadPosts() {
    feed.innerHTML = "";
    var posts = JSON.parse(localStorage.getItem("posts") || "[]");

    posts.forEach((post, index) => {
        feed.innerHTML += `
        <div class="post">
            <img src="${post.img}">
            <p>${post.caption}</p>

            <span class="like-btn" onclick="likePost(${index})">
                ❤️ ${post.likes}
            </span>

            <div class="comments">
                ${post.comments.map(c => `<p>💬 ${c}</p>`).join("")}
            </div>

            <input type="text" class="comment-box" placeholder="Add a comment..." 
                   onkeypress="addComment(event, ${index})">
        </div>`;
    });
}

loadPosts();

// ---------- LIKE POST ----------
function likePost(i) {
    var posts = JSON.parse(localStorage.getItem("posts"));
    posts[i].likes++;
    localStorage.setItem("posts", JSON.stringify(posts));
    loadPosts();
}

// ---------- ADD COMMENT ----------
function addComment(e, i) {
    if (e.key === "Enter") {
        let posts = JSON.parse(localStorage.getItem("posts"));
        posts[i].comments.push(e.target.value);
        localStorage.setItem("posts", JSON.stringify(posts));
        e.target.value = "";
        loadPosts();
    }
}

