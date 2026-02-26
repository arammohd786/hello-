# 🍕 RetailOrder — Full-Stack Ordering Website

A full-stack Java + React ordering platform for Pizza, Cold Drinks & Breads with JWT authentication, role-based access control, and automatic inventory management.

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 17 + Spring Boot 3.2 |
| Security | Spring Security + JWT (JJWT) |
| Database | MySQL 8 |
| ORM | Spring Data JPA / Hibernate |
| API Docs | Swagger (SpringDoc OpenAPI 3) |
| Frontend | React 18 (Vite) + React Router v6 |
| UI | Custom CSS Design System |
| HTTP Client | Axios |

---

## 📋 API Endpoints

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |

### Products
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/products` | Public |
| GET | `/api/products?categoryId=1` | Public |
| GET | `/api/products/{id}` | Public |
| GET | `/api/categories` | Public |

### Cart
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/cart` | Authenticated |
| POST | `/api/cart/add` | Authenticated |
| DELETE | `/api/cart/remove/{itemId}` | Authenticated |

### Orders
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/orders/place` | Authenticated |
| GET | `/api/orders/my` | Authenticated |
| POST | `/api/orders/reorder/{orderId}` | Authenticated |

### Admin
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/admin/products` | Admin |
| PUT | `/api/admin/products/{id}` | Admin |
| DELETE | `/api/admin/products/{id}` | Admin |
| GET | `/api/admin/products/low-stock` | Admin |
| GET | `/api/admin/orders` | Admin |
| PUT | `/api/admin/orders/{id}/status?status=CONFIRMED` | Admin |

---

## 🚀 How to Run

### Prerequisites
- Java 17+
- Maven 3.9+
- MySQL 8+
- Node.js 18+

### 1. Database Setup

```sql
CREATE DATABASE retail_db;
```

### 2. Backend Setup

```bash
cd backend

# Update MySQL credentials in:
# src/main/resources/application.properties
# spring.datasource.username=root
# spring.datasource.password=your_password

mvn spring-boot:run
```

Backend starts at **http://localhost:8080**  
Swagger UI: **http://localhost:8080/swagger-ui.html**

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend starts at **http://localhost:5173**

---

## ✨ Features

- 🔐 **JWT Authentication** — Register, login, secure token-based sessions
- 👤 **Role-Based Access** — `ROLE_USER` and `ROLE_ADMIN`
- 🛒 **Cart Management** — Add, view, remove items; persistent per user
- 📦 **Order Management** — Place orders, view history, one-click reorder
- 🏷️ **Coupon Codes** — Percentage discounts at checkout
- 🎯 **Loyalty Points** — Earn 10 points per order
- 📊 **Auto Inventory** — Stock auto-deducted on order placement
- ⚠️ **Low-Stock Alerts** — Admin dashboard shows products with ≤5 units
- 📖 **Swagger UI** — Full API documentation and testing

---

## 🏗️ Project Structure

```
retail-ordering/
├── backend/
│   └── src/main/java/com/retailorder/
│       ├── config/          # JWT, Security, CORS
│       ├── controller/      # REST controllers
│       ├── dto/             # Request/Response DTOs
│       ├── entity/          # JPA entities
│       ├── exception/       # Global error handler
│       ├── repository/      # Spring Data repos
│       └── service/         # Business logic
│
├── frontend/
│   └── src/
│       ├── api/             # Axios instance + API calls
│       ├── components/      # Navbar
│       ├── context/         # AuthContext (JWT)
│       ├── pages/           # All page components
│       └── routes/          # ProtectedRoute
│
└── README.md
```

---

## 🛡️ Security

- **Passwords** hashed with BCrypt
- **JWT** signed with HMAC-SHA256, 24h expiry
- All cart / order routes require valid JWT
- Admin routes (`/api/admin/**`) require `ROLE_ADMIN`
- CORS configured for `localhost:5173` and `localhost:3000`
