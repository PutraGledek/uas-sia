import { PrismaClient } from '../generated'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const hash = await bcrypt.hash('admin123', 10)
  await prisma.user.createMany({
    data: [
      { name: 'Owner', email: 'owner@uasia.com', password: hash, role: 'OWNER' },
      { name: 'Manager', email: 'manager@uasia.com', password: hash, role: 'MANAGER' },
      { name: 'Operator', email: 'op@uasia.com', password: hash, role: 'OPERATIONAL' }
    ],
    skipDuplicates: true,
  })
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e)
    prisma.$disconnect()
  })