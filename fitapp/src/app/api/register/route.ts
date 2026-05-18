import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { name, email, password, role } = await req.json();

  if (!name || !email || !password || !role) {
    return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
  }

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    return NextResponse.json({ error: "El email ya está registrado" }, { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
      role,
    },
  });

  if (role === "GYM") {
    await prisma.gym.create({
      data: { userId: user.id, gymName: name },
    });
  } else if (role === "TRAINER") {
    await prisma.trainer.create({
      data: { userId: user.id },
    });
  } else if (role === "STUDENT") {
    await prisma.student.create({
      data: { userId: user.id },
    });
  }

  return NextResponse.json({ message: "Usuario creado exitosamente" });
}
