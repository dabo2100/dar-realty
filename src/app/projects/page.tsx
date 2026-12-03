import ProjectCard from "@/components/ProjectCard";
import { Projects } from "@/Types";

export default function page() {
  return (
    <div className="w-full flex justify-center">
      <div className="container">
        <h1>Our Projects</h1>
        <div className="grid grid-cols-3 gap-4">
          {Projects.map((el) => (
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
    </div>
  );
}
