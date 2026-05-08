import {
    FaGithub,
    FaLinkedin,
    FaEnvelope
} from "react-icons/fa";

export default function App() {
    return (
        <div className="bg-[#09090b] text-white overflow-x-hidden">

            {/* nav ------------------------------------------------*/}

            <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

                    <h1 className="text-lg md:text-xl font-semibold tracking-tight">
                        Rami Alameh
                    </h1>

                    <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">

                        <a href="#home" className="hover:text-white transition">
                            Home
                        </a>

                        <a href="#about" className="hover:text-white transition">
                            About
                        </a>

                        <a href="#experience" className="hover:text-white transition">
                            Experience
                        </a>

                        <a href="#projects" className="hover:text-white transition">
                            Projects
                        </a>

                        <a href="#contact" className="hover:text-white transition">
                            Contact
                        </a>

                    </div>
                </div>
            </nav>

            <section
                id="home"
                className="relative min-h-screen flex items-center px-6 overflow-hidden"
            >

                {/* Glow */}
                <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-violet-500/20 blur-3xl" />

                <div className="relative max-w-7xl mx-auto w-full">

                    <div className="max-w-5xl">

                        <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6">
                            Full Stack Developer & QA Engineer
                        </p>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] tracking-tight">
                            Building modern web experiences with clean design and reliable engineering.
                        </h1>

                        <p className="mt-8 text-zinc-400 text-lg md:text-xl leading-9 max-w-2xl">
                            Software developer focused on scalable applications,
                            frontend experiences, backend systems, and quality assurance.
                        </p>

                        <div className="flex flex-wrap items-center gap-5 mt-12">

                            <a
                                href="#projects"
                                className="px-7 py-4 rounded-2xl bg-white text-black font-medium hover:scale-[1.03] transition-all duration-300"
                            >
                                View Projects
                            </a>

                            <a
                                href="#contact"
                                className="px-7 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300"
                            >
                                Contact Me
                            </a>

                        </div>

                    </div>
                </div>
            </section>

            {/* ABOUT-------------------------------------------------------- */}

            <section
                id="about"
                className="relative min-h-screen px-6 py-28 border-t border-white/5 overflow-hidden"
            >

                <div className="absolute top-20 right-[-150px] w-[400px] h-[400px] bg-blue-500/10 blur-3xl" />

                <div className="relative max-w-7xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6">
                        About Me
                    </p>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1] max-w-5xl">
                        I enjoy building modern applications that feel polished,
                        responsive, and intuitive to use.
                    </h1>

                    <div className="grid lg:grid-cols-2 gap-12 mt-20">

                        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10">

                            <p className="text-zinc-300 leading-9 text-lg">
                                I’m a software developer with experience across
                                full stack development and quality assurance.
                                My background includes building reservation systems,
                                testing production environments, working with APIs,
                                databases, and creating interfaces focused on usability
                                and performance.
                            </p>

                        </div>

                        <div className="space-y-8">

                            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">

                                <h3 className="text-2xl font-semibold mb-4">
                                    Development
                                </h3>

                                <p className="text-zinc-400 leading-8">
                                    React, ASP.NET, Node.js, SQL Server,
                                    MongoDB, REST APIs, and scalable
                                    application architecture.
                                </p>

                            </div>

                            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">

                                <h3 className="text-2xl font-semibold mb-4">
                                    Quality Assurance
                                </h3>

                                <p className="text-zinc-400 leading-8">
                                    Manual testing, workflow validation,
                                    debugging, structured test cases,
                                    API testing, and production QA.
                                </p>

                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* EXPERIENCE------------------------------------------------------------- */}

            <section
                id="experience"
                className="px-6 py-28 border-t border-white/5"
            >

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6">
                        Experience
                    </p>

                    <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight max-w-4xl">
                        Professional experience in development and quality assurance.
                    </h1>

                    <div className="mt-20 space-y-8">

                        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 hover:bg-white/[0.05] transition-all duration-300">

                            <div className="flex flex-col lg:flex-row lg:justify-between gap-10">

                                <div>
                                    <p className="text-zinc-500 text-sm mb-3">
                                        2025 - 2026
                                    </p>

                                    <h2 className="text-3xl font-semibold">
                                        Quality Assurance Engineer
                                    </h2>

                                    <p className="text-violet-300 mt-2">
                                        AST
                                    </p>
                                </div>

                                <p className="text-zinc-400 leading-8 text-lg max-w-2xl">
                                    Worked on end to end QA testing across staging
                                    and production environments, validating workflows,
                                    documenting test cases, debugging issues,
                                    tracking defects, and collaborating directly
                                    with developers during releases.
                                </p>

                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 hover:bg-white/[0.05] transition-all duration-300">

                            <div className="flex flex-col lg:flex-row lg:justify-between gap-10">

                                <div>
                                    <p className="text-zinc-500 text-sm mb-3">
                                        2025
                                    </p>

                                    <h2 className="text-3xl font-semibold">
                                        Full Stack Developer Intern
                                    </h2>

                                    <p className="text-violet-300 mt-2">
                                        Vanrise
                                    </p>
                                </div>

                                <p className="text-zinc-400 leading-8 text-lg max-w-2xl">
                                    Developed a reservation management system using
                                    AngularJS, ASP.NET MVC, WebAPI, SQL Server,
                                    and Entity Framework while working on backend
                                    systems, validation workflows, and authentication.
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* PROJECTS=------------------------------------------------*/}

            <section
                id="projects"
                className="px-6 py-28 border-t border-white/5"
            >

                <div className="max-w-6xl mx-auto">

                    <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6">
                        Projects
                    </p>

                    <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight max-w-4xl">
                        Selected projects and systems I’ve worked on.
                    </h1>

                    <div className="grid md:grid-cols-2 gap-8 mt-20">

                        {/* CARD 1 */}

                        <div className="group rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden hover:bg-white/[0.05] transition-all duration-300">

                            <div className="h-56 bg-gradient-to-br from-violet-500/20 to-blue-500/10" />

                            <div className="p-8">

                                <div className="flex items-center justify-between">

                                    <h2 className="text-2xl font-semibold">
                                        Reservation System
                                    </h2>

                                    <a
                                        href="https://github.com/rami-alameh"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-zinc-400 hover:text-white transition-all duration-300 group-hover:translate-x-1"
                                    >
                                        View Project →
                                    </a>

                                </div>

                                <p className="text-zinc-400 leading-8 mt-4">
                                    Full stack reservation management system built
                                    using AngularJS, ASP.NET MVC, WebAPI, and SQL Server.
                                </p>

                                <div className="flex flex-wrap gap-3 mt-6">

                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                                        ASP.NET
                                    </span>

                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                                        AngularJS
                                    </span>

                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                                        SQL Server
                                    </span>

                                </div>

                            </div>
                        </div>

                        {/* CARD 2 */}

                        <div className="group rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden hover:bg-white/[0.05] transition-all duration-300">

                            <div className="h-56 bg-gradient-to-br from-emerald-500/20 to-cyan-500/10" />

                            <div className="p-8">

                                <div className="flex items-center justify-between">

                                    <h2 className="text-2xl font-semibold">
                                        QA Testing Suite
                                    </h2>

                                    <a
                                        href="https://github.com/rami-alameh"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-zinc-400 hover:text-white transition-all duration-300 group-hover:translate-x-1"
                                    >
                                        View Project →
                                    </a>

                                </div>

                                <p className="text-zinc-400 leading-8 mt-4">
                                    Structured QA workflows involving regression
                                    testing, API validation, production testing,
                                    debugging, and workflow verification.
                                </p>

                                <div className="flex flex-wrap gap-3 mt-6">

                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                                        Selenium
                                    </span>

                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                                        Postman
                                    </span>

                                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                                        QA
                                    </span>

                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/*CONTACT------------------------------------------------------------  */}

            <section
                id="contact"
                className="px-6 py-28 border-t border-white/5"
            >

                <div className="max-w-4xl mx-auto text-center">

                    <p className="uppercase tracking-[0.3em] text-zinc-500 text-sm mb-6">
                        Contact
                    </p>

                    <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
                        Let’s build something together.
                    </h1>

                    <p className="text-zinc-400 text-lg leading-8 mt-8 max-w-2xl mx-auto">
                        Feel free to reach out for opportunities,
                        collaborations, or just to connect.
                    </p>

                    <div className="flex items-center justify-center gap-6 mt-14">

                        <a
                            href="https://github.com/rami-alameh"
                            target="_blank"
                            className="w-16 h-16 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-2xl hover:bg-white/[0.08] transition-all duration-300"
                        >
                            <FaGithub />
                        </a>

                        <a
                            href="https://linkedin.com/in/rami-alameh-995647270"
                            target="_blank"
                            className="w-16 h-16 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-2xl hover:bg-white/[0.08] transition-all duration-300"
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            href="mailto:rami.alameh18@gmail.com"
                            className="w-16 h-16 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-2xl hover:bg-white/[0.08] transition-all duration-300"
                        >
                            <FaEnvelope />
                        </a>

                    </div>
                </div>
            </section>
        </div>
    );
}