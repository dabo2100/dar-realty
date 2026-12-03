import Image from "next/image";
import imgUrl from "../assets/Generated icon.svg";
import Link from "next/link";

export default function MainHeader() {
  const linkStyle = "font-meduim font-inter";
  return (
    <div className="w-full py-5 flex justify-center">
      <div className="container flex justify-between">
        <Link href={"/"} className="flex items-center gap-2">
          <Image width={40} height={40} alt="Logo" src={imgUrl} />
          <p className="font-inter font-semibold text-[20px]">Dar Realty</p>
        </Link>
        <nav className="font-inter flex gap-8">
          <Link className={linkStyle} href={"/"}>
            Home
          </Link>
          <Link className={linkStyle} href={"/about"}>
            About
          </Link>
          <Link className={linkStyle} href={"/projects"}>
            Projects
          </Link>
          <Link className={linkStyle} href={"/contact"}>
            Contact
          </Link>
        </nav>
      </div>
    </div>
  );
}
