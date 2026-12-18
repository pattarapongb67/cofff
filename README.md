## Coffee Shop API Server (Lab 04)
# Coffee Shop ร้านกาแฟของ Pattarpong

author: ภัทรพงศ์ บุญสิง 67314650

### วิธีติดตั้งและรันเซิร์ฟเวอร์
```bash
cd server
npm install
npm run dev
```
เซิร์ฟเวอร์จะทำงานที่ `http://localhost:8081` 
- ดูเมนูกาแฟทั้งหมด: `GET http://localhost:8081/api/coffees`
- หรือเปิดไฟล์ `docs/coffees.http` ด้วยส่วนขยาย **REST Client** ใน VS Code แล้วกด `Send Request` เพื่อทดสอบครบทั้ง 5 Endpoint

### วิธีตรวจสอบ Type และการทดสอบอัตโนมัติ
```bash
cd server
npm run typecheck
npm test
```
- `npm run typecheck` ใช้ตรวจสอบชนิดข้อมูล TypeScript
- `npm test` ใช้รันชุดทดสอบอัตโนมัติด้วย Vitest (`server/src/test/coffees.test.ts`)