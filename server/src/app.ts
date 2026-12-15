import { Hono } from 'hono'

export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

const VALID_TYPES: CoffeeType[] = ['hot', 'iced', 'frappe']

const coffees: Coffee[] = [
  {
    id: 1,
    name: 'Hot Americano',
    price: 55,
    type: 'hot',
    description: 'ช็อตเอสเพรสโซเข้มข้นผสมน้ำร้อน',
    available: true,
  },
  {
    id: 2,
    name: 'Iced Latte',
    price: 65,
    type: 'iced',
    description: 'กาแฟเอสเพรสโซผสมนมสดเย็น',
    available: true,
  },
  {
    id: 3,
    name: 'Caramel Frappe',
    price: 80,
    type: 'frappe',
    description: 'กาแฟปั่นผสมซอสคาราเมลหอมหวาน',
    available: true,
  },
]

let nextId = 4

export const app = new Hono()
  // อ่านเมนูกาแฟทั้งหมด
  .get('/api/coffees', (c) => c.json(coffees))
  // อ่านเมนูกาแฟตาม id
  .get('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.json(coffee)
  })
  // เพิ่มเมนูกาแฟใหม่ ตอบ 201 Created
  .post('/api/coffees', async (c) => {
    const body = await c.req.json<Partial<Coffee>>()

    if (
      !body.name ||
      body.name.trim() === '' ||
      typeof body.price !== 'number' ||
      !body.type ||
      !VALID_TYPES.includes(body.type)
    ) {
      return c.json({ error: 'กรุณาส่ง name, price (ตัวเลข) และ type (hot | iced | frappe) ให้ครบถ้วน' }, 400)
    }

    const coffee: Coffee = {
      id: nextId++,
      name: body.name.trim(),
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    }

    coffees.push(coffee)
    return c.json(coffee, 201)
  })
  // แก้ไขบางฟิลด์ (PATCH)
  .patch('/api/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)

    const body = await c.req.json<Partial<Coffee>>()

    if (body.name !== undefined) coffee.name = body.name
    if (body.price !== undefined) coffee.price = body.price
    if (body.type !== undefined) coffee.type = body.type
    if (body.description !== undefined) coffee.description = body.description
    if (body.available !== undefined) coffee.available = body.available

    return c.json(coffee)
  })
  // ลบเมนูกาแฟ ตอบ 204 No Content
  .delete('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const index = coffees.findIndex((item) => item.id === id)
    if (index === -1) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)

    coffees.splice(index, 1)
    return c.body(null, 204)
  })

export type AppType = typeof app