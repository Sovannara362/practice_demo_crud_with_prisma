import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(_, { params }) {
  const { id } = await params;
  const student = await prisma.student.findUnique({
    where: {
      id: +id,
    }
  })

  return NextResponse.json({
    status: 200,
    message: `Get Student with ID ${id} Successfully`,
    payload: student
  })
}

export async function PUT(request, { params }) {
  const body = await request.json()
  const { id } = await params;

  const udpateStudent = await prisma.student.update({
    where: {
      id: +id
    },
    data: {
      name: body.name,
      gender: body.gender,
      email: body.email,
      class: body.class
    }
  })

  return NextResponse.json({
    status: 200,
    message: `Updated Student ID ${id} successfully`,
    payload: udpateStudent
  })
}

export async function DELETE(_,{params}){
  const {id} = await params;
  await prisma.student.delete({
    where:{
      id: +id,
    }
  })

  return NextResponse.json({
    status:200,
    message:`Delete Student with ID ${id} successfully`
  })
}