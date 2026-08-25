/* =========================================================
   DAYANAND GUPTA PORTFOLIO
   MAIN JAVASCRIPT
   ========================================================= */


/* ================= THEME TOGGLE ================= */

const themeToggle = document.getElementById("themeToggle");

const getStoredTheme = () => {
   try {
       return localStorage.getItem("portfolio-theme");
   } catch (error) {
       return null;
   }
};

const setStoredTheme = (theme) => {
   try {
       localStorage.setItem("portfolio-theme", theme);
   } catch (error) {
       // Ignore storage restrictions.
   }
};

const applyTheme = (theme) => {
   document.documentElement.setAttribute("data-theme", theme);
   document.documentElement.style.colorScheme = theme;

   const metaThemeColor = document.querySelector('meta[name="theme-color"]');
   if (metaThemeColor) {
       metaThemeColor.setAttribute(
           "content",
           theme === "dark" ? "#070a12" : "#edf4ff"
       );
   }

   const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
   if (colorSchemeMeta) {
       colorSchemeMeta.setAttribute("content", theme);
   }

   setStoredTheme(theme);

   if (themeToggle) {
       themeToggle.textContent = theme === "dark" ? "☀" : "☾";
       themeToggle.setAttribute(
           "aria-label",
           theme === "dark"
               ? "Switch to light theme"
               : "Switch to dark theme"
       );
   }
};

