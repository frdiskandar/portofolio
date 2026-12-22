import { useEffect } from "react";
import { getProjects } from "../constants/data";
import { translations } from "../constants/translations";
import { useLanguage } from "../context/language";
import ProjectCard from "../components/ProjectCard";

const PortofolioPage = () => {
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const projects = getProjects(lang);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = t.pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, [t.pageTitle]);

  return (
    <section className="c-space section-spacing cv-auto pb-24">
      <h1 className="text-heading">{t.pageHeading}</h1>
      <p className="subtext mt-3 max-w-2xl">{t.pageSubtext}</p>
      <div className="bg-linear-to-r from-transparent via-neutral-700 to-transparent mt-8 h-px w-full" />
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default PortofolioPage;
