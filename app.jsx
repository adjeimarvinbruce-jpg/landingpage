import React from "react";

// Single-file React component portfolio (TailwindCSS required)
// Place your photo at: public/profile.jpg
// Place your CV at: public/Adjei_Marvin-Bruce_CV.pdf (optional)

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 text-slate-900 antialiased">
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-blue-300">
            <img src="/profile.jpg" alt="Adjei Marvin-Bruce" className="object-cover w-full h-full" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-blue-800">Adjei Marvin-Bruce</h1>
            <p className="text-sm text-slate-600">Aspiring Computer Scientist • Local-first AI • Lightweight tooling</p>
          </div>
        </div>
        <nav className="flex items-center gap-3 text-sm">
          <a href="#about" className="px-3 py-2 rounded-md hover:bg-blue-100">About</a>
          <a href="#work" className="px-3 py-2 rounded-md hover:bg-blue-100">Work</a>
          <a href="#projects" className="px-3 py-2 rounded-md hover:bg-blue-100">Projects</a>
          <a href="#contact" className="px-3 py-2 rounded-md bg-blue-600 text-white shadow">Contact</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid gap-10">
        {/* HERO */}
        <section className="bg-white rounded-2xl shadow-md p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-800">I build small, smart things that solve real problems.</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">I'm an 18-year-old from Ghana, learning and shipping projects that actually work on low‑spec devices. I prefer pragmatic solutions: lightweight AI agents on Termux, useful automation, and hardware ideas for sanitation and energy. I think simple tools win. No fluff — just results.</p>

            <div className="mt-6 flex gap-3">
              <a href="#projects" className="inline-flex items-center px-4 py-2 bg-blue-700 text-white rounded-md shadow">View projects</a>
              <a href="/Adjei_Marvin-Bruce_CV.pdf" className="inline-flex items-center px-4 py-2 border border-blue-200 rounded-md">Download CV</a>
            </div>

            <div className="mt-6 text-sm text-slate-500">
              <strong>Contact:</strong> <a href="mailto:adjeimarvinbruce@gmail.com" className="text-blue-700">adjeimarvinbruce@gmail.com</a> • <a href="tel:+233200039628" className="text-blue-700">0200039628</a>
            </div>
          </div>

          <div className="w-56 h-56 rounded-2xl overflow-hidden ring-4 ring-blue-50 bg-white">
            <img src="/profile.jpg" alt="Adjei" className="object-cover w-full h-full" />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-white rounded-2xl shadow-md p-8">
          <h3 className="text-xl font-semibold text-blue-800">About me</h3>
          <p className="mt-3 text-slate-600">Direct answer: I'm practical, blunt, and results-focused. I read a lot and learned tools fast — a little HTML/CSS, comfortable with command-line tools on Termux, exploring LLaMA-style models, and building do-able hardware prototypes. I'm currently getting ready for higher education in Computer Science, but I build and learn while I prepare. I value independence, low-cost solutions, and projects that run on modest hardware.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-sm text-blue-700">Goals</h4>
              <p className="text-sm text-slate-500 mt-2">Own a startup by 25. Build useful robotics for sanitation and affordable energy solutions.</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-sm text-blue-700">Current Focus</h4>
              <p className="text-sm text-slate-500 mt-2">Termux-based AI agents, lightweight local models, and embedded hardware prototypes.</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium text-sm text-blue-700">Strengths</h4>
              <p className="text-sm text-slate-500 mt-2">Fast learner, pragmatic problem-solver, willing to ship imperfect but working solutions.</p>
            </div>
          </div>
        </section>

        {/* SKILLS + WORK */}
        <section id="work" className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-blue-800">Skills</h3>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li>HTML • CSS • Basic JavaScript</li>
              <li>React (projects & single-file prototypes)</li>
              <li>Python — scripting & local ML experiments</li>
              <li>Termux & lightweight tooling — building local agents</li>
              <li>Git & GitHub basics</li>
              <li>Hardware prototyping ideas (sanitation rover, gutter suction, electrolysis cookers)</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-blue-800">Experience</h3>
            <div className="mt-4 text-slate-600 space-y-4">
              <div>
                <h4 className="font-medium">Cashier — Local retail</h4>
                <p className="text-sm">Practical day-to-day business experience. Learned customer service, cash handling, and discipline. I worked while I planned my next steps in IT.</p>
              </div>
              <div>
                <h4 className="font-medium">Self-driven projects</h4>
                <p className="text-sm">Built small automation scripts and experimented with localized AI agents on Termux. Frequent tinkering with low-spec setups.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="bg-white rounded-2xl shadow-md p-8">
          <h3 className="text-xl font-semibold text-blue-800">Projects</h3>
          <p className="mt-3 text-slate-600">I like projects that are useful and simple enough to actually build. Below are prototypes, ideas, and experiments I've worked on or sketched out.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="border rounded-lg p-4">
              <h4 className="font-medium text-blue-700">Sanitation Rover (concept + early prototype)</h4>
              <p className="text-sm text-slate-600 mt-2">A rover design focused on street waste collection in Ghana — small, robust, and cheap to maintain. I sketched mechanics and control ideas and planned a low-cost motor + suction combo for gutters.</p>
              <div className="mt-3 text-xs text-slate-500">Status: design + prototype notes</div>
            </article>

            <article className="border rounded-lg p-4">
              <h4 className="font-medium text-blue-700">Termux AI Agent</h4>
              <p className="text-sm text-slate-600 mt-2">A lightweight agent that runs basic coding and CLI assistance on low-end Android devices. Focus: installable, low memory footprint, and helpful for command-line tasks.</p>
              <div className="mt-3 text-xs text-slate-500">Status: experiments with LLaMA-style local models and small helpers.</div>
            </article>

            <article className="border rounded-lg p-4">
              <h4 className="font-medium text-blue-700">Electrolysis Cooking Unit (idea)</h4>
              <p className="text-sm text-slate-600 mt-2">A concept for a small cooking unit powered by electrolysis and renewable electricity — aimed at low-cost urban homes. Early feasibility notes and parts research available on request.</p>
              <div className="mt-3 text-xs text-slate-500">Status: research notes</div>
            </article>

            <article className="border rounded-lg p-4">
              <h4 className="font-medium text-blue-700">Small Web Utilities</h4>
              <p className="text-sm text-slate-600 mt-2">Simple web tools and utilities (HTML/CSS prototypes) to automate small local business tasks — invoices, simple scheduling, and contact lists.</p>
              <div className="mt-3 text-xs text-slate-500">Status: live demos available on request.</div>
            </article>
          </div>
        </section>

        {/* EDUCATION + NOTES */}
        <section className="bg-white rounded-2xl shadow-md p-8 flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-blue-800">Education</h3>
            <p className="mt-3 text-slate-600">Senior High School (SHS) — preparing for WASSCE exams. Planning to study Computer Science abroad (US/Canada) with a focus on affordable schools and strong financial aid.</p>
            <div className="mt-3 text-xs text-slate-500">Notes: SAT and application prep in progress. Working to build portfolio projects before applying.</div>
          </div>

          <div className="w-64 p-4 rounded-lg bg-blue-50">
            <h4 className="font-medium text-blue-700">Quick facts</h4>
            <ul className="mt-2 text-sm text-slate-600 space-y-2">
              <li>Age: 18</li>
              <li>Location: Ghana</li>
              <li>Preferred work: Practical projects, command-line tooling</li>
              <li>Salary planning: saving & investing basics</li>
            </ul>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-white rounded-2xl shadow-md p-8">
          <h3 className="text-xl font-semibold text-blue-800">Contact</h3>
          <p className="mt-3 text-slate-600">Want to work together or ask about a project? I keep things simple and honest — email or call me. I check messages and prefer direct, no-nonsense conversations.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="rounded-lg border p-4">
              <h4 className="text-sm font-medium">Email</h4>
              <a className="block mt-2 text-blue-700" href="mailto:adjeimarvinbruce@gmail.com">adjeimarvinbruce@gmail.com</a>

              <h4 className="text-sm font-medium mt-4">Phone</h4>
              <a className="block mt-2 text-blue-700" href="tel:+233200039628">0200039628</a>
            </div>

            <form className="rounded-lg border p-4 bg-white" onSubmit={(e) => { e.preventDefault(); alert('Thanks — form not wired. Email me at adjeimarvinbruce@gmail.com'); }}>
              <label className="text-sm font-medium">Your name</label>
              <input className="mt-2 w-full border rounded px-3 py-2 text-sm" placeholder="Your name" />

              <label className="text-sm font-medium mt-3 block">Message</label>
              <textarea className="mt-2 w-full border rounded px-3 py-2 text-sm" rows={4} placeholder="A short message..." />

              <div className="mt-3 flex justify-between items-center">
                <small className="text-xs text-slate-400">I reply with straightforward answers.</small>
                <button className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
              </div>
            </form>
          </div>
        </section>

        <footer className="text-center text-xs text-slate-400 py-6">
          Built by Adjei Marvin-Bruce — a small collection of real projects and clear goals. Replace the image at /profile.jpg with your photo for full effect.
        </footer>
      </main>
    </div>
  );
}
