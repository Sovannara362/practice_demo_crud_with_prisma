import { prisma } from "@/app/lib/prisma"
import { NextResponse } from "next/server"

export async function GET(res){
  const {searchParams} = new URL(res.url)
  const name = await searchParams.get("name")

  const students = await prisma.student.findMany({
    where:{
      name:{
        contains: name,
        mode:"insensitive"
      }
    }
  })

  return NextResponse.json({
    status:200,
    message: "Get Searched Student",
    payload: students
  })
}

export async function POST(request){
  const body = await request.json();
  const newStudent = await prisma.student.create({
    data:{
      name: body.name,
      gender:body.gender,
      email:body.email,
      class:body.class
    }
  })

  return NextResponse.json({
    status:201,
    message:"Created student Successfully",
    payload:newStudent
  })
}