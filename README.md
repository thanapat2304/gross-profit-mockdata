# Gross Profit System

ระบบวิเคราะห์และติดตาม **กำไรขั้นต้น (Gross Profit)** สำหรับฝ่ายบริหาร โดยเฉพาะ **COO** และผู้บริหารระดับสูง เพื่อใช้ตัดสินใจเชิงธุรกิจจากมุมมองยอดขาย ต้นทุน กำไร และ Margin แบบ real-time ใกล้เคียง

---

## วัตถุประสงค์

| หัวข้อ | รายละเอียด |
|--------|-------------|
| **ปัญหาที่แก้** | ข้อมูลยอดขาย–ต้นทุน–กำไรกระจายอยู่ในหลายระบบ ดึงรายงานช้า และยากต่อการมองภาพรวม |
| **เป้าหมาย** | รวมศูนย์ข้อมูลกำไรขั้นต้นในหน้าจอเดียว แยกมุมมองลูกค้า สินค้า แบรนด์ และภูมิภาค |
| **ผู้ใช้หลัก** | COO, ผู้บริหาร, ทีมวางแผน และผู้ที่ต้องติดตาม KPI ยอดขาย/กำไร |

### ตัวชี้วัดหลักที่ระบบนำเสนอ

- **Sales (AMTs)** — ยอดขาย
- **Cost** — ต้นทุน
- **Profit** — กำไรขั้นต้น
- **Margin %** — กำไร ÷ ยอดขาย × 100
- **YoY / QoQ Growth** — การเติบโตเทียบปีก่อน / ไตรมาสก่อน
- **Target vs Actual** — เป้าหมายเทียบผลงานจริง

---

## สถาปัตยกรรมระบบ

```mermaid
flowchart LR
    subgraph Source["แหล่งข้อมูลต้นทาง"]
        ERP["ERP / SQL Server\n(ข้อมูลขายจริง)"]
    end

    subgraph ETL["ETL Layer (Python)"]
        PY1["main_cust_sale.py\nลูกค้า & ยอดขาย"]
        PY2["main_product.py\nสินค้า & แบรนด์"]
        PY3["scriptAlert\nแจ้งเตือนสต็อก"]
    end

    subgraph Storage["Data Warehouse"]
        PG[("PostgreSQL\ngross-profit")]
    end

    subgraph API["API Layer (Golang)"]
        GO["Gin REST API\n:8094"]
    end

    subgraph UI["Presentation Layer"]
        FE["React Dashboard\n(Frontend / Mockup)"]
    end

    ERP --> PY1
    ERP --> PY2
    PY1 --> PG
    PY2 --> PG
    PG --> GO
    GO --> FE
```

### หลักการออกแบบ

1. **แยกชั้นข้อมูลชัดเจน** — ETL ดึงจาก ERP มาเก็บใน PostgreSQL ที่ปรับให้เหมาะกับการ query รายงาน
2. **API อ่านอย่างเดียว** — Backend (Golang) อ่านจาก PostgreSQL แล้วส่ง JSON ให้ Frontend
3. **ความเสถียรของข้อมูล** — ETL รันเป็น batch พร้อม logging, retry เมื่อ deadlock และ aggregate ล่วงหน้าเก็บในตารางสรุป
4. **ไม่กระทบระบบต้นทาง** — อ่านจาก SQL Server (ERP) ผ่าน ETL เท่านั้น ไม่ให้ Dashboard query ตรง ERP

---

## Tech Stack

| ชั้น | เทคโนโลยี | หมายเหตุ |
|------|-----------|----------|
| **Frontend** | React 18, MUI, Chart.js | Dashboard แสดงกราฟและตาราง |
| **Backend** | Golang, Gin Framework | REST API port `8094` |
| **Database** | PostgreSQL | ฐานข้อมูลหลักของรายงาน (`gross-profit`) |
| **Source DB** | Microsoft SQL Server | แหล่งข้อมูล ERP ดิบ |
| **ETL** | Python 3, pandas | ดึง แปลง โหลด และคำนวณ aggregate |
| **Deploy** | Docker / docker-compose | รองรับ container สำหรับ backend |