const savedTheme = getStoredTheme();
const preferredTheme = savedTheme ||
   (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

applyTheme(preferredTheme);

if (themeToggle) {
   themeToggle.addEventListener("click", () => {
       const nextTheme =
           document.documentElement.getAttribute("data-theme") === "dark"
               ? "light"
               : "dark";

       applyTheme(nextTheme);
   });
}


/* ================= MOBILE MENU ================= */

const menu = document.querySelector(".menu");
const links = document.querySelector(".nav-links");
const nav = document.querySelector(".nav");

if (menu && links) {
   const setMenuState = (isOpen) => {
       links.classList.toggle("open", isOpen);
       menu.classList.toggle("open", isOpen);
       menu.setAttribute("aria-expanded", isOpen ? "true" : "false");
       links.setAttribute("aria-hidden", isOpen ? "false" : "true");
   };

   menu.addEventListener("click", () => {
       const isOpen = menu.getAttribute("aria-expanded") !== "true";
       setMenuState(isOpen);
   });

   document.querySelectorAll(".nav-links a").forEach((link) => {
       link.addEventListener("click", () => {
           setMenuState(false);
       });
   });

   document.addEventListener("click", (event) => {
       if (!nav || !nav.contains(event.target)) {
           setMenuState(false);
       }
   });

   setMenuState(false);
}


/* ================= PROJECTS ================= */

const projects = [
   {
       title: "HeartGuard — AI Heart Disease Risk Predictor",
       role: "Co-Lead · AI/ML Trainer & Model Specialist",
       date: "May 2026",
       categories: ["ai", "full-stack"],
       points: [
           "Led a small team to build a Python/Flask web application that predicts heart disease risk from patient health data.",
           "Engineered the data pipeline with Pandas and integrated trained machine learning models for reliable inference.",
           "Built a responsive UI and connected prediction logic end-to-end from input form to results dashboard."
       ],
       tags: ["Python", "Flask", "Scikit-learn", "Pandas", "Tailwind CSS"]
   },
   {
       title: "Book Store Management Platform",
       role: "AI/ML Trainer · Sole Developer",
       date: "Jun–Jul 2025",
       categories: ["full-stack", "java"],
       points: [
           "Designed and built a full-stack application enabling independent bookstore owners to move their shop online.",
           "Implemented the backend with Spring Boot and a MySQL relational schema for managing inventory and orders.",
           "Used Thymeleaf for server-rendered views and created a clean experience for business operations."
       ],
       tags: ["Java", "Spring Boot", "Thymeleaf", "MySQL"]
   },
   {
       title: "Student Management System",
       role: "Team Leader",
       date: "Nov–Dec 2024",
       categories: ["full-stack", "java"],
       points: [
           "Directed a team building a system to reduce administrative workload for teachers and administrators.",
           "Designed the MySQL schema and coordinated frontend/backend integration across the project timeline.",
           "Built the interface and led project responsibilities so the team could ship a working solution."
       ],
       tags: ["Java", "Spring Boot", "Thymeleaf", "MySQL"]
   },
   {
       title: "Currency Converter",
       role: "Developer",
       date: "Mar–Apr 2024",
       categories: ["java"],
       points: [
           "Built a desktop currency-conversion utility in Core Java with a clean and practical interface.",
           "Designed and implemented the application independently, from business logic to interaction flow."
       ],
       tags: ["Core Java"]
   }
];

const projectsGrid = document.getElementById("projectsGrid");

if (projectsGrid) {
   const renderProjects = (filter = "all") => {
       const filteredProjects =
           filter === "all"
               ? projects
               : projects.filter((project) => project.categories.includes(filter));

       if (!filteredProjects.length) {
           projectsGrid.innerHTML = `
               <article class="glass project visible">
                   <div class="project-top">
                       <div>
                           <h3>No project in this category yet</h3>
                           <div class="role">More work coming soon</div>
                       </div>
                   </div>
                   <ul>
                       <li>Check back for more AI/ML and software projects.</li>
                   </ul>
               </article>
           `;
           return;
       }

       projectsGrid.innerHTML = filteredProjects.map((project) => `
           <article class="glass project visible">
               <div class="project-top">
                   <div>
                       <h3>${project.title}</h3>
                       <div class="role">${project.role}</div>
                   </div>
                   <div class="date">${project.date}</div>
               </div>

               <ul>
                   ${project.points.map((point) => `<li>${point}</li>`).join("")}
               </ul>

               <div class="chips">
                   ${project.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}
               </div>
           </article>
       `).join("");
   };

   document.querySelectorAll(".filter-btn").forEach((button) => {
       button.addEventListener("click", () => {
           document.querySelectorAll(".filter-btn").forEach((btn) => {
               btn.classList.toggle("active", btn === button);
           });

           renderProjects(button.dataset.filter);
       });
   });

   renderProjects();
}


/* ================= GITHUB ================= */

const githubUsername = "Dayanand6528";
const githubAvatar = document.getElementById("githubAvatar");
const githubName = document.getElementById("githubName");
const githubBio = document.getElementById("githubBio");
const githubLink = document.getElementById("githubLink");
const githubRepos = document.getElementById("githubRepos");
const repoCount = document.getElementById("repoCount");
const followersCount = document.getElementById("followersCount");
const followingCount = document.getElementById("followingCount");
const gistsCount = document.getElementById("gistsCount");

const formatNumber = (value) => {
   if (typeof value !== "number") return "0";
   return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
};

const loadGitHubData = async () => {
   if (!githubAvatar || !githubName || !githubBio || !githubLink || !githubRepos) {
       return;
   }

   const fallbackLink = `https://github.com/${githubUsername}`;

   try {
       const response = await fetch(
           `https://api.github.com/users/${githubUsername}`,
           {
               headers: {
                   Accept: "application/vnd.github+json",
                   "User-Agent": "Mozilla/5.0"
               }
           }
       );

       if (!response.ok) {
           throw new Error("GitHub profile request failed");
       }

       const profile = await response.json();

       githubAvatar.src = profile.avatar_url || "";
       githubAvatar.alt = `${profile.login} GitHub avatar`;
       githubName.textContent = profile.name || profile.login || githubUsername;
       githubBio.textContent = profile.bio || "Building practical software and learning by shipping projects.";
       githubLink.href = profile.html_url || fallbackLink;
       githubLink.textContent = `github.com/${githubUsername}`;

       if (repoCount) repoCount.textContent = formatNumber(profile.public_repos || 0);
       if (followersCount) followersCount.textContent = formatNumber(profile.followers || 0);
       if (followingCount) followingCount.textContent = formatNumber(profile.following || 0);
       if (gistsCount) gistsCount.textContent = formatNumber(profile.public_gists || 0);

       if (githubRepos) {
           githubRepos.innerHTML = `
               <a
                   class="github-cta"
                   href="${profile.html_url || fallbackLink}"
                   target="_blank"
                   rel="noopener noreferrer"
               >
                   View all public repositories on GitHub →
               </a>
           `;
       }
   } catch (error) {
       githubName.textContent = "GitHub profile unavailable";
       githubBio.textContent = "Public GitHub data could not be loaded right now.";
       githubLink.href = fallbackLink;
       githubLink.textContent = `github.com/${githubUsername}`;

       if (repoCount) repoCount.textContent = "—";
       if (followersCount) followersCount.textContent = "—";
       if (followingCount) followingCount.textContent = "—";
       if (gistsCount) gistsCount.textContent = "—";

       if (githubRepos) {
           githubRepos.innerHTML = `
               <a
                   class="github-cta"
                   href="${fallbackLink}"
                   target="_blank"
                   rel="noopener noreferrer"
               >
                   Visit GitHub profile →
               </a>
           `;
       }
   }
};

loadGitHubData();


/* ================= SCROLL REVEAL ================= */

const reveals =
   document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

   const observer =
       new IntersectionObserver(
           (entries) => {

               entries.forEach((entry) => {

                   if (entry.isIntersecting) {

                       entry.target.classList.add(
                           "show"
                       );

                       observer.unobserve(
                           entry.target
                       );

                   }

               });

           },
           {
               threshold: 0.12
           }
       );


   reveals.forEach((element) => {

       observer.observe(element);

   });

} else {

   /* Fallback for older browsers */

   reveals.forEach((element) => {

       element.classList.add("show");

   });

}


