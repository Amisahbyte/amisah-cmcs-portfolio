/* ===== EDIT YOUR CONTENT HERE ===== */

// Where your images live. Online: your live site. If this folder sits inside your site folder, set it to "".
const ASSETS = "https://amisahportfolio.netlify.app/";

const TOOLS = ["HTML & CSS", "JavaScript", "Tailwind CSS", "Bootstrap", "Git & GitHub", "VS Code", "Netlify & Vercel", "Microsoft Office", "ChatGPT & AI tools"];

const REQUIREMENTS = [
  ["Bahasa Indonesia or Bahasa Malaysia, plus English", "Native Indonesian, fluent Malay and professional working English. I studied and worked in Malaysia."],
  ["Attention to detail, analytical and critical thinking", "Three years of checking content and listings against policy and spotting counterfeits. My Law degree trained me to read rules closely."],
  ["Emotional resilience and stress management", "Years of handling customer complaints, daily targets and KPIs, and running my own counter calmly under pressure."],
  ["Independent and collaborative work", "Ran my own service counter alone for nearly two years, and worked with a team in Kuala Lumpur to meet daily quality targets."],
  ["Rotational shifts, onsite in Kuala Lumpur", "I have lived and worked in Kuala Lumpur and I am ready to start on 11 January 2027."],
  ["Content moderation, BPO or customer service experience", "Three years of content review and over five years of customer service, including a BPO company."],
  ["Eagerness to learn and work hard", "Self-taught web development, eight sites built and online, and ongoing courses with Skilvul and IBM SkillsBuild. I also founded a foundation and ran a student business while studying for my master's degree."]
];

const EDUCATION = [
  { title: "Master of Education", date: "Feb 2013 – Dec 2017", org: "International Islamic University Malaysia (IIUM)",
    text: "Educational management and leadership. It trained me to structure information, analyze it carefully and explain it clearly." },
  { title: "Bachelor of Law", date: "Sep 2004 – Feb 2008", org: "Universitas Islam Sumatera Utara (UISU)",
    text: "Regulations, legal compliance and risk management. I learned to read rules closely and put safety, fairness and ethics first." },
  { title: "Technology training", date: "8 Jun – 9 Dec 2026", org: "Perempuan Inovasi 2026 · IBM SkillsBuild · AI Full Stack Web Development Bootcamp 2026 · Scholarship Recipient", featured: true,
    text: "Intensive training in digital product innovation, design thinking, user research, BRD/PRD, user flows, wireframing, UI design, prototyping, frontend and backend development, databases, authentication, AI integration, testing, and deployment." }
];

const PROJECTS = [
  { name: "Ami Web Studio", tag: "Agency site", img: "assets/images/proyek/ami_web-studio.png", link: "https://ami-web-studio.netlify.app/",
    text: "Digital agency site offering websites for businesses, schools and personal brands. English and Indonesian, dark mode, portfolio showcase and WhatsApp contact." },
  { name: "Siklus Hijau Environmental Education", tag: "Education", img: "assets/images/proyek/siklus_hujai.png", link: "https://siklus-hijau.vercel.app/",
    text: "Interactive site on waste management and the circular economy, with two languages, light and dark themes, educational videos and an AI assistant." },
  { name: "Perempuan Pesisir Berdikari", tag: "Community", img: "assets/images/proyek/ppb.png", link: "https://perempuan-pesisir-berdikari-ppb.vercel.app/",
    text: "Community platform that helps coastal women turn local seafood into income, with training schedules and simple registration guidance." },
  { name: "Yayasan Miftahul Ilmi Al-Fikri", tag: "Full-stack · PHP", img: "assets/images/proyek/yayasan.png", link: "https://miftahulilmi.byethost16.com/?i=1",
    text: "Full-stack site (HTML, CSS, JavaScript, PHP) for a non-profit foundation, with program information and online student registration." },
  { name: "Thai Heritage", tag: "Restaurant", img: "assets/images/proyek/thai_heritage.png", link: "https://thai-heritage.vercel.app/",
    text: "Restaurant site in English and Malay, with theme toggle, interactive menu, table reservation and WhatsApp ordering." },
  { name: "Ridho Cell", tag: "Business", img: "assets/images/proyek/ridho_cell.png", link: "https://ridho-cell.vercel.app/",
    text: "Business site for a phone repair and digital services shop: top-up, data packages, e-wallet transfers and bill payments." },
  { name: "Taqiyya Care Centre", tag: "Landing page", img: "assets/images/proyek/taqiyya_care.png", link: "https://taqiyya-care-centre.vercel.app/",
    text: "Landing page giving parents clear information about a childcare and early education centre." },
  { name: "Vespera Coffee", tag: "Landing page", img: "assets/images/proyek/vesvera coffe.png", link: "https://vespera-coffee.vercel.app/",
    text: "Minimalist dark-mode landing page for a premium coffee brand, with smooth scrolling and responsive layout." }
];

