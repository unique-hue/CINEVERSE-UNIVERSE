const STORAGE_KEY = "cineverseMyList";
const FALLBACK_MOVIES = [
    {
        "id": 1,
        "title": "Beyond The Universe",
        "genre": "Sci-Fi",
        "type": "Film",
        "year": 2026,
        "duration": "2h 04m",
        "section": "trending",
        "description": "An unforgettable journey through space, mystery and the unknown, where one crew follows a signal beyond the edge of the map.",
        "poster": "images/poster-01.svg",
        "trailer": "https://www.youtube.com/watch?v=R6MlUcmOul8",
        "credit": "Sample video: Tears of Steel by the Blender Foundation, licensed CC BY 3.0 (mango.blender.org)"
    },
    {
        "id": 2,
        "title": "Neon Horizon",
        "genre": "Sci-Fi",
        "type": "Series",
        "year": 2025,
        "duration": "3 seasons",
        "section": "trending",
        "description": "In a city that never sleeps, a courier discovers a hidden network that rewrites memories overnight.",
        "poster": "images/poster-02.svg",
        "trailer": "https://www.youtube.com/watch?v=R6MlUcmOul8",
        "credit": "Sample video: Tears of Steel by the Blender Foundation, licensed CC BY 3.0 (mango.blender.org)"
    },
    {
        "id": 3,
        "title": "Orbit Zero",
        "genre": "Sci-Fi",
        "type": "Film",
        "year": 2026,
        "duration": "1h 52m",
        "section": "new",
        "description": "A lone engineer must repair a failing space station before its orbit decays and her crew runs out of air.",
        "poster": "images/poster-03.svg",
        "trailer": "https://www.youtube.com/watch?v=TLkA0RELQ1g",
        "credit": "Sample video: Elephants Dream by the Blender Foundation, licensed CC BY 2.5 (orange.blender.org)"
    },
    {
        "id": 4,
        "title": "Iron Tide",
        "genre": "Action",
        "type": "Film",
        "year": 2025,
        "duration": "1h 58m",
        "section": "trending",
        "description": "A retired captain returns to the harbour to stop a smuggling crew from seizing the last working port.",
        "poster": "images/poster-04.svg",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sample video: Sintel by the Blender Foundation, licensed CC BY 3.0 (durian.blender.org)"
    },
    {
        "id": 5,
        "title": "Last Stand City",
        "genre": "Action",
        "type": "Film",
        "year": 2026,
        "duration": "2h 06m",
        "section": "new",
        "description": "When the power fails across the city, one fire crew races to rescue strangers before sunrise.",
        "poster": "images/poster-05.svg",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sample video: Sintel by the Blender Foundation, licensed CC BY 3.0 (durian.blender.org)"
    },
    {
        "id": 6,
        "title": "The Lost Compass",
        "genre": "Adventure",
        "type": "Series",
        "year": 2024,
        "duration": "2 seasons",
        "section": "popular",
        "description": "Two siblings follow an old compass across deserts and glaciers in search of their missing grandfather.",
        "poster": "images/poster-06.svg",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sample video: Sintel by the Blender Foundation, licensed CC BY 3.0 (durian.blender.org)"
    },
    {
        "id": 7,
        "title": "Jungle Run",
        "genre": "Adventure",
        "type": "Film",
        "year": 2025,
        "duration": "1h 41m",
        "section": "popular",
        "description": "A group of young rangers must cross a flooded jungle to deliver medicine to a remote village.",
        "poster": "images/poster-07.svg",
        "trailer": "https://www.youtube.com/watch?v=YE7VzlLtp-4",
        "credit": "Sample video: Big Buck Bunny by the Blender Foundation, licensed CC BY 3.0 (peach.blender.org)"
    },
    {
        "id": 8,
        "title": "Summit Bound",
        "genre": "Adventure",
        "type": "Film",
        "year": 2026,
        "duration": "1h 49m",
        "section": "new",
        "description": "Climbers from three countries race a coming storm to reach the summit of an untouched peak.",
        "poster": "images/poster-08.svg",
        "trailer": "https://www.youtube.com/watch?v=YE7VzlLtp-4",
        "credit": "Sample video: Big Buck Bunny by the Blender Foundation, licensed CC BY 3.0 (peach.blender.org)"
    },
    {
        "id": 9,
        "title": "Quiet Rivers",
        "genre": "Drama",
        "type": "Film",
        "year": 2024,
        "duration": "1h 55m",
        "section": "popular",
        "description": "A widowed teacher returns to her village and slowly mends a family that stopped speaking years ago.",
        "poster": "images/poster-09.svg",
        "trailer": "https://www.youtube.com/watch?v=YE7VzlLtp-4",
        "credit": "Sample video: Big Buck Bunny by the Blender Foundation, licensed CC BY 3.0 (peach.blender.org)"
    },
    {
        "id": 10,
        "title": "Letters From Maseru",
        "genre": "Drama",
        "type": "Film",
        "year": 2026,
        "duration": "1h 47m",
        "section": "new",
        "description": "Old letters found in a mountain home lead a young woman to the story of her grandmother's journey.",
        "poster": "images/poster-10.svg",
        "trailer": "https://www.youtube.com/watch?v=YE7VzlLtp-4",
        "credit": "Sample video: Big Buck Bunny by the Blender Foundation, licensed CC BY 3.0 (peach.blender.org)"
    },
    {
        "id": 11,
        "title": "Midnight Signal",
        "genre": "Thriller",
        "type": "Series",
        "year": 2025,
        "duration": "2 seasons",
        "section": "trending",
        "description": "A night-shift radio host starts receiving broadcasts that describe crimes before they happen.",
        "poster": "images/poster-11.svg",
        "trailer": "https://www.youtube.com/watch?v=TLkA0RELQ1g",
        "credit": "Sample video: Elephants Dream by the Blender Foundation, licensed CC BY 2.5 (orange.blender.org)"
    },
    {
        "id": 12,
        "title": "The Last Witness",
        "genre": "Thriller",
        "type": "Film",
        "year": 2026,
        "duration": "1h 53m",
        "section": "popular",
        "description": "A court interpreter realises the only witness she is translating for is telling a very different story.",
        "poster": "images/poster-12.svg",
        "trailer": "https://www.youtube.com/watch?v=TLkA0RELQ1g",
        "credit": "Sample video: Elephants Dream by the Blender Foundation, licensed CC BY 2.5 (orange.blender.org)"
    },
    {
        "id": 13,
        "title": "Wild Mountain Kingdom",
        "genre": "Documentary",
        "type": "Documentary",
        "year": 2025,
        "duration": "52 min",
        "section": "popular",
        "description": "A visual journey through high mountain valleys, the people who live there and the wildlife that depends on them.",
        "poster": "images/poster-13.svg",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sample video: Sintel by the Blender Foundation, licensed CC BY 3.0 (durian.blender.org)"
    },
    {
        "id": 14,
        "title": "Ocean Deep",
        "genre": "Documentary",
        "type": "Documentary",
        "year": 2024,
        "duration": "58 min",
        "section": "trending",
        "description": "Scientists descend into the deep sea to film creatures that have never been seen on camera.",
        "poster": "images/poster-14.svg",
        "trailer": "https://www.youtube.com/watch?v=YE7VzlLtp-4",
        "credit": "Sample video: Big Buck Bunny by the Blender Foundation, licensed CC BY 3.0 (peach.blender.org)"
    }
];
let movies = [];