---

## โครงสร้างโปรเจกต์

```
Gross-Profit/
├── 0.0.1/                          # ระบบ Production
│   ├── backend/                    # Golang API
│   │   ├── main.go
│   │   ├── database/               # PostgreSQL + SQL Server connection
│   │   └── handlers/               # API handlers
│   ├── frontend/                   # React UI (เชื่อม API จริง)
│   ├── postgresql/                 # DDL สร้างตาราง gp_*
│   ├── query/                      # SQL สำหรับ aggregate / รายงาน
│   └── scripts/
│       ├── scriptGetData/          # ETL หลัก
│       │   ├── main_cust_sale.py   # ลูกค้า, ยอดขาย, สาขา, ไตรมาส ฯลฯ
│       │   └── main_product.py     # สินค้า, แบรนด์
│       └── scriptAlert/            # สคริปต์แจ้งเตือน
│
└── mockup/                         # UI Prototype (Mock Data)
    ├── src/
    │   ├── layouts/                # หน้า Dashboard & Report
    │   └── mock/                   # ข้อมูลจำลอง (ไม่ต้องมี Backend)
    └── public/
```

---

## Frontend — หน้าจอในระบบ

ระบบมี **4 หน้าหลัก** แบ่งเป็น 2 กลุ่ม:

### Dashboards

| หน้า | Route | รายละเอียด |
|------|-------|-------------|
| **Sales & Customer** | `/dashboards/sales-customer` | ภาพรวมยอดขาย–กำไร, Top Customer, แผนที่สาขาไทย, ประเภทลูกค้า, ไตรมาส, YoY |
| **Product & Brand** | `/dashboards/product-brand` | KPI สินค้า/แบรนด์, Top Product, Top Brand, ประเภทลูกค้าตามมุมสินค้า |

### Reports (Analyze)

| หน้า | Route | รายละเอียด |
|------|-------|-------------|
| **Tracking Customer** | `/report/by-customer` | สรุปลูกค้ารายราย เปรียบเทียบปีปัจจุบัน vs ปีก่อน, drill-down รายสินค้า, Export Excel |
| **Tracking Product** | `/report/by-product` | สรุปสินค้า/แบรนด์ Top 100, drill-down ลูกค้าที่ซื้อสินค้านั้น |

### องค์ประกอบสำคัญบน Dashboard (Sales & Customer)

- Sales Summary (Day / Month / Year)
- Monthly & Yearly Target
- Year-to-Date (Sales / Profit)
- Total Revenue Chart (Sales / Profit / Margin % รายเดือน 3 ปี)
- Quarterly Summary & Quarter Bar Chart
- YoY Sales Growth
- Top Customer Table + รายการสินค้าต่อลูกค้า
- Thailand Map — ยอดตามสาขา/จังหวัด
- Customer Type Chart — ยอดตามประเภทลูกค้าปลายทาง

---

## Backend API (Golang)

Base URL: `http://<host>:8094`

