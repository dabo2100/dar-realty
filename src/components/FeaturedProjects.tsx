import { Projects } from "@/Types";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  return (
    <section className="flex justify-center">
      <div className="container py-16">
        <h1 className="text-[#0F172A] font-inter font-bold text-[30px] leading-9 mb-2">
          Featured Projects
        </h1>
        <p className="text-[#475569] font-inter mb-8">
          Three of our most requested communities.
        </p>
        <div className="grid grid-cols-3 gap-6">
          {Projects.slice(0, 3).map((el) => (
            <ProjectCard
              key={el.project_id}
              project_id={el.project_id}
              projectName={el.projectName}
              imgUrl={el.imgUrl}
              price={el.price}
              unitsNo={el.unitsNo}
              location={el.location}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
