# Storeify - Modern E-Commerce Platform

Storeify is a premium, full-stack e-commerce marketplace designed with a sleek, modern aesthetic and high-performance architecture. Originally evolved from a mobile-specific store, it now supports a diverse range of product categories including Laptops, Audio, Smart Home, Apparel, and more.

## ✨ Key Features

- **Modern Glassmorphic UI**: A stunning, responsive interface built with Framer Motion, Tailwind CSS, and Lucide icons.
- **Dynamic Product Catalog**: Browse products with real-time filtering by category, brand, and price.
- **Advanced Cart System**: Seamlessly manage selections with real-time quantity updates and persistent storage.
- **Secure Authentication**: JWT-based security with clear separation between User and Administrator roles.
- **Order Management**: Comprehensive order tracking for users and a dedicated dashboard for administrators to manage fulfillment.
- **Automated Data Seeding**: Ready-to-use platform with diverse product categories and default accounts out of the box.

## 🚀 Technology Stack

### Frontend
- **React (Vite)**: Core framework for a fast, responsive SPA.
- **Tailwind CSS**: Utility-first styling for premium design aesthetics.
- **Framer Motion**: Smooth, high-fidelity micro-interactions and animations.
- **Lucide React**: Beautiful, consistent iconography.
- **Axios**: Promised-based HTTP client for API communication.

### Backend
- **Spring Boot 3.2.2**: Robust Java-based framework for enterprise-grade performance.
- **Spring Security**: Industry-standard security with JWT (JSON Web Tokens).
- **Spring Data JPA**: Efficient data persistence and abstraction.
- **MySQL**: Reliable relational database for structured data management.
- **Jackson**: High-performance JSON processing.

## 🛠️ Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL Server

### Backend Setup
1. Navigate to the `backend` directory.
2. Update `src/main/resources/application.properties` with your MySQL credentials.
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```

### Default Credentials
- **Admin**: `admin` / `admin123`
- **User**: `user` / `user123`

## 📸 Design Philosophy
Storeify prioritizes "Visual Excellence" and "Dynamic Interaction." Every transition is tuned for a premium feel, avoiding generic browser defaults in favor of a curated, harmonious design system.