| Endpoint | คำอธิบาย |
|----------|----------|
| `GET /api/sales-summary` | สรุปยอดขาย วัน / เดือน / ปี |
| `GET /api/target?period=monthly\|yearly` | เป้ายอดขาย |
| `GET /api/total-revenue` | ยอดรายเดือน เปรียบเทียบ 3 ปี |
| `GET /api/year-to-date` | ยอดสะสมตั้งแต่ต้นปี |
| `GET /api/yoy-sales-growth` | การเติบโตเทียบปีก่อน |
| `GET /api/quarter` | สรุปรายไตรมาส |
| `GET /api/top-customers?mode=all` | Top ลูกค้า (เรียงยอดขาย / กำไร) |
| `GET /api/customer-products?custno=` | สินค้าที่ลูกค้าซื้อ |
| `GET /api/cust-type` | ยอดตามประเภทลูกค้า |
| `GET /api/branch` | ยอดตามสาขา / จังหวัด |
| `GET /api/top-products?mode=all` | Top สินค้า (Dashboard) |
| `GET /api/top-product?mode=all` | Top สินค้า (Report) |
| `GET /api/top-brand?mode=all` | Top แบรนด์ |
| `GET /api/brand-products?brand=` | สินค้าในแบรนด์ |
| `GET /api/product-customers?matno=` | ลูกค้าที่ซื้อสินค้า |
| `GET /api/by-customer-summary` | สรุปลูกค้าทั้งหมด (Report) |
| `GET /api/by-customer?custno=` | รายละเอียดสินค้าต่อลูกค้า เปรียบเทียบ 2 ปี |
| `GET /api/dropdown-customers` | รายชื่อลูกค้าสำหรับ filter |

---

## PostgreSQL — ตารางหลัก

ตารางใช้ prefix `gp_` (Gross Profit)

| ตาราง | หน้าที่ |
|-------|---------|
| `gp_raw_data` | ข้อมูลธุรกรรมดิบหลัง ETL (ลูกค้า, สินค้า, ยอด, ต้นทุน) |
| `gp_raw_data_late_year` | ข้อมูลปีก่อนสำหรับเปรียบเทียบ |
| `gp_sales_summary` | สรุปยอด Day / Month / Year |
| `gp_target_monthly` | เป้ายอดขาย |
| `gp_year_to_date` | ยอดสะสม YTD |
| `gp_total_revenue` | ยอดรายเดือน + margin |
| `gp_yoy_sales_growth` | YoY growth |
| `gp_quarter` | ยอดรายไตรมาส |
| `gp_top_customer_amts` / `gp_top_customer_profit` | Top ลูกค้า |
| `gp_top_product_amts` / `gp_top_product_profit` | Top สินค้า |
| `gp_top_brand` | Top แบรนด์ |
| `gp_cust_type` | ยอดตามประเภทลูกค้า |
| `gp_branch` | ยอดตามสาขา |
| `gp_by_customer` | สรุปรายลูกค้า (Report) |
| `gp_dropdown_customer` | รายชื่อลูกค้า filter |

DDL อยู่ในโฟลเดอร์ `0.0.1/postgresql/`

---

## ETL (Python)

### `scriptGetData/main_cust_sale.py`

- ดึงข้อมูลขายจาก **SQL Server (ERP)** เช่น `INQ_SALEREPORT_RAWDATA_GTAP_NEW`
- โหลดลง `gp_raw_data` และตาราง aggregate ที่เกี่ยวข้อง
- คำนวณสรุป: ยอดรายเดือน, YTD, ไตรมาส, Top Customer, สาขา, ประเภทลูกค้า
- รองรับ **retry อัตโนมัติ** เมื่อพบ deadlock จาก SQL Server
- บันทึก log ที่ `scripts/scriptGetData/logs/`

### `scriptGetData/main_product.py`

- ประมวลผลมุมมอง **สินค้าและแบรนด์**
- อัปเดตตาราง Top Product / Top Brand

### `scriptAlert/`

- สคริปต์แจ้งเตือน (เช่น stock alert) แยกจาก ETL หลัก

### เหตุผลที่ใช้ ETL แทน query ตรง ERP

| ข้อดี | รายละเอียด |
|-------|-------------|
| **เสถียรภาพ** | Dashboard อ่านจาก PostgreSQL ที่ optimize แล้ว ไม่โหลด ERP ตอน peak |
| **ความเร็ว** | ข้อมูล aggregate ล่วงหน้า API ตอบเร็ว |
| **ความถูกต้อง** | Logic คำนวณกำไร/Margin อยู่ที่เดียวใน ETL |
| **ตรวจสอบได้** | มี log ทุกรอบรัน ย้อนดูปัญหาได้ |

---

## Data Flow (ขั้นตอนการทำงาน)

