document.addEventListener("DOMContentLoaded", () => {
    /* ------------------ INPUTS ------------------ */
    const inputs = {
        name: document.getElementById("name-input"),
        role: document.getElementById("role-input"),
        bio: document.getElementById("bio-input"),
        lead: document.getElementById("lead-input"),
        about: document.getElementById("about-input"),
        skills: document.getElementById("skills-input"),
        expCompany: document.getElementById("exp-company-input"),
        expTitle: document.getElementById("exp-title-input"),
        expDate: document.getElementById("exp-date-input"),
        email: document.getElementById("email-input"),
        github: document.getElementById("github-input"),
        linkedin: document.getElementById("linkedin-input"),
        avatar: document.getElementById("avatar-input")
    };

    const preview = {
        brand: document.getElementById("p-brand"),
        role: document.getElementById("p-role"),
        name: document.getElementById("p-name"),
        bio: document.getElementById("p-bio"),
        about: document.getElementById("p-about-text"),
        skills: document.getElementById("p-skills"),
        expCompany: document.getElementById("p-exp-company"),
        expTitle: document.getElementById("p-exp-title"),
        expDate: document.getElementById("p-exp-date"),
        workList: document.getElementById("p-work-list"),
        footerName: document.getElementById("p-footer-name"),
        container: document.getElementById("preview-container"),
        initial: document.querySelector(".hero-initial"),
        email: document.getElementById("p-email"),
        github: document.getElementById("p-github"),
        linkedin: document.getElementById("p-linkedin"),
        avatar: document.getElementById("p-avatar"),
        aboutAvatar: document.getElementById("p-about-avatar")
    };

    const scrollOutput = document.querySelector(".portfolio-web-output");

    const customize = {
        accent: document.getElementById("color-accent"),
        bg: document.getElementById("color-bg"),
        font: document.getElementById("font-family")
    };

    function getContrastYIQ(hexcolor) {
        hexcolor = hexcolor.replace("#", "");
        if (hexcolor.length === 3) hexcolor = hexcolor.split("").map(c => c + c).join("");
        const r = parseInt(hexcolor.substr(0, 2), 16);
        const g = parseInt(hexcolor.substr(2, 2), 16);
        const b = parseInt(hexcolor.substr(4, 2), 16);
        const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
        return (yiq >= 128) ? '#111111' : '#fdfdfd';
    }

    function applyCustomStyles() {
        if (!preview.container) return;
        preview.container.style.setProperty('--custom-bg', customize.bg.value);
        preview.container.style.setProperty('--custom-accent', customize.accent.value);
        preview.container.style.setProperty('--custom-text', getContrastYIQ(customize.bg.value));
        preview.container.style.setProperty('--custom-font', customize.font.value);
    }

    Object.values(customize).forEach(input => {
        if (input) input.addEventListener("input", applyCustomStyles);
    });

    applyCustomStyles();

    /* ------------------ LIVE UPDATE ------------------ */
    function updatePreview() {
        const nameVal = inputs.name.value;
        if (preview.brand) preview.brand.textContent = nameVal + "'s Portfolio";
        if (preview.name) preview.name.textContent = nameVal;
        if (preview.footerName) preview.footerName.textContent = nameVal;

        if (preview.role) preview.role.textContent = inputs.role.value;
        if (preview.about) preview.about.textContent = inputs.about.value;

        // Links Update
        if (preview.email) {
            preview.email.textContent = inputs.email.value;
        }
        if (preview.github) {
            preview.github.href = inputs.github.value;
        }
        if (preview.linkedin) {
            preview.linkedin.href = inputs.linkedin.value;
        }

        // Skills Tags
        const skillsContainer = document.getElementById("p-skills-container");
        if (skillsContainer) {
            const iconMap = {
                'html': 'fa-brands fa-html5',
                'css': 'fa-brands fa-css3-alt',
                'javascript': 'fa-brands fa-js',
                'js': 'fa-brands fa-js',
                'react': 'fa-brands fa-react',
                'node': 'fa-brands fa-node-js',
                'python': 'fa-brands fa-python',
                'java': 'fa-brands fa-java',
                'c++': 'fa-solid fa-code',
                'git': 'fa-brands fa-git-alt',
                'github': 'fa-brands fa-github',
                'vs code': 'fa-solid fa-file-code',
                'terminal': 'fa-solid fa-terminal',
                'problem solving': 'fa-solid fa-brain',
                'logic': 'fa-solid fa-code-branch',
                'analytical': 'fa-solid fa-chart-line',
                'math': 'fa-solid fa-calculator',
                'communication': 'fa-solid fa-comments',
                'teamwork': 'fa-solid fa-users',
                'adaptability': 'fa-solid fa-gear'
            };

            const allSkills = inputs.skills.value.split(",").map(s => s.trim()).filter(Boolean);

            // Split into 3 categories: Languages, Tools, Soft Skills
            const categories = [
                { name: "Programming Languages", items: allSkills.slice(0, 4) },
                { name: "Tools", items: allSkills.slice(4, 8) },
                { name: "Soft Skills", items: allSkills.slice(8) }
            ];

            skillsContainer.innerHTML = categories.map(cat => {
                if (cat.items.length === 0) return '';
                return `
                <div class="skill">
                    <p>${cat.name}</p>
                    <ul>
                        ${cat.items.map(s => {
                    const iconClass = iconMap[s.toLowerCase()] || 'fa-solid fa-circle-dot';
                    return `<li><i class="${iconClass} skill-icon"></i> ${s}</li>`;
                }).join("")}
                    </ul>
                </div>`;
            }).join("");
        }

        // Sync Work Items
        if (preview.workList) {
            preview.workList.innerHTML = Array.from(
                document.querySelectorAll(".project-entry")
            ).map(p => {
                const title = p.querySelector(".input-project-title").value;
                const desc = p.querySelector(".input-project-desc").value;
                const imgData = p.querySelector(".project-image-data") ? p.querySelector(".project-image-data").value : "";
                const imgHtml = imgData ? `<img src="${imgData}" alt="${title}">` : "";

                return `
            <div class="project all css javascript">
                <div class="project-img">
                    ${imgHtml}
                </div>
                <div class="project-desc">
                    <h3>${title}</h3>
                    <div>
                        <p>${desc}</p>
                        <a href="#" target="_blank">
                            <i class="fa-brands fa-github project-desc-icon"></i>
                            Code
                        </a>
                        <a href="#" target="_blank">
                            <i class="fa-solid fa-link project-desc-icon"></i>
                            Demo
                        </a>
                    </div>
                </div>
            </div>`;
            }).join("");
        }
    }

    Object.values(inputs).forEach(input => {
        if (input) input.addEventListener("input", updatePreview);
    });

    document.getElementById("projects-list")
        .addEventListener("input", updatePreview);

    if (inputs.avatar) {
        inputs.avatar.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    if (preview.avatar) {
                        preview.avatar.src = event.target.result;
                        preview.avatar.style.display = "block";
                    }
                    if (preview.aboutAvatar) {
                        preview.aboutAvatar.src = event.target.result;
                        preview.aboutAvatar.style.display = "block";
                    }
                };
                reader.readAsDataURL(file);
            } else {
                if (preview.avatar) preview.avatar.style.display = "none";
                if (preview.aboutAvatar) preview.aboutAvatar.style.display = "none";
            }
        });
    }

    document.getElementById("projects-list").addEventListener("change", e => {
        if (e.target.classList.contains("input-project-image")) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const hiddenInput = e.target.parentElement.querySelector('.project-image-data');
                    if (hiddenInput) hiddenInput.value = event.target.result;
                    updatePreview();
                };
                reader.readAsDataURL(file);
            }
        }
    });

    /* ------------------ THEMES ------------------ */
    document.querySelectorAll(".tpl-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".tpl-btn")
                .forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Remove old theme classes
            Array.from(preview.container.classList).forEach(cls => {
                if (cls.startsWith('theme-')) {
                    preview.container.classList.remove(cls);
                }
            });
            preview.container.classList.add(`theme-${btn.dataset.template}`);
        });
    });

    /* ------------------ VIEW CONTROLS ------------------ */
    document.querySelectorAll(".view-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".view-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            preview.container.classList.remove("view-tablet", "view-mobile");
            if (btn.dataset.view !== "desktop") {
                preview.container.classList.add(`view-${btn.dataset.view}`);
            }
        });
    });

    /* ------------------ WORK ITEMS (CRUD) ------------------ */
    document.getElementById("add-project-btn").addEventListener("click", () => {
        const wrap = document.createElement("div");
        wrap.className = "project-entry";
        wrap.innerHTML = `
            <input class="input-project-title" placeholder="Work Title" value="New Project">
            <div class="input-with-enhance">
                <textarea class="input-project-desc" placeholder="Work Description">Description for the new project.</textarea>
                <button class="enhance-btn" title="AI Enhance Text">✨</button>
            </div>
            <label class="upload-label">Project Image</label>
            <input type="file" class="input-project-image file-input" accept="image/*">
            <input type="hidden" class="project-image-data" value="">
            <button class="remove-project-btn secondary-btn">Remove</button>
        `;
        document.getElementById("projects-list").appendChild(wrap);
        updatePreview();
    });

    document.getElementById("projects-list").addEventListener("click", e => {
        if (e.target.classList.contains("remove-project-btn")) {
            e.target.parentElement.remove();
            updatePreview();
        }
    });

    /* ------------------ MOCK AI ENHANCEMENT ------------------ */
    const mockEnhancements = [
        "Architecting robust and scalable systems driven by empirical research.",
        "Developing cutting-edge solutions at the intersection of AI and software engineering.",
        "Designing intuitive and performant digital experiences built on solid engineering principles.",
        "Passionate about leveraging technology to solve complex problems and create high-impact software."
    ];

    document.querySelector('.form-sections').addEventListener('click', e => {
        if (e.target.classList.contains('enhance-btn') || e.target.closest('.enhance-btn')) {
            e.preventDefault();
            const btn = e.target.classList.contains('enhance-btn') ? e.target : e.target.closest('.enhance-btn');

            const parent = btn.parentElement;
            const textarea = parent.querySelector('textarea');
            if (textarea) {
                const originalText = btn.innerHTML;
                btn.classList.add('loading');
                btn.innerHTML = "⏳";

                setTimeout(() => {
                    const randomText = mockEnhancements[Math.floor(Math.random() * mockEnhancements.length)];
                    textarea.value = randomText;
                    btn.classList.remove('loading');
                    btn.innerHTML = originalText;
                    updatePreview();
                }, 800);
            }
        }
    });

    /* ------------------ SCROLL REVEAL & FILTERING ------------------ */
    let boxUp = document.querySelectorAll('.animate');
    let boxFade = document.querySelectorAll('.animate-fade');

    function animate() {
        let triggerPoint = window.innerHeight / 5 * 3.75;

        boxUp = document.querySelectorAll('.animate');
        boxFade = document.querySelectorAll('.animate-fade');

        boxUp.forEach((box) => {
            let boxTop = box.getBoundingClientRect().top;
            toggleShow(box, boxTop, triggerPoint);
        });
        boxFade.forEach((box) => {
            let boxTop = box.getBoundingClientRect().top;
            toggleShow(box, boxTop, triggerPoint);
        });
    }

    function toggleShow(box, boxTop, triggerPoint) {
        if (boxTop < triggerPoint) {
            box.classList.add('show');
        } else {
            box.classList.remove('show');
        }
    }

    if (scrollOutput) {
        scrollOutput.addEventListener("scroll", animate);
        setTimeout(animate, 100);
    }

    // Project filtering for live preview
    document.querySelector('.project-classification').addEventListener('click', (e) => {
        if (e.target.classList.contains('categories')) {
            document.querySelectorAll('.categories').forEach(btn => btn.classList.remove('selected'));
            e.target.classList.add('selected');

            let curBtn = e.target.id.replace('-btn', '');
            let allProjects = document.querySelectorAll('.project.all');

            hide(allProjects);
            setTimeout(() => {
                if (curBtn === 'all') {
                    show(allProjects);
                } else {
                    show(document.querySelectorAll(`.project.${curBtn}`));
                }
            }, 300);
        }
    });

    function show(items) {
        items.forEach((item) => {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.transform = "scale(1)";
            }, 50);
        });
    }
    function hide(items) {
        items.forEach((item) => {
            item.style.transform = "scale(0)";
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        });
    }

    /* ------------------ EXPORT ------------------ */
    function generateCSS() {
        return `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
* { margin: 0; padding: 0; }
*::selection { background-color: rgb(255, 255, 255); color: rgb(134, 27, 211); }
body { background-color: rgb(0, 0, 33); color: white; font-family: 'Poppins', sans-serif; }
html { scroll-behavior: smooth; }
.nav { position: sticky; top: 0; display: flex; align-items: center; justify-content: space-around; padding: 1.5rem 0; background-color: rgb(0, 0, 15); height: 2.25rem; z-index: 100; }
.left { font-size: 1.5rem; cursor: pointer; transition: .4s; font-weight: 700; }
.left:hover { transform: scale(1.05); color: rgb(134, 27, 211); }
.nav-list ul { display: flex; }
.nav-list ul li { list-style: none; margin: 0 1.5rem; cursor: pointer; }
.nav-list ul li a { position: relative; padding: .25rem .8rem; font-size: 1.25rem; font-weight: 500; transform-origin: center; transition: .3s; z-index: 1; }
.nav-list ul li a:after { content: ""; position: absolute; top: 50%; left: 0; height: 0; width: 100%; border-radius: .75rem; background-color: #fff; transition: .3s; z-index: -1; }
.nav-list ul li a:hover:after { top: 0; height: 100%; }
.nav-list ul li a:hover { color: rgb(0, 0, 15); }
.checkbox-label { font-size: 1.75rem; display: none; cursor: pointer; }
#checkbox { display: none; }
.purple { color: rgb(134, 27, 211); }
#home { display: flex; flex-wrap: wrap-reverse; justify-content: space-around; align-items: center; padding: 5rem 2rem; min-height: 80vh; }
.intro { font-size: 3rem; margin-top: 2rem; }
.home-img { position: relative; cursor: pointer; }
.home-img::before { content: ""; position: absolute; top: 0; left: 0; height: 100%; width: 100%; background-color: rgb(134, 27, 211); z-index: -1; border-radius: 40% 60% 70% 30% / 24% 36% 64% 76%; transition: .75s; }
.home-img:hover:before { transform: translateY(-.75rem); }
.home-img:hover img { transform: translateX(.75rem); }
.home-img img { width: 25rem; transition: .75s; max-width: 100%; border-radius: 50%; object-fit: cover; aspect-ratio: 1/1; }
.about-img img { width: 25rem; transition: .75s; max-width: 100%; border-radius: 2rem; }
#about { padding: 2rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-evenly; }
.about-content { width: 60vw; }
.about-desc { font-size: 1.25rem; }
#skills { padding: 2rem; }
.skill-container { display: flex; flex-wrap: wrap; justify-content: space-evenly; margin-top: 2rem; }
.skill { width: 20rem; padding: 1.5rem 2.25rem; border-radius: 1.5rem; background-color: rgb(0, 0, 15); cursor: pointer; margin: 2rem 1rem; transition: transform .4s; border: 1px solid rgba(134, 27, 211, 0.2); }
.skill:hover { box-shadow: 1px 1px 2px rgb(134, 27, 211), -1px -1px 2px rgb(134, 27, 211); transform: translateY(-1.5rem); }
.skill p { text-align: center; font-size: 1.5rem; font-weight: 600; color: rgb(134, 27, 211); }
.skill ul { margin-top: 2rem; }
.skill ul li { margin: .75rem 0; font-size: 1.25rem; list-style: none; display: flex; align-items: center; }
.skill-icon { font-size: 1.5rem; margin-right: 1rem; color: rgb(134, 27, 211); width: 30px; text-align: center; }
#project { padding: 4rem 2rem; }
.project-classification { text-align: center; margin-top: 5rem; }
.categories { font-size: 1.5rem; padding: 0 .5rem; margin: 0 1.5rem; outline: none; border: none; background-color: transparent; color: #fff; cursor: pointer; transition: .3s; }
.categories:hover, .selected { color: rgb(134, 27, 211); border-bottom: 1px solid rgb(134, 27, 211); }
.project-container { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; margin-top: 2rem; }
.project { position: relative; width: 23rem; height: 15rem; margin: 1rem 2rem; cursor: pointer; overflow: hidden; background-color: rgb(0, 0, 15); }
.project:hover { border-radius: 1rem; }
.project:hover .project-desc { padding: 2rem 1rem; transform: translateY(-12.75rem); }
.project:hover .project-desc>div { display: block; }
.project-img { height: 85%; }
.project-img img { width: 100%; height: 100%; object-fit: contain; }
.project-desc { position: absolute; padding: .5rem 1rem; width: 23rem; height: 12.75rem; box-sizing: border-box; text-align: center; transition: .5s; background-image: linear-gradient(rgba(0,0,0,.2), rgba(134, 27, 211,.8)); }
.project-desc div { margin-top: .5rem; display: none; }
.project-desc div p { margin-bottom: 1.75rem; }
.project-desc div a { padding: 0 .25rem; margin: 0 .5rem; font-size: 1.25rem; transition: .25s; opacity: .9; }
.project-desc div a i { font-size: 1.5rem; }
.project-desc div a:hover { border-bottom: 1px solid #fff; opacity: 1; }
.all { transition: all .3s; }
#contact { padding: 5rem 4rem; display: flex; flex-wrap: wrap; justify-content: space-evenly; }
.contact-right, .contact-left { margin-top: 2rem; }
.contact-left p { font-size: 1.25rem; margin: 1.5rem 0; }
.contact-icon { margin-right: .5rem; }
.contact-left ul { display: flex; }
.contact-left ul li { list-style: none; margin: 0 .75rem; font-size: 1.5rem; opacity: .9; }
.contact-left ul li:hover { opacity: 1; }
.contact-right { width: 50rem; max-width: 100%; }
.contact-input { box-sizing: border-box; display: block; width: 100%; font-size: 1.25rem; padding: .75rem; margin: 1rem 0; border: none; outline: none; background-color: rgb(0, 0, 15); color: #fff; resize: none; }
#footer { background-color: rgb(0, 0, 15); color: #fff; text-align: center; padding: .25rem; }
.btn { margin-top: 4rem; margin-left: 1rem; padding: .75rem 1.25rem; font-size: 1.25rem; border-radius: .75rem; background-color: rgb(134, 27, 211); color: #fff; cursor: pointer; opacity: .9; border: none; }
.btn-transparent { border: 2px solid rgb(134, 27, 211); background-color: transparent; color: #fff; }
.btn-submit { margin-top: 2rem; }
.btn:hover { opacity: 1; box-shadow: 1px 1px 5px rgb(149, 40, 228), -1px -1px 5px rgb(149, 40, 228); }
.btn:active { transform: scale(.95); }
a { text-decoration: none; color: #fff; font-family: 'Poppins', sans-serif; }
.heading { font-size: 3rem; }
.center { text-align: center; }
.animate, .animate-fade { opacity: 0; transition: 1s ease; }
.animate { transform: translateY(5rem); }
.animate-fade { transform: scale(.8); }
.show { opacity: 1; transform: translate(0); transform: scale(1); }
@media (max-width: 1200px) {
    .nav-list { position: absolute; top: 2.25rem; left: -100%; background-color: rgb(0, 0, 33); height: 100vh; width: 100%; text-align: center; transition: .3s; }
    .nav-list ul { flex-direction: column; }
    .nav-list ul li { margin: 2rem 0; }
    .checkbox-label { display: block; margin-right: 1.5rem; }
    .nav-list label.show { position: absolute; right: 0; top: -2.35rem; }
    .nav-list label.hide { position: absolute; right: 0; top: 2rem; }
    #checkbox:checked ~ .nav-list { left: 0; }
    #checkbox:checked ~ .nav-list label.hide { display: block; }
    #checkbox:checked ~ .nav-list label.show { display: none; }
}
        `;
    }

    function generateJS() {
        return `
let navMenu = document.querySelectorAll('.nav-menu');
navMenu.forEach((navMenu)=>{
    navMenu.addEventListener('click', ()=>{
        document.getElementById('checkbox').checked = false;
    });
})

let boxUp = document.querySelectorAll('.animate');
let boxFade = document.querySelectorAll('.animate-fade');

window.addEventListener('scroll', animate);
let triggerPoint = window.innerHeight/5 *3.75;

function animate(){
    boxUp.forEach((box)=>{
        let boxTop = box.getBoundingClientRect().top;
        toggleShow(box, boxTop);
    })
    boxFade.forEach((box)=>{
        let boxTop = box.getBoundingClientRect().top;
        toggleShow(box, boxTop);
    })
}

function toggleShow(box, boxTop){
    if (boxTop<triggerPoint) {
        box.classList.add('show')
    }else{
        box.classList.remove('show')
    }
}
animate();

let btns = document.querySelectorAll('.categories');
btns.forEach((btn)=>{
    btn.addEventListener('click', (event)=>{
        btns.forEach((btn)=>{
            btn.classList.remove('selected')
        })
        event.target.classList.add('selected')
    })
})

let allBtn = document.querySelector('#all-btn');
let cssBtn = document.querySelector('#css-btn');
let javaScriptBtn = document.querySelector('#javascript-btn');
let backendBtn = document.querySelector('#backend-btn');
let curBtn = 'all';

let allProjects = document.querySelectorAll('.all');
let cssProjects = document.querySelectorAll('.css');
let janaScriptProjects = document.querySelectorAll('.javascript');
let backendProjects = document.querySelectorAll('.backend');

allBtn.addEventListener('click',()=>{
    if (curBtn !== 'all') {
        curBtn = 'all';    
        hide(allProjects)  
        setTimeout(()=>{
            show(allProjects)
        },300)
    }
})

if(cssBtn) cssBtn.addEventListener('click', ()=>{
    if (curBtn!== 'css') {
        curBtn = 'css';    
        hide(allProjects)  
        setTimeout(()=>{
            show(cssProjects)
        },300)
    }
})

if(javaScriptBtn) javaScriptBtn.addEventListener('click', ()=>{
    if (curBtn!== 'javascript') {
        curBtn = 'javascript';    
        hide(allProjects)  
        setTimeout(()=>{
            show(janaScriptProjects)
        },300)
    }
})

if(backendBtn) backendBtn.addEventListener('click', ()=>{
    if (curBtn!== 'backend') {
        curBtn = 'backend';    
        hide(allProjects)  
        setTimeout(()=>{
            show(backendProjects)
        },300)
    }
})

function show(items){
    items.forEach((item)=>{
        item.style.display = 'block';
        setTimeout(() => {
            item.style.transform = "scale(1)";
        }, 50);
    });
}
function hide(items){
    items.forEach((item)=>{
            item.style.transform = "scale(0)";
        setTimeout(() => {
            item.style.display = 'none';
        }, 300);
    });
}
        `;
    }

    document.getElementById("download-btn").addEventListener("click", () => {
        const name = inputs.name.value || "Portfolio";
        const content = document.querySelector(".portfolio-web-output").innerHTML;

        const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name} — Portfolio</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <style>${generateCSS()}</style>
</head>
<body>
    ${content}
    <script>${generateJS()}</script>
</body>
</html>`;

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `portfolio-${name.toLowerCase().replace(/\s+/g, '-')}.html`;
        a.click();
    });

    updatePreview();
});