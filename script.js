const answers = [
  { match: /stack|technology|tech/i, text: "The day-to-day stack is TypeScript, React, Next.js and Node.js, with PostgreSQL for data. I also work with React Native, WebSockets, design systems and local LLM integrations." },
  { match: /hire|available|freelance|role/i, text: "Yes — I'm open to interesting full-time roles and freelance work. Send a short note through the contact form and I'll get back to you within 24 hours." },
  { match: /project|recent|thrust|fudbal|skylead/i, text: "Recent work includes Thrust, a real-time crypto social trading platform; FudbalLive, a social football prediction app shipped to iOS and Android; and Skylead, a LinkedIn automation SaaS." },
  { match: /self.host|homelab|deploy/i, text: "I enjoy owning the full path to production: containerized services, self-hosted infrastructure, CI/CD and monitoring. The goal is a deployment workflow that's repeatable and easy to reason about." }
];
const fallback = "Good question. I'm happy to talk through the details — send me a message using the contact form and I'll get back to you.";
const output = document.querySelector("#chat-output");
function ask(question) {
  const clean = question.trim(); if (!clean) return;
  const p = document.createElement("p"); p.innerHTML = '<span class="you">you › </span>';
  p.append(document.createTextNode(clean)); output.append(p);
  const found = answers.find(a => a.match.test(clean));
  const reply = document.createElement("p"); reply.innerHTML = '<span class="green">syed › </span>';
  reply.append(document.createTextNode(found ? found.text : fallback)); output.append(reply);
  output.scrollTop = output.scrollHeight;
}
document.querySelectorAll("[data-question]").forEach(button => button.addEventListener("click", () => ask(button.dataset.question)));
document.querySelector("#ask-form").addEventListener("submit", e => {
  e.preventDefault(); const input = document.querySelector("#ask-input"); ask(input.value); input.value = "";
});
const toggle = document.querySelector(".menu-toggle"), nav = document.querySelector(".nav");
toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }));
document.querySelector("#contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.currentTarget, data = new FormData(form);
  const subject = encodeURIComponent("Website enquiry from " + data.get("name"));
  const body = encodeURIComponent("Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\n\n" + data.get("message"));
  document.querySelector("#form-status").textContent = "Opening your email app to send this message…";
  window.location.href = `mailto:hello@syed.dev?subject=${subject}&body=${body}`;
});