const CERTS = [
  { group: "Skilvul", text: "Women-focused technology program. Course in progress; the full certificate is issued on completion.", items: [
    ["HTML Basic", "Skilvul", "certificates/html_dasar.jpg"], ["CSS Basic", "Skilvul", "certificates/Css Dasar.jpg"], ["JavaScript Basic", "Skilvul", "assets/images/skillvull_javasscript.jpg"] ] },
  { group: "IBM SkillsBuild", text: "Self-paced courses in AI and web development.", items: [
    ["Introduction to AI", "IBM SkillsBuild", "certificates/certificates_1.png"], ["AI Literacy", "IBM SkillsBuild", "certificates/certificates_3.png"],
    ["Developing Sites for the Web", "IBM SkillsBuild", "certificates/certificates_6.png"], ["Bringing Websites to Life with JavaScript", "IBM SkillsBuild", "certificates/certificates_8.png"],
    ["Web Development Fundamentals", "IBM SkillsBuild", "certificates/certificates_10.png"] ] }
];

const COMMUNITY = [
  { title: "Yayasan Miftahul Ilmi Al Fikri", role: "Founder & Coordinator", date: "2018 – 2025", featured: true,
    text: "Founded and ran a non-profit community initiative offering free education and social support for children, teenagers and adults. I designed the programs, raised funding and managed finances, planning and compliance. Activities are paused for lack of funding; the foundation remains legally registered." },
  { title: "Facilitator & Student Leader, IIUM", role: "Volunteer", date: "2013 – 2015",
    text: "Led weekly orientation and mentoring sessions that helped new students adapt to academic life, building communication, coordination and mentoring skills." },
  { title: "Student Entrepreneur, IIUM", role: "Founder & Manager", date: "2013 – 2016",
    text: "Ran a retail business under the university's student entrepreneurship program: sourcing, finances, staff, sales and customer service." }
];

// Fictional sample items for the review queue. answer: "approve" | "restrict" | "escalate"
const CASES = [
  { kind: "Product listing", title: "Designer tote bag, “100% original”, RM 89",
    details: ["Price is far below the usual market price", "Photos show uneven logo lettering and no authenticity tag", "Seller account is new, no proof of purchase"],
    answer: "restrict", why: "Price, logo quality and missing proof all point to a counterfeit. I restrict the listing, ask for proof, and lock it if the seller cannot provide it." },
  { kind: "Product listing", title: "Used Form 4 textbook in Bahasa Malaysia, RM 15",
    details: ["Clear photo of the real cover", "Price matches the used-book market", "Description is plain and accurate"],
    answer: "approve", why: "Nothing breaks policy. Not every item is a problem, and approving fast keeps the queue moving for the cases that matter." },
  { kind: "Social post", title: "Post says a herbal drink cures a serious illness in 3 days and tells people to stop their treatment",
    details: ["Makes a medical claim with no evidence", "Could lead followers to stop real treatment", "Post is spreading quickly"],
    answer: "escalate", why: "The possible harm is high and the policy call is not mine alone. I escalate with clear notes so a specialist team can act quickly." }
];

/* ===== PAGE LOGIC (no need to edit) ===== */
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const url = (p) => ASSETS + encodeURI(p);
const link = (text, href, cls) => { const a = el("a", cls, text); a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; };

// photo (falls back to the letter badge if the image is missing)
const photo = $("photo"); photo.src = url("Photo Amisah.jpg"); photo.onerror = () => photo.remove();

REQUIREMENTS.forEach(([req, proof]) => { const li = el("li"); li.append(el("strong", "", req), el("span", "", proof)); $("fit").append(li); });
TOOLS.forEach(t => $("tools").append(el("li", "", t)));

EDUCATION.forEach(e => {
  const c = el("article", "card" + (e.featured ? " featured" : ""));
  const head = el("div", "card-head"); head.append(el("h3", "", e.title), el("span", "badge", e.date));
  c.append(head, el("p", "org", e.org), el("p", "", e.text)); $("education-list").append(c);
});

