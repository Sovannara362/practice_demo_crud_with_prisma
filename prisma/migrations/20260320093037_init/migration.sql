-- CreateTable
CREATE TABLE "student_tb" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "class" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "student_tb_id_key" ON "student_tb"("id");