function escapeHtml(text) {
    const holder = document.createElement("div");
    holder.textContent = text;
    return holder.innerHTML;
}

function getList() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function saveList(list) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (error) {
        showToast("Your list could not be saved in this browser.");
    }
}

function setStatus(markup) {
    const status = document.getElementById("statusMessage");
    if (status) {
        status.innerHTML = markup;
    }
}

function showToast(message) {
    let holder = document.getElementById("toastHolder");
    if (!holder) {
        holder = document.createElement("div");
        holder.id = "toastHolder";
        holder.className = "toast-container position-fixed bottom-0 end-0 p-3";
        document.body.appendChild(holder);
    }
    const toast = document.createElement("div");
    toast.className = "toast align-items-center text-bg-dark border border-secondary";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = '<div class="d-flex"><div class="toast-body"></div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>';
    toast.querySelector(".toast-body").textContent = message;
    holder.appendChild(toast);
    if (window.bootstrap) {
        toast.addEventListener("hidden.bs.toast", function () {
            toast.remove();
        });
        bootstrap.Toast.getOrCreateInstance(toast, { delay: 2500 }).show();
    } else {
        toast.classList.add("show");
        setTimeout(function () {
            toast.remove();
        }, 2500);
    }
}

function createCard(movie, inList) {
    const column = document.createElement("div");
    column.className = "col-6 col-md-4 col-lg-3 mb-4";
    const title = escapeHtml(movie.title);
    const buttonClass = inList ? "btn-outline-danger remove-list-button" : "btn-primary add-list-button";
    const buttonText = inList ? "Remove from List" : "Add to List";
    column.innerHTML =
        '<article class="movie-card card h-100">' +
        '<img src="' + movie.poster + '" alt="' + title + ' poster" width="300" height="400" loading="lazy">' +
        '<div class="card-body d-flex flex-column">' +
        '<h3 class="card-title h5">' + title + '</h3>' +
        '<p class="movie-meta">' + escapeHtml(movie.genre) + ' &bull; ' + escapeHtml(movie.type) + ' &bull; ' + movie.year + ' &bull; ' + escapeHtml(movie.duration) + '</p>' +
        '<p class="movie-description">' + escapeHtml(movie.description) + '</p>' +
        '<div class="mt-auto">' +
        '<button type="button" class="btn btn-outline-light btn-sm" data-action="details" data-id="' + movie.id + '">Details</button>' +
        '<button type="button" class="btn btn-sm ' + buttonClass + '" data-action="toggle" data-id="' + movie.id + '">' + buttonText + '</button>' +
        '</div></div></article>';
    return column;
}

