# Portfolio redesign spec (รอบ 2)

แหล่งหลัก: `DESIGN.md` (tokens, สี, ฟอนต์, รูปทรง) และหน้า notion.com (โครงหน้า, จังหวะ section)
แหล่งเสริม: ui.shadcn.com (หน้าตา component เล็กๆ เช่น tabs, badge, item row, table, carousel)
ฐานเนื้อหา: section ของเว็บเดิม ข้อความทั้งหมดมาจาก `data/portfolio.sql` และข้อความที่เจ้าของให้มา ไม่แต่งเพิ่ม

## หลักการ
- **พื้นและการ์ด:** พื้นหน้าเป็น `#f6f5f4` การ์ดเป็นสีขาว ขอบ 1px `rgba(0,0,0,.08)` มุม 12px ไม่มีเงา ยกเว้น mockup กับ navbar
- **ปุ่มสีฟ้า:** `#0075de` ใช้กับปุ่มหลักได้ปุ่มเดียวต่อหน้าจอ ปุ่มอื่นเป็น ghost หรือ text
- **สี accent:** เหลือง ส้มแดง ฟ้า น้ำเงินเข้ม ใช้เป็นพื้นของแผงเท่านั้น ไม่ใช้กับตัวหนังสือ
- **ตัวหนังสือ:** หัวข้อเป็น sans ขนาดใหญ่ letter-spacing ติดลบ ส่วน serif ใช้กับประโยคเปิด section อย่างเดียว
- **ตัวหนังสือรอง:** ไล่ระดับด้วยความโปร่งของสีดำ (100 / 60 / 40) ไม่เพิ่มสีเทาใหม่
- **ภาพหลักของหน้า:** แบบเดียวกับ notion.com คือหน้าจอ "workspace" ที่ทำจากข้อมูลจริงของเรา ใช้แทน screenshot ซึ่งเราไม่มี
- **Motion:** hover 200ms ease ส่วนเด้งแบบ spring ใช้กับวงกลมใน hero อย่างเดียว เคารพ `prefers-reduced-motion`

## หน้า Home

| # | Section | เดิม | ใหม่ | ข้อมูลที่ใช้ |
|---|---|---|---|---|
| 1 | Navbar | Home, About me, Resume | sticky สูง 64px เมนูอยู่กลาง ปุ่ม Resume (ฟ้า) อยู่ขวา | `profile.resume_href` |
| 2 | Hero | ประโยคยาว + filter chips | หัวข้อ 2 บรรทัด + ประโยคเปิด serif + ปุ่ม 2 ปุ่ม แบบ notion.com | ข้อความ hero ของเจ้าของ |
| 3 | Workspace mockup | ไม่มี (เดิมเป็น filter chips) | หน้าต่างแอป มี sidebar และ tabs Projects / Experience / Competitions สลับเป็นตาราง (shadcn table + badge) ทำหน้าที่สารบัญของทั้งเว็บ | project, experience, event |
| 4 | Proof strip | ตัวเลขกระจายอยู่ในการ์ด | 3 คอลัมน์ ตัวเลขใหญ่ + label แบบแถว "Bring all your context together" | `project_stat`, `experience.stat_*` |
| 5 | Projects | การ์ด bento | feature block ซ้ายขวาสลับกัน มีแผงสี accent ข้างใน แสดงตัวเลขหรือ flow แบบ kanban | project, project_stat, project_flow_step, project_tech, project_link |
| 6 | Experience | pull quote | การ์ดน้ำเงินเข้มใบเดียว (dark island) | experience |
| 7 | Competitions | results board | การ์ดขาวใบเดียวเรียงเป็น item row แบบ shadcn: วันที่, ชื่อ, ผล (badge), ลิงก์ certificate | event (kind = Competition), event_link |
| 8 | Learning | seminar, article, sticky notes | carousel เลื่อนแนวนอนพร้อมปุ่มลูกศร แบบ "How they work": การ์ด seminar มีรูป และ note card | event (Seminar), note, post |
| 9 | Closing CTA | อยู่หน้า About | ประโยคใหญ่ตรงกลาง + ปุ่ม email (ghost) แบบ "Join the new way of working." | ข้อความ "Looking for a fullstack or backend internship in 2027." |
| 10 | Footer | © + design system | © + updated + ลิงก์ GitHub / LinkedIn / Fastwork | profile, link |

## หน้า About me

| # | Section | เดิม | ใหม่ |
|---|---|---|---|
| 1 | Hero | ลากรูปได้ | หัวข้อ "Fullstack developer. Startup co-founder. Teaching assistant." + รูป 5 รูปเรียงเป็นแถว มุม 12px สูงไม่เท่ากัน |
| 2 | Who I am | 2 หัวข้อ + ย่อหน้า | การ์ดขาว 2 ใบ ข้อความเดิม |
| 3 | How I work | ตัวหนังสือค่อยๆ เข้ม | แผงสี 2 ช่อง (เหลือง, น้ำเงินเข้ม) |
| 4 | Outside of code | tile ลายมือ | 3 ช่องสี Investing / Football / Games |
| 5 | Toolbox | list | แบ่งกลุ่มด้วยเส้นบาง แต่ละกลุ่มเป็น badge |
| 6 | Certificates | ticket | item row แบบ shadcn: ชื่อ, ผู้ออก, เดือน, ลูกศร |
| 7 | Contact | การ์ดดำ | การ์ดน้ำเงินเข้ม + email copy + ลิงก์ |

## ข้อความที่ต้องให้เจ้าของยืนยัน
1. หัว hero บรรทัดแรก: "Hi, I'm Borworn." ส่วนบรรทัดสองคือ "I build web apps and REST APIs." ซึ่งย่อมาจากประโยคของเจ้าของ
2. บทความ second-brain ยังเป็น draft จึงไม่แสดงใน carousel ตอน build
