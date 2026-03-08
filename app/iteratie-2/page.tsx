import Link from "next/link";
import { DarkModeToggle } from "../DarkModeToggle";

export default function Iteratie2Page() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FEFEFF] dark:bg-[#070707]">
      {/* Navigation - Groen prominent (Iteratie 2) */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FEFEFF]/90 dark:bg-[#070707]/90 backdrop-blur-md border-b border-[#1C3A13]/10 dark:border-[#FEFEFF]/10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[#070707] dark:text-[#FEFEFF]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#F98106] to-[#1C3A13] text-sm text-[#FEFEFF]">
              B
            </span>
            BFLY
          </a>
          <div className="flex items-center gap-8">
            <a
              href="#services"
              className="text-sm font-medium text-[#070707]/80 dark:text-[#FEFEFF]/80 transition-colors hover:text-[#1C3A13] dark:hover:text-[#6DBA6A]"
            >
              Services
            </a>
            <a
              href="#over"
              className="text-sm font-medium text-[#070707]/80 dark:text-[#FEFEFF]/80 transition-colors hover:text-[#1C3A13] dark:hover:text-[#6DBA6A]"
            >
              About
            </a>
            <Link
              href="/"
              className="rounded-full border border-[#070707]/20 dark:border-[#FEFEFF]/30 px-4 py-2 text-sm text-[#070707]/80 dark:text-[#FEFEFF]/80 transition-colors hover:border-[#F98106] hover:text-[#F98106]"
            >
              Iteratie 1
            </Link>
            <Link
              href="/iteratie-3"
              className="rounded-full border border-[#070707]/20 dark:border-[#FEFEFF]/30 px-4 py-2 text-sm text-[#070707]/80 dark:text-[#FEFEFF]/80 transition-colors hover:border-[#6DBA6A] hover:text-[#6DBA6A]"
            >
              Iteratie 3
            </Link>
            <Link
              href="/iteratie-4"
              className="rounded-full border border-[#070707]/20 dark:border-[#FEFEFF]/30 px-4 py-2 text-sm text-[#070707]/80 dark:text-[#FEFEFF]/80 transition-colors hover:border-[#063002] hover:text-[#063002]"
            >
              Iteratie 4
            </Link>
            <Link
              href="/zwart"
              className="rounded-full border border-[#070707]/20 dark:border-[#FEFEFF]/30 px-4 py-2 text-sm text-[#070707]/80 dark:text-[#FEFEFF]/80 transition-colors hover:border-[#1C3A13] hover:text-[#1C3A13]"
            >
              Dark
            </Link>
            <Link
              href="/definitief"
              className="rounded-full border border-[#070707]/20 dark:border-[#FEFEFF]/30 px-4 py-2 text-sm text-[#070707]/80 dark:text-[#FEFEFF]/80 transition-colors hover:border-[#4B913E] hover:text-[#4B913E]"
            >
              Definitief
            </Link>
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-[#F98106] via-[#FA6A07] to-[#FB5207] px-6 py-2.5 text-sm font-semibold text-[#FEFEFF] shadow-lg transition-transform hover:scale-105"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero with organic shapes */}
      <section className="relative min-h-screen bg-[#FEFEFF] dark:bg-[#070707] pt-24">
        <div className="absolute top-8 right-6 z-[60]">
          <DarkModeToggle />
        </div>
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg
            className="absolute -left-32 -top-20 h-[500px] w-[500px] opacity-30"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#F98106"
              d="M44.1,-76.2C56.2,-68.8,64.4,-54.2,71.8,-39.4C79.2,-24.6,85.8,-9.6,86.5,6.1C87.2,21.8,82,37.2,72.8,49.5C63.6,61.8,50.4,71,35.8,76.2C21.2,81.4,5.2,82.6,-10.2,79.4C-25.6,76.2,-40.4,68.6,-52.2,57.4C-64,46.2,-72.8,31.4,-77.2,15.4C-81.6,-0.6,-81.6,-17.8,-76.4,-32.8C-71.2,-47.8,-60.8,-60.6,-47.4,-67.2C-34,-73.8,-17,-74.2,-0.6,-73.2C15.8,-72.2,31.6,-69.8,44.1,-76.2Z"
              transform="translate(100 100)"
            />
          </svg>
          <svg
            className="absolute -right-20 top-1/3 h-[400px] w-[400px] opacity-25"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#1C3A13"
              d="M38.8,-65.2C50.1,-57.4,59.2,-45.8,65.8,-32.6C72.4,-19.4,76.5,-4.6,74.8,9.4C73.1,23.4,65.6,36.6,55.2,46.8C44.8,57,31.5,64.2,17.2,68.6C2.9,73,-12.4,74.6,-26.5,70.4C-40.6,66.2,-53.5,56.2,-62.4,43.4C-71.3,30.6,-76.2,15,-76.2,-0.1C-76.2,-15.2,-71.3,-30.4,-62.1,-42.8C-52.9,-55.2,-39.4,-64.8,-25.4,-71C-11.4,-77.2,3.1,-80,17.6,-78.4C32.1,-76.8,27.5,-73,38.8,-65.2Z"
              transform="translate(100 100)"
            />
          </svg>
          <svg
            className="absolute bottom-20 -left-10 h-[350px] w-[350px] opacity-20"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FA6A07"
              d="M45,-72.8C58.2,-64.5,68.5,-51.2,74.2,-35.8C79.9,-20.4,81,-2.9,78.2,13.2C75.4,29.3,68.7,43.9,58.2,54.8C47.7,65.7,33.4,72.9,17.8,76.8C2.2,80.7,-14.7,81.3,-30.2,76.8C-45.7,72.3,-59.8,62.7,-69.2,49.2C-78.6,35.7,-83.3,18.3,-82.2,1.4C-81.1,-15.5,-74.2,-31.4,-63.3,-43.5C-52.4,-55.6,-37.5,-63.9,-21.8,-70.8C-6.1,-77.7,10.4,-83.2,45,-72.8Z"
              transform="translate(100 100)"
            />
          </svg>
          <div className="absolute left-[15%] top-[25%] h-4 w-4 rounded-full bg-[#1C3A13]/20" />
          <div className="absolute right-[20%] top-[40%] h-6 w-6 rounded-full bg-[#F98106]/30" />
          <div className="absolute bottom-[35%] left-[30%] h-3 w-3 rounded-full bg-[#1C3A13]/25" />
          <div className="absolute right-[10%] bottom-[25%] h-5 w-5 rounded-full bg-[#FB5207]/25" />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-center px-6 py-32 md:items-center md:text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1C3A13]/20 bg-[#1C3A13]/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#1C3A13]" />
            <p className="text-sm font-medium uppercase tracking-widest text-[#1C3A13]">
              Butterfly Agency
            </p>
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight text-[#070707] dark:text-[#FEFEFF] sm:text-6xl md:text-7xl lg:text-8xl">
            We bring your brand to
            <span className="block bg-gradient-to-r from-[#F98106] via-[#1C3A13] to-[#FB5207] bg-clip-text text-transparent">
              bloom
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#070707]/75 dark:text-[#FEFEFF]/75">
            Strategy, creativity and results. BFLY transforms ideas into
            memorable brands that stick.
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-[#F98106] to-[#FB5207] px-8 py-4 text-base font-semibold text-[#FEFEFF] shadow-xl transition-all hover:shadow-[#F98106]/30 hover:shadow-2xl"
            >
              Start a project
            </a>
            <a
              href="#services"
              className="rounded-full border-2 border-[#1C3A13]/30 bg-[#1C3A13]/5 px-8 py-4 text-base font-semibold text-[#1C3A13] transition-all hover:bg-[#1C3A13]/15 hover:border-[#1C3A13]/50"
            >
              View our services
            </a>
          </div>
        </div>
      </section>

      <div className="relative h-24 w-full">
        <svg
          className="absolute bottom-0 left-0 h-full w-full"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#070707"
          />
        </svg>
      </div>

      {/* Services - dark section with green accents */}
      <section
        id="services"
        className="relative bg-[#070707] py-32"
      >
        <div className="pointer-events-none absolute -right-40 top-1/2 h-[600px] w-[600px] -translate-y-1/2 opacity-15">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#1C3A13"
              d="M47.2,-78.4C60.5,-69.2,70.2,-53.5,76.2,-36.4C82.2,-19.3,84.5,-0.8,81.2,15.7C77.9,32.2,69,47.7,56.3,58.3C43.6,68.9,27.1,74.6,10.2,76.8C-6.7,79,-23.9,77.7,-38.3,70.5C-52.7,63.3,-64.3,50.2,-72.1,34.7C-79.9,19.2,-83.9,1.3,-80.8,-15.1C-77.7,-31.5,-67.5,-46.4,-53.2,-55.2C-38.9,-64,-20.5,-66.7,-2.3,-63.5C15.9,-60.3,33.9,-51.2,47.2,-78.4Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mb-20">
            <div className="inline-flex rounded-full bg-[#1C3A13]/40 px-4 py-1.5">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#F98106]">
                What we do
              </p>
            </div>
            <h2 className="mt-6 text-4xl font-bold tracking-tight text-[#FEFEFF] sm:text-5xl">
              Services that make an impact
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Brand Strategie",
                desc: "From position to story. We build brands that resonate with your audience.",
                accent: "#F98106",
                blob: "#1C3A13",
              },
              {
                title: "Creative Direction",
                desc: "Visual identity that stands out. Logos, campaigns and everything in between.",
                accent: "#FA6A07",
                blob: "#1C3A13",
              },
              {
                title: "Digital Growth",
                desc: "From website to social. We bring your brand to life online.",
                accent: "#FB5207",
                blob: "#1C3A13",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-[2.5rem] border border-[#FEFEFF]/15 bg-[#070707]/80 p-8 backdrop-blur-sm transition-all hover:border-[#F98106]/40 hover:shadow-2xl hover:shadow-[#F98106]/10"
              >
                <div
                  className="absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                  style={{ backgroundColor: service.accent }}
                />
                <div
                  className="mb-6 h-2 w-16 rounded-full transition-all group-hover:w-24"
                  style={{
                    background: `linear-gradient(90deg, ${service.accent}, #FEFEFF)`,
                  }}
                />
                <h3 className="text-xl font-bold text-[#FEFEFF]">
                  {service.title}
                </h3>
                <p className="mt-4 leading-relaxed text-[#FEFEFF]/75">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative h-20 w-full">
        <svg
          className="absolute bottom-0 left-0 h-full w-full"
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80Q360 0 720 40T1440 40V80H0Z"
            fill="#1C3A13"
          />
        </svg>
      </div>

      {/* About - Black Forest */}
      <section
        id="over"
        className="relative overflow-hidden bg-[#1C3A13] py-32"
      >
        <div className="pointer-events-none absolute -left-32 top-20 h-[400px] w-[400px] opacity-20">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#F98106"
              d="M35.8,-59.2C46.2,-52.8,54.1,-42.1,60.4,-30.2C66.7,-18.3,71.4,-5.2,70.8,8.2C70.2,21.6,64.4,34.3,55.1,43.9C45.8,53.5,33,60,19.5,64.2C6,68.4,-8.2,70.3,-21.8,66.8C-35.4,63.3,-48.4,54.4,-57.8,42.4C-67.2,30.4,-73,15.2,-73.2,-0.1C-73.4,-15.4,-68,-30.8,-57.8,-42.4C-47.6,-54,-32.6,-61.8,-17.2,-65.6C-1.8,-69.4,14,-69.2,35.8,-59.2Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>
        <div className="pointer-events-none absolute -right-20 bottom-20 h-[350px] w-[350px] opacity-15">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#FB5207"
              d="M39.1,-64.5C50.2,-57.8,58.5,-46.5,64.2,-33.8C69.9,-21.1,73,-7,71.2,6.4C69.4,19.8,62.6,32.5,52.8,42.2C43,51.9,30.2,58.6,16.3,62.8C2.4,67,-12.6,68.7,-26.2,64.8C-39.8,60.9,-52,51.4,-60.6,39.2C-69.2,27,-74.2,12.1,-74.2,-2.9C-74.2,-17.9,-69.2,-35.8,-59.5,-48.5C-49.8,-61.2,-35.4,-68.7,-20.2,-73.2C-5,-77.7,11,-79.2,39.1,-64.5Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="inline-flex rounded-full bg-[#FEFEFF]/10 px-4 py-1.5">
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#F98106]">
                  About BFLY
                </p>
              </div>
              <h2 className="mt-6 text-4xl font-bold tracking-tight text-[#FEFEFF] sm:text-5xl">
                Where creativity and strategy
                <span className="block text-[#F98106]">meet</span>
              </h2>
              <p className="mt-8 text-lg leading-relaxed text-[#FEFEFF]/90">
                BFLY was founded on the belief that every brand deserves a unique
                story. With our team of strategists, designers and copywriters,
                we create brands that are not only beautiful but also deliver results.
              </p>
              <div className="mt-10 flex gap-10">
                <div className="rounded-2xl border border-[#FEFEFF]/20 bg-[#FEFEFF]/5 px-8 py-6">
                  <p className="text-4xl font-bold text-[#FB5207]">50+</p>
                  <p className="mt-1 text-sm text-[#FEFEFF]/70">Projects</p>
                </div>
                <div className="rounded-2xl border border-[#FEFEFF]/20 bg-[#FEFEFF]/5 px-8 py-6">
                  <p className="text-4xl font-bold text-[#F98106]">12</p>
                  <p className="mt-1 text-sm text-[#FEFEFF]/70">Sectors</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2.5rem] border border-[#FEFEFF]/15 bg-[#070707]/50 p-10 backdrop-blur-sm">
              <div className="flex gap-3">
                <div className="h-1 w-12 rounded-full bg-gradient-to-r from-[#F98106] to-[#1C3A13]" />
                <div className="h-1 w-8 rounded-full bg-[#1C3A13]" />
              </div>
              <blockquote className="mt-6 text-xl italic leading-relaxed text-[#FEFEFF]/95">
                &ldquo;BFLY gave our brand a complete transformation.
                From strategy to final result: everything was spot on.&rdquo;
              </blockquote>
              <p className="mt-8 font-medium text-[#F98106]">
                — Happy Client, CEO
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="relative h-24 w-full">
        <svg
          className="absolute bottom-0 left-0 h-full w-full"
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0Q360 100 720 50T1440 100V0H0Z"
            fill="#070707"
          />
        </svg>
      </div>

      {/* CTA */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#070707] py-32"
      >
        <div className="pointer-events-none absolute left-[10%] top-[30%] h-20 w-20 rounded-full border border-[#1C3A13]/30" />
        <div className="pointer-events-none absolute right-[15%] bottom-[35%] h-12 w-12 rounded-full bg-[#F98106]/10" />
        <div className="pointer-events-none absolute left-[25%] bottom-[20%] h-8 w-8 rounded-full border border-[#1C3A13]/20" />

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-[#FEFEFF] sm:text-5xl">
            Ready to transform?
          </h2>
          <p className="mt-6 text-lg text-[#FEFEFF]/80">
            Let&apos;s get to know each other. Tell us about your project and we&apos;ll think along with you.
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="mailto:hello@bfly.agency"
              className="rounded-full bg-gradient-to-r from-[#F98106] via-[#FA6A07] to-[#FB5207] px-10 py-4 text-base font-semibold text-[#FEFEFF] transition-transform hover:scale-105"
            >
              hello@bfly.agency
            </a>
            <a
              href="#"
              className="rounded-full border-2 border-[#1C3A13]/50 bg-[#1C3A13]/20 px-10 py-4 text-base font-semibold text-[#FEFEFF] transition-colors hover:border-[#F98106] hover:bg-[#1C3A13]/40"
            >
              Schedule a call
            </a>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-[#1C3A13]/20 dark:border-[#FEFEFF]/10 bg-[#FEFEFF] dark:bg-[#070707] py-16">
        <div className="absolute -top-20 left-0 right-0 h-32">
          <svg
            className="absolute top-0 left-0 h-full w-full"
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path d="M0 0Q360 80 720 40T1440 0V120H0Z" fill="#FEFEFF" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <a
              href="#"
              className="flex items-center gap-2 text-xl font-bold text-[#070707] dark:text-[#FEFEFF]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#1C3A13] to-[#F98106] text-sm text-[#FEFEFF]">
                B
              </span>
              BFLY
            </a>
            <div className="flex gap-10">
              <a
                href="#"
                className="rounded-full px-4 py-2 text-sm text-[#070707]/70 dark:text-[#FEFEFF]/70 transition-colors hover:bg-[#1C3A13]/10 dark:hover:bg-[#6DBA6A]/20 hover:text-[#1C3A13] dark:hover:text-[#6DBA6A]"
              >
                Privacy
              </a>
              <a
                href="#"
                className="rounded-full px-4 py-2 text-sm text-[#070707]/70 dark:text-[#FEFEFF]/70 transition-colors hover:bg-[#1C3A13]/10 dark:hover:bg-[#6DBA6A]/20 hover:text-[#1C3A13] dark:hover:text-[#6DBA6A]"
              >
                Terms
              </a>
              <a
                href="#"
                className="rounded-full px-4 py-2 text-sm text-[#070707]/70 dark:text-[#FEFEFF]/70 transition-colors hover:bg-[#1C3A13]/10 dark:hover:bg-[#6DBA6A]/20 hover:text-[#1C3A13] dark:hover:text-[#6DBA6A]"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <p className="mt-10 text-center text-sm text-[#070707]/50 dark:text-[#FEFEFF]/50">
            © {new Date().getFullYear()} BFLY — Butterfly Agency. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
