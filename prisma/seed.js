import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const students = [
  {
    name: "Sokha Mean",
    gender: "Male",
    email: "sokha.mean@example.com",
    class:"PP"
  },
  {
    name: "Dara Chan",
    gender:"Male",
    email: "dara.chan@example.com",
    class: "SR"
  },
  {
    name: "Bopha Roth",
    gender: "Female",
    email: "bopha.roth@example.com",
    class:"PVH"
  },
  {
    name: "Vicheka Sam",
    gender: "Male",
    email: "vicheka.sam@example.com",
    class:"PP"
  },
];

export async function addStudents(){
  for(const stu of students){
    await prisma.student.create({
      data:{
        name: stu.name,
        gender:stu.gender,
        email: stu.email,
        class:stu.class
      }
    })
  }
}
addStudents()