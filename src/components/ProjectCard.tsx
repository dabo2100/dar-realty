import { type ProjectProps } from "@/Types";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({
  project_id,
  imgUrl,
  projectName,
  unitsNo,
  location,
  price,
}: ProjectProps) {
  return (
    <Link
      href={`/projects/${project_id}`}
      className="flex flex-col border border-[#E2E8F0] rounded-xl "
    >
      <img
        className="w-full h-45 mb-4 object-cover rounded-t-xl"
        src={imgUrl}
        alt={projectName}
      />
      <div className="p-4 flex flex-col">
        <h1 className="text-[#0F172A] font-inter font-semibold text-[20px] mb-2">
          {projectName}
        </h1>
        <p className="text-[#475569] text-[14px] mb-2">
          {location} . {unitsNo} Units
        </p>
        <p className="text-[#047857] text-[14px] font-semibold">
          From EGP {price}
        </p>
      </div>
    </Link>
  );
}
