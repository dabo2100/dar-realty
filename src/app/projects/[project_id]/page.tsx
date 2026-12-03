import { Projects } from "@/Types";
export default async function ProjectDetails({ params }: any) {
  const { project_id } = await params;
  let project = Projects.find((el) => el.project_id == project_id);
  console.log(project);

  return (
    <div>
      <h1>Project Name : {project?.projectName}</h1>
      <img src={`/${project?.imgUrl}`} />
    </div>
  );
}