```
1. ERP (SQL Server)
      ↓  ดึงข้อมูลขาย/ต้นทุน (รายวัน / ตาม schedule)
2. Python ETL
      ↓  ทำความสะอาด + คำนวณ aggregate
3. PostgreSQL (gp_* tables)
      ↓  เก็บข้อมูลพร้อม query
4. Golang API (:8094)
      ↓  REST JSON
5. React Dashboard
      ↓  แสดงกราฟ / ตาราง / Export
6. COO & ผู้บริหาร
      ↓  ตัดสินใจเชิงกลยุทธ์
```

---

## การรันระบบ

### Backend (Golang)

```bash
cd 0.0.1/backend
go run main.go
# หรือใช้ Docker
docker compose up
```

Environment variables สำคัญ:

| ตัวแปร | คำอธิบาย |
|--------|----------|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | PostgreSQL |
| `MSSQL_HOST`, `MSSQL_USER`, `MSSQL_PASSWORD`, `MSSQL_DATABASE` | SQL Server (ERP) |

### Frontend (Production)

```bash
cd 0.0.1/frontend
npm install
npm start
```

### Mockup (Prototype — ไม่ต้องมี Backend)

```bash
cd mockup
npm install
npm run dev
```

Mockup ใช้ข้อมูลจาก `mockup/src/mock/data.js` สำหรับ demo UI โดยไม่ต้องเชื่อม API

### ETL

```bash
cd 0.0.1/scripts/scriptGetData
python main_cust_sale.py
python main_product.py
```

> แนะนำตั้ง **cron job** หรือ task scheduler ให้รัน ETL ตามช่วงเวลาที่ตกลง (เช่น ทุกวัน 06:00)

---

## กลุ่มผู้ใช้และประโยชน์

| ผู้ใช้ | สิ่งที่ได้จากระบบ |
|--------|-------------------|
| **COO** | ภาพรวมกำไรขั้นต้นทั้งองค์กร YoY, ไตรมาส, เป้า vs จริง |
| **ผู้บริหาร** | Top Customer / Product / Brand, แยกสาขาและประเภทลูกค้า |
| **ทีมวางแผน** | Drill-down รายลูกค้า–รายสินค้า, Export Excel สำหรับวิเคราะห์ต่อ |
| **IT / Data** | ETL แยกชั้น, log ตรวจสอบ, API ชัดเจน |

---

## Mockup vs Production

| รายการ | `mockup/` | `0.0.1/` |
|--------|-----------|----------|
| ข้อมูล | Mock ใน `src/mock/` | PostgreSQL จริง |
| Backend | ไม่ต้องใช้ | Golang `:8094` |
| วัตถุประสงค์ | Demo UI / ทดสอบ UX | ใช้งานจริง |
| ETL | ไม่เกี่ยวข้อง | Python รันเป็น schedule |

---

## แผนพัฒนาต่อ (แนะนำ)

- [ ] เชื่อม Mockup กลับไปใช้ API จริงเมื่อพร้อม deploy
- [ ] เพิ่ม Authentication / Role-based access
- [ ] ตั้ง monitoring ETL (แจ้งเตือนเมื่อ job ล้ม)
- [ ] เพิ่ม data freshness indicator บน Dashboard (เช่น "อัปเดตล่าสุด 06:15 น.")

---

## สรุป

**Gross Profit System** คือแพลตฟอร์มดูกำไรขั้นต้นแบบรวมศูนย์ ประกอบด้วย:

- **Python ETL** — ดึงและสรุปข้อมูลจาก ERP ให้เสถียร
- **PostgreSQL** — เก็บข้อมูลพร้อมรายงาน
- **Golang API** — ให้บริการข้อมูลแก่ Frontend
- **React Dashboard** — แสดงผลสำหรับ COO และผู้บริหาร

ออกแบบให้ผู้บริหารเห็นภาพกำไรขั้นต้นได้รวดเร็ว แม่นยำ และไม่กระทบระบบต้นทาง