/* ================= CONTACT FORM ================= */

const contactForm =
   document.getElementById("contactForm");


if (contactForm) {

   contactForm.addEventListener(
       "submit",
       (event) => {

           event.preventDefault();


           const name =
               document
                   .getElementById("name")
                   .value
                   .trim();


           const email =
               document
                   .getElementById("email")
                   .value
                   .trim();


           const subject =
               document
                   .getElementById("subject")
                   .value
                   .trim();


           const message =
               document
                   .getElementById("message")
                   .value
                   .trim();


           const status =
               document.getElementById(
                   "status"
               );


           /* Validation */

           if (
               !name ||
               !email ||
               !subject ||
               !message
           ) {

               status.textContent =
                   "Please complete all fields.";

               return;
           }


           /* Basic email validation */

           const emailPattern =
               /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


           if (!emailPattern.test(email)) {

               status.textContent =
                   "Please enter a valid email address.";

               return;
           }


           const body =
               `Hello Dayanand,\n\n` +
               `Name: ${name}\n` +
               `Email: ${email}\n\n` +
               `${message}`;


           status.textContent =
               "Opening your email client…";


           const mailto =
               "mailto:Dayanand6528@mail.com" +
               "?subject=" +
               encodeURIComponent(subject) +
               "&body=" +
               encodeURIComponent(body);


           window.location.href =
               mailto;

       }
   );

}


/* ================= CLOSE MENU WITH ESC ================= */

document.addEventListener(
   "keydown",
   (event) => {

        if (
            event.key === "Escape" &&
            links &&
            links.classList.contains("open")
        ) {

            links.classList.remove("open");

            if (menu) {

                menu.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menu.focus();

            }

        }

    }
);


/* ================= CURRENT YEAR ================= */

/*
   If you later add an element with:

   <span id="year"></span>

   this will automatically update it.
*/

const yearElement =
    document.getElementById("year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}
