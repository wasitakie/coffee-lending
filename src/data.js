// รูปจาก Unsplash (ใช้ฟรีตาม Unsplash License) — เปลี่ยนรูปได้ที่ ID ตรงนี้
export const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`

export const IMG = {
  hero: '1501339847302-ac426a4a7cbb',
  barista: '1579265898841-79c7890d69cf',
  latteArt: '1541167760496-1628856ab772',
  interior: '1511081692775-05d0f180a065',
  reading: '1535688391459-479d308104f8',
  plants: '1761695939616-1c03087c1ce4',
  heart: '1512568400610-62da28bc8a13',
  cafeLatte: '1559001724-fbad036dbc9e',
  cappuccino: '1563311977-d285756282dc',
  croissant: '1542372147193-a7aca54189cd',
  bread: '1561974358-907b1a0839a4',
  toast: '1592144162379-8bb163062961',
}

export const NAV = [
  { id: 'about', label: 'เรื่องราว' },
  { id: 'menu', label: 'เมนู' },
  { id: 'gallery', label: 'บรรยากาศ' },
  { id: 'reviews', label: 'รีวิว' },
  { id: 'contact', label: 'ติดต่อ' },
]

export const MARQUEE = ['Single Origin', 'Roasted in-house', 'Fresh Bakery', 'Slow Bar', 'Oat & Soy Milk', 'Pet Friendly']

export const STATS = [
  { value: 12, suffix: '+', label: 'สายพันธุ์เมล็ดกาแฟ' },
  { value: 6, suffix: ' โมง', label: 'เบเกอรี่เข้าเตาทุกเช้า' },
  { value: 4800, suffix: '+', label: 'แก้วต่อเดือน' },
  { value: 4.9, suffix: '★', label: 'คะแนนจากลูกค้า', decimals: 1 },
]

export const MENU = {
  กาแฟ: [
    { name: 'Flat White', desc: 'ดับเบิลช็อตเข้มข้น นมสตรีมเนียนละเอียด', price: 85, img: IMG.cafeLatte },
    { name: 'Signature Latte', desc: 'ลาเต้ซอสคาราเมลเกลือทะเล โรยโกโก้', price: 95, img: IMG.heart },
    { name: 'Cappuccino', desc: 'ฟองนมหนานุ่ม กลิ่นช็อกโกแลตคั่วกลาง', price: 85, img: IMG.cappuccino },
    { name: 'Pour Over', desc: 'เลือกเมล็ดตามรอบคั่ว ชงสดทีละแก้ว', price: 110, img: IMG.latteArt },
  ],
  เบเกอรี่: [
    { name: 'Butter Croissant', desc: 'ชั้นแป้งกรอบ เนยฝรั่งเศสหอมละมุน', price: 75, img: IMG.croissant },
    { name: 'Sourdough Toast', desc: 'ซาวร์โดว์หมักนาน เสิร์ฟกับเนยสด', price: 90, img: IMG.toast },
    { name: 'Fruit Loaf', desc: 'ขนมปังผลไม้อบสด หอมส้มและอบเชย', price: 80, img: IMG.bread },
  ],
}

export const GALLERY = [
  { id: IMG.interior, alt: 'มุมนั่งใต้ไฟตะเกียงในคาเฟ่', span: 'tall' },
  { id: IMG.latteArt, alt: 'บาริสต้ากำลังทำลาเต้อาร์ต', span: '' },
  { id: IMG.plants, alt: 'มุมสบายประดับต้นไม้', span: '' },
  { id: IMG.reading, alt: 'ลูกค้านั่งอ่านหนังสือ', span: 'wide' },
  { id: IMG.croissant, alt: 'ครัวซองต์และลาเต้', span: '' },
]

export const REVIEWS = [
  { name: 'พิมพ์ชนก', role: 'Freelance Designer', text: 'นั่งทำงานทั้งวันได้สบายมาก กาแฟหอม เบเกอรี่อร่อย ที่นั่งมีปลั๊กครบ ชอบแสงช่วงบ่ายที่สุด' },
  { name: 'ธีรภัทร', role: 'Coffee Lover', text: 'Pour over ที่นี่คือที่สุด บาริสต้าอธิบายเมล็ดได้ละเอียดและเป็นกันเอง กลับมาทุกสัปดาห์' },
  { name: 'Anna K.', role: 'Visitor from Berlin', text: 'Best croissant I had in Bangkok. Cozy place, friendly staff, and the flat white is perfect.' },
]

export const HOURS = [
  ['จันทร์ – ศุกร์', '07:30 – 18:00'],
  ['เสาร์ – อาทิตย์', '08:00 – 20:00'],
]
