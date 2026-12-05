# Mellow Brew — Cafe Landing Page

React + Vite + Framer Motion, จัดการแพ็กเกจด้วย pnpm, รูปจาก Unsplash

## รันในเครื่อง
```bash
pnpm install
pnpm dev
```

## Deploy ขึ้น GitHub Pages
1. สร้าง repo บน GitHub แล้ว push โค้ดขึ้นสาขา `main`
2. ไปที่ **Settings → Pages → Source** เลือก **GitHub Actions**
3. Push ครั้งถัดไป workflow `.github/workflows/deploy.yml` จะ build และ deploy ให้เอง
4. เว็บอยู่ที่ `https://<username>.github.io/<repo>/`

(`base: './'` ใน `vite.config.js` ทำให้ใช้ได้ทุกชื่อ repo)

## แก้ไขเนื้อหา
- ข้อความ เมนู ราคา รีวิว เวลาเปิด และ ID รูป: `src/data.js`
- สี/ฟอนต์: ตัวแปร `:root` ใน `src/styles.css`
- เปลี่ยนรูป: แทนที่ ID ใน `IMG` ด้วย ID จาก URL `images.unsplash.com/photo-<ID>`