function renderInto(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) {
        return;
    }
    container.innerHTML = "";
    const list = getList();
    for (const movie of items) {
        container.appendChild(createCard(movie, list.includes(movie.id)));
    }
}

function renderHome() {
    renderInto("trendingMovies", movies.filter(function (movie) { return movie.section === "trending"; }));
    renderInto("popularMovies", movies.filter(function (movie) { return movie.section === "popular"; }));
    renderInto("newReleases", movies.filter(function (movie) { return movie.section === "new"; }));
}

function renderCatalogue() {
    if (!document.getElementById("catalogueMovies")) {
        return;
    }
    const term = document.getElementById("searchInput").value.trim().toLowerCase();
    const genre = document.getElementById("genreFilter").value;
    const type = document.getElementById("typeFilter").value;
    const results = movies.filter(function (movie) {
        const matchesText = movie.title.toLowerCase().includes(term) || movie.description.toLowerCase().includes(term);
        const matchesGenre = genre === "all" || movie.genre === genre;
        const matchesType = type === "all" || movie.type === type;
        return matchesText && matchesGenre && matchesType;
    });
    renderInto("catalogueMovies", results);
    document.getElementById("noResults").textContent = results.length === 0 ? "No movies match your search. Try a different title or filter." : "";
}

function renderMyList() {
    if (!document.getElementById("myListMovies")) {
        return;
    }
    const list = getList();
    const saved = movies.filter(function (movie) { return list.includes(movie.id); });
    renderInto("myListMovies", saved);
    const message = document.getElementById("emptyListMessage");
    if (saved.length === 0) {
        message.textContent = "Your list is empty. Browse the catalogue and add movies you want to watch later.";
    } else {
        message.textContent = saved.length + (saved.length === 1 ? " movie" : " movies") + " saved in your list.";
    }
}

function refreshPage() {
    renderHome();
    renderCatalogue();
    renderMyList();
}

function toggleList(id) {
    const movie = movies.find(function (item) { return item.id === id; });
    if (!movie) {
        return;
    }
    const list = getList();
    const position = list.indexOf(id);
    if (position === -1) {
        list.push(id);
        showToast(movie.title + " was added to My List.");
    } else {
        list.splice(position, 1);
        showToast(movie.title + " was removed from My List.");
    }
    saveList(list);
    refreshPage();
}

function openDetails(id) {
    const movie = movies.find(function (item) { return item.id === id; });
    const modal = document.getElementById("movieModal");
    if (!movie || !modal) {
        return;
    }
    document.getElementById("movieModalTitle").textContent = movie.title;
    const image = document.getElementById("modalImage");
    image.src = movie.poster;
    image.alt = movie.title + " poster";
    document.getElementById("modalGenre").textContent = movie.genre + " | " + movie.type + " | " + movie.year + " | " + movie.duration;
    document.getElementById("modalDescription").textContent = movie.description;
    document.getElementById("modalCredit").textContent = movie.credit;
    document.getElementById("trailerLink").href = movie.trailer;
    if (window.bootstrap) {
        bootstrap.Modal.getOrCreateInstance(modal).show();
    }
}