PROJECTS.forEach((p, i) => {
  const li = el("li");
  const tile = el("div", "tile"); tile.style.setProperty("--h", [172, 210, 28, 340, 95, 260][i % 6]);
  tile.append(el("span", "", p.name.charAt(0)));
  const img = el("img"); img.src = url(p.img); img.alt = p.name + " screenshot"; img.loading = "lazy"; img.onerror = () => img.remove(); tile.append(img);
  const body = el("div", "proj-body");
  body.append(el("span", "tag", p.tag), el("h3", "", p.name), el("p", "", p.text), link("Visit website", p.link));
  li.append(tile, body); $("projects-list").append(li);
});

const viewer = $("viewer");
CERTS.forEach(g => {
  const box = el("div", "cert-group"); box.append(el("h3", "", g.group), el("p", "org", g.text));
  const grid = el("ul", "certs");
  g.items.forEach(([name, issuer, file]) => {
    const li = el("li"); const b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Open certificate: " + name);
    const th = el("span", "thumb"); const im = el("img"); im.src = url(file); im.alt = ""; im.loading = "lazy"; im.onerror = () => im.remove(); th.append(im);
    b.append(th, el("strong", "", name), el("small", "", issuer));
    b.addEventListener("click", () => { $("viewer-img").src = url(file); $("viewer-img").alt = name; viewer.showModal(); });
    li.append(b); grid.append(li);
  });
  box.append(grid); $("cert-groups").append(box);
});
$("close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });

COMMUNITY.forEach(c => {
  const a = el("article", "card" + (c.featured ? " featured" : ""));
  const head = el("div", "card-head"); head.append(el("h3", "", c.title), el("span", "badge", c.date));
  a.append(head, el("p", "org", c.role), el("p", "", c.text));
  if (c.points) { const ul = el("ul", "points"); c.points.forEach(t => ul.append(el("li", "", t))); a.append(ul); }
  if (c.link) a.append(link(c.link[0], c.link[1]));
  $("community-list").append(a);
});

// review queue
const LABEL = { approve: "Approve", restrict: "Restrict", escalate: "Escalate" };
let index = 0, matched = 0;
function showCase() {
  const c = CASES[index];
  $("progress").textContent = `Item ${index + 1} of ${CASES.length}`;
  $("case").innerHTML = "";
  const ul = el("ul"); c.details.forEach(d => ul.append(el("li", "", d)));
  $("case").append(el("p", "kind", c.kind), el("h3", "", c.title), ul);
  $("result").innerHTML = "";
  document.querySelectorAll("#decide button").forEach(b => { b.disabled = false; b.classList.remove("picked"); });
  $("decide").hidden = false;
}
function decide(choice) {
  const c = CASES[index], same = choice === c.answer; if (same) matched++;
  document.querySelectorAll("#decide button").forEach(b => { b.disabled = true; if (b.dataset.action === choice) b.classList.add("picked"); });
  const last = index === CASES.length - 1, r = $("result"); r.innerHTML = "";
  const next = el("button", "", last ? "See your result" : "Next item");
  next.addEventListener("click", last ? finish : () => { index++; showCase(); });
  r.append(el("p", "verdict " + (same ? "ok" : "diff"), same ? "Same call as mine: " + LABEL[c.answer] : `I would ${LABEL[c.answer].toLowerCase()} this one.`), el("p", "", c.why), next);
  next.focus();
}
function finish() {
  $("progress").textContent = "Done"; $("decide").hidden = true; $("result").innerHTML = "";
  const a = el("a", "btn solid", "Contact me"); a.href = "#contact";
  const again = el("button", "again", "Try again"); again.addEventListener("click", () => { index = 0; matched = 0; showCase(); });
  $("case").innerHTML = ""; $("case").append(el("h3", "", `You matched my call on ${matched} of ${CASES.length}.`), el("p", "", "Moderation is judgment against a policy. I would be glad to show how I work in a conversation."), a, again);
}
document.querySelectorAll("#decide button").forEach(b => b.addEventListener("click", () => decide(b.dataset.action)));
document.addEventListener("keydown", (e) => {
  const map = { "1": "approve", "2": "restrict", "3": "escalate" };
  const b = document.querySelector(`#decide button[data-action="${map[e.key]}"]`);
  if (b && !b.disabled && !$("decide").hidden && !viewer.open) decide(map[e.key]);
});
showCase();

// highlight the current section in the menu
const links = document.querySelectorAll(".top nav a");
const seen = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id)); });
}, { rootMargin: "-40% 0px -55% 0px" });
["about", "education", "projects", "certificates", "community", "contact"].forEach(id => seen.observe($(id)));
