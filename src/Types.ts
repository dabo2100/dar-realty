export type ProjectProps = {
  project_id: number;
  imgUrl: string;
  projectName: string;
  unitsNo: number;
  location: string;
  price: string;
};

export const Projects: ProjectProps[] = [
  {
    project_id: 1,
    projectName: "Palm Residence",
    imgUrl: "p-01.jpg",
    unitsNo: 120,
    location: "New Cairo",
    price: "4,200,000",
  },
  {
    project_id: 2,
    projectName: "Nile View Towers",
    imgUrl: "p-02.jpg",
    unitsNo: 80,
    location: "Maadi",
    price: "6,500,000",
  },
  {
    project_id: 3,
    projectName: "Green Valley",
    imgUrl: "p-03.jpg",
    unitsNo: 200,
    location: "Sheikh Zayed",
    price: "3,800,000",
  },
  {
    project_id: 4,
    projectName: "Marina Bay",
    imgUrl: "p-04.jpg",
    unitsNo: 150,
    location: "North Coast",
    price: "5,100,000",
  },
  {
    project_id: 5,
    projectName: "Capital Heights",
    imgUrl: "p-05.jpg",
    unitsNo: 300,
    location: "New Capital",
    price: "2,900,000",
  },
  {
    project_id: 6,
    projectName: "Sunset Villas",
    imgUrl: "p-06.jpg",
    unitsNo: 45,
    location: "6th of October",
    price: "8,700,000",
  },
];
