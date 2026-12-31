import { publicPath } from "@/lib/publicPath";
import AnimatedName from "@/components/AnimatedName";
import Footer from "@/components/Footer";
import HomeShell from "@/components/HomeShell";
import ProjectsSection from "@/components/ProjectsSection";
import QuotesLastSection from "@/components/QuotesLastSection";
import QuotesSection from "@/components/QuotesSection";
import SkillsSection from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <HomeShell>
      <section id="about" className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-12 lg:py-36">
        <p className="font-social text-sm uppercase tracking-widest text-cinnabar">Pune, Maharashtra / India</p>
        <AnimatedName />
        <p className="max-w-4xl text-2xl leading-snug sm:text-4xl">I’m a final-year Computer Science student with a passion for web development and user interface design. I enjoy turning ideas into responsive websites, paying close attention to typography, motion and how easily people can find their way around.</p>
        <div className="mt-14 grid gap-9 border-t border-ink/30 pt-8 leading-relaxed md:grid-cols-2">
          <div><h2 className="mb-3 font-hand text-4xl text-cobalt">Education</h2>
          <p><b>BE in Computer Science · 2024–2027</b><br/>D. Y. Patil Technical Campus, Talegaon Dabhade · SGPA 8.86</p>
          <p className="mt-3"><b>Diploma in Computer Engineering · 2022–2024</b><br/>Government Polytechnic, Pen · 81%</p></div>
          <div><h2 className="mb-3 font-hand text-4xl text-cobalt">Training &amp; achievements</h2>
          <p>Java Full Stack Development · Infosys Springboard<br/>MERN Stack Web Development · Apna College<br/>Industrial Training Program · Anudip Foundation<br/>Intercollege Hackathon Semifinalist</p></div>
        </div>
        <div className="mt-10 flex flex-wrap gap-6 font-social text-sm uppercase underline underline-offset-4">
          <a href={publicPath("/Jayesh-Gujar-Resume.pdf")} target="_blank" rel="noopener">View résumé ↗</a>
          <a href="mailto:gujarj327@gmail.com">gujarj327@gmail.com</a>
        </div>
      </section>
      <QuotesSection />
      <ProjectsSection />
      <SkillsSection />
      <QuotesLastSection />
      <Footer />
    </HomeShell>
  );
}
