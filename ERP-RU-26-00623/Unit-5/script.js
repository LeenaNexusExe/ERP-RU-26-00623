
// ==========================================
// PERSONAL PORTFOLIO - COMPLETE JAVASCRIPT
// ==========================================


// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


// 2. CURRENT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 3. LOAD STUDENT JSON DATA

async function loadStudentData() {

    try {

        console.log("Loading student.json...");

        // Fetch JSON from the same folder as index.html

        const response = await fetch("./student.json");

        if (!response.ok) {
            throw new Error(
                "student.json not found. HTTP Status: " + response.status
            );
        }

        // Convert JSON response into JavaScript object

        const student = await response.json();

        console.log("Student data loaded successfully:", student);


        // Check required JSON data

        if (!student.name || !student.about) {
            throw new Error("Student name or about information is missing.");
        }


        // ==========================================
        // 4. HOME SECTION
        // ==========================================

        document.getElementById("studentName").textContent =
            student.name || "Your Name";

        document.getElementById("studentRole").textContent =
            student.role || "Student & Web Developer";

        document.getElementById("studentIntro").textContent =
            student.intro || "Welcome to my portfolio.";


        // ==========================================
        // 5. ABOUT ME SECTION
        // ==========================================

        document.getElementById("aboutName").textContent =
            student.name || "";

        document.getElementById("aboutText").textContent =
            student.about || "";

        document.getElementById("course").textContent =
            student.course || "";

        document.getElementById("college").textContent =
            student.college || "";

        document.getElementById("location").textContent =
            student.location || "";


        // ==========================================
        // 6. EDUCATION SECTION
        // ==========================================

        const educationList =
            document.getElementById("educationList");

        educationList.innerHTML = "";

        if (Array.isArray(student.education) &&
            student.education.length > 0) {

            student.education.forEach(item => {

                const card = document.createElement("div");

                card.className = "education-card";

                const heading = document.createElement("h3");
                heading.textContent = "🎓 " + (item.degree || "Education");

                const institution = document.createElement("p");
                institution.textContent =
                    item.institution || "Institution";

                const year = document.createElement("span");

                year.className = "education-year";

                year.textContent = item.year || "";

                card.appendChild(heading);
                card.appendChild(institution);
                card.appendChild(year);

                educationList.appendChild(card);

            });

        } else {

            educationList.textContent =
                "No education details available.";

        }


        // ==========================================
        // 7. SKILLS SECTION
        // ==========================================

        const skillsList =
            document.getElementById("skillsList");

        skillsList.innerHTML = "";

        if (Array.isArray(student.skills) &&
            student.skills.length > 0) {

            student.skills.forEach(skill => {

                const card = document.createElement("div");

                card.className = "skill-card";

                const level = Math.max(
                    0,
                    Math.min(100, Number(skill.level) || 0)
                );

                // Skill name

                const info = document.createElement("div");

                info.className = "skill-info";

                const skillName = document.createElement("span");

                skillName.textContent = skill.name || "Skill";

                // Progress bar

                const bar = document.createElement("div");

                bar.className = "progress-bar";

                const progress = document.createElement("div");

                progress.className = "progress";

                progress.style.width = level + "%";

                bar.appendChild(progress);

                info.appendChild(skillName);

                card.appendChild(info);

                

                skillsList.appendChild(card);

            });

        } else {

            skillsList.textContent = "No skills available.";

        }


        // ==========================================
        // 8. CONTACT SECTION
        // ==========================================

        document.getElementById("email").textContent =
            student.email || "Not provided";

        document.getElementById("email").href =
            student.email ? "mailto:" + student.email : "#";

        document.getElementById("phone").textContent =
            student.phone || "Not provided";

        document.getElementById("contactLocation").textContent =
            student.location || "Not provided";

        document.getElementById("emailButton").href =
            student.email ? "mailto:" + student.email : "#";


        // ==========================================
        // 9. SOCIAL MEDIA LINKS
        // ==========================================

        document.getElementById("githubLink").href =
            student.github || "#";

        document.getElementById("linkedinLink").href =
            student.linkedin || "#";


        // ==========================================
        // 10. PROFILE IMAGE
        // ==========================================

        const profileImage =
            document.getElementById("profileImage");

        // Image is in the same folder as index.html

        profileImage.src = "./me.jpeg";

        profileImage.alt = student.name + " Profile Picture";

        profileImage.onerror = function () {

            console.error("Profile image could not be loaded.");

            this.src =
                "https://placehold.co/400x400/24243e/ffffff?text=Profile+Image";

        };


        // ==========================================
        // 11. FOOTER
        // ==========================================

        document.getElementById("footerName").textContent =
            student.name || "My Portfolio";


        // ==========================================
        // 12. SUCCESS MESSAGE
        // ==========================================

        console.log("All portfolio sections loaded successfully!");

    }

    catch (error) {

        console.error("PORTFOLIO ERROR:", error);

        document.getElementById("studentName").textContent =
            "Unable to load data";

        document.getElementById("studentIntro").textContent =
            error.message;

        document.getElementById("educationList").textContent =
            "Education information could not be loaded.";

        document.getElementById("skillsList").textContent =
            "Skills information could not be loaded.";

    }

}


// ==========================================
// 13. START PORTFOLIO
// ==========================================

loadStudentData();