async function loadMovies() {
    const needsMovies = ["trendingMovies", "catalogueMovies", "myListMovies"].some(function (id) {
        return document.getElementById(id);
    });
    if (!needsMovies) {
        return;
    }
    setStatus('<div class="d-flex align-items-center gap-2"><div class="spinner-border spinner-border-sm" role="status"></div><span>Loading movies...</span></div>');
    try {
        const response = await fetch("movies.json");
        if (!response.ok) {
            throw new Error("Request failed with status " + response.status);
        }
        const data = await response.json();
        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("No movies found");
        }
        movies = data;
        setStatus("");
    } catch (error) {
        movies = FALLBACK_MOVIES;
        setStatus('<div class="alert alert-warning" role="alert">We could not load movies.json, so the built-in catalogue is being shown instead.</div>');
    }
    refreshPage();
}

function showMessage(target, type, lines) {
    const items = lines.map(function (line) { return "<li>" + escapeHtml(line) + "</li>"; }).join("");
    target.innerHTML = '<div class="alert alert-' + type + ' mt-3 mb-0" role="alert"><ul class="mb-0 ps-3">' + items + "</ul></div>";
}

function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setupAuthForm() {
    const form = document.getElementById("signInForm");
    if (!form) {
        return;
    }
    const message = document.getElementById("signInMessage");
    const heading = document.getElementById("formHeading");
    const submit = document.getElementById("submitButton");
    const nameGroup = document.getElementById("nameGroup");
    const confirmGroup = document.getElementById("confirmGroup");
    const nameInput = document.getElementById("fullName");
    const confirmInput = document.getElementById("confirmPassword");
    const tabs = { signin: document.getElementById("signInTab"), signup: document.getElementById("signUpTab") };
    let mode = "signin";

    function setMode(next) {
        mode = next;
        const signUp = next === "signup";
        nameGroup.hidden = !signUp;
        confirmGroup.hidden = !signUp;
        nameInput.required = signUp;
        confirmInput.required = signUp;
        heading.textContent = signUp ? "Sign Up" : "Sign In";
        submit.textContent = signUp ? "Create Demo Account" : "Sign In";
        for (const key in tabs) {
            const active = key === next;
            tabs[key].classList.toggle("active", active);
            tabs[key].setAttribute("aria-pressed", active);
        }
        message.innerHTML = "";
    }

    tabs.signin.addEventListener("click", function () { setMode("signin"); });
    tabs.signup.addEventListener("click", function () { setMode("signup"); });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const errors = [];
        const email = document.getElementById("emailAddress").value.trim();
        const password = document.getElementById("password").value;
        if (mode === "signup" && nameInput.value.trim().length < 2) {
            errors.push("Please enter your name (at least 2 characters).");
        }
        if (!isValidEmail(email)) {
            errors.push("Please enter a valid email address.");
        }
        if (password.length < 6) {
            errors.push("The demo password must be at least 6 characters long.");
        }
        if (mode === "signup" && password !== confirmInput.value) {
            errors.push("The two passwords do not match.");
        }
        if (errors.length > 0) {
            showMessage(message, "danger", errors);
            return;
        }
        showMessage(message, "success", ["Demo " + (mode === "signup" ? "sign-up" : "sign-in") + " complete. No account was created and nothing was stored."]);
        form.reset();
    });
}

function setupContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) {
        return;
    }
    const message = document.getElementById("contactMessage");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const errors = [];
        if (document.getElementById("contactName").value.trim().length < 2) {
            errors.push("Please enter your name.");
        }
        if (!isValidEmail(document.getElementById("contactEmail").value.trim())) {
            errors.push("Please enter a valid email address.");
        }
        if (document.getElementById("contactText").value.trim().length < 10) {
            errors.push("Your message must be at least 10 characters long.");
        }
        if (errors.length > 0) {
            showMessage(message, "danger", errors);
            return;
        }
        showMessage(message, "success", ["Thank you. This is a demonstration form, so your message was not sent."]);
        form.reset();
    });
}

document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button) {
        return;
    }
    const id = Number(button.dataset.id);
    if (button.dataset.action === "details") {
        openDetails(id);
    } else if (button.dataset.action === "toggle") {
        toggleList(id);
    }
});

document.addEventListener("DOMContentLoaded", function () {
    for (const id of ["searchInput", "genreFilter", "typeFilter"]) {
        const control = document.getElementById(id);
        if (control) {
            control.addEventListener(id === "searchInput" ? "input" : "change", renderCatalogue);
        }
    }
    setupAuthForm();
    setupContactForm();
    loadMovies();
});
