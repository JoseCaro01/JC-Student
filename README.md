# 🎓 JC Student (Frontend)

**JC Student** is the **frontend** application built with **Angular** to manage students, courses, assignments, and academic projects.  
It serves as the visual interface of the **JC-Student** ecosystem, consuming the RESTful API developed in **Spring Boot**.

---

## ✨ Features

- **Complete student and course management:** Full CRUD operations with dynamic forms and reactive validations.  
- **Assignments and projects management:** Create, edit, evaluate, and list with direct API integration.  
- **Qualitative evaluation:** Grading using defined levels (INSUFFICIENT, GOOD, EXCELLENT, etc.).  
- **Detailed assessments:** Interface to evaluate projects based on technical criteria (CRUD, security, testing, deployment, documentation).  
- **JWT Authentication:** Secure login with tokens provided by the API.  
- **Modern and Responsive UI:** Intuitive interface with modular components and adaptive design.  
- **Visual feedback:** Skeletons, modals, progress indicators, and friendly error handling.  
- **Clean architecture:** Modular structure based on **Clean Architecture** and **Domain-Driven Design (DDD)**.  
- **Integration with the JC-Student API:** Communication via HTTP services and interceptors.

---

## 🛠️ Tech Stack

- **Angular 18+**
- **TypeScript**
- **RxJS**
- **Angular Router**
- **Angular Reactive Forms**
- **SCSS / Tailwind**
- **JWT Authentication**
- **Clean Architecture / DDD**
- **Jasmine + Karma** (Testing)

---

## 📂 Project Structure

📦 src  
┣ 📂app  
┃ ┣ 📂core # Core of the project (services, interceptors, guards, pipes, domain)  
┃ ┣ 📂features # Main modules: auth, student, course, assignment, project  
┃ ┣ 📂shared # Shared components (modals, headers, indicators, etc.)  
┃ ┣ 📜app.ts # Root component  
┃ ┣ 📜app.routes.ts # Main route configuration  
┣ 📂environments  
┃ ┗ 📜environment.ts # Environment variables (API base URL, etc.)  
┣ 📜index.html # Main entry point  
┣ 📜main.ts # Angular bootstrap file  
┗ 📜styles.scss # Global styles  

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+  
- Angular CLI 18+  
- JC-Student API (Backend) running

---

### Installation

Clone the repository and enter the project:

```bash
git clone https://github.com/your-username/jc-student.git
cd jc-student
```

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
ng serve
```

Open your browser at 👉 http://localhost:4200

---

## ⚙️ Configuration

Edit the file `src/environments/environment.ts` with your API base URL:

```bash
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api'
};
```

---

## 🔑 Authentication

The system uses **JWT tokens** provided by the **JC-Student API**:

1. Go to the login page (`/login`).  
2. Enter your API-registered credentials.  
3. The token is stored in **LocalStorage**.  
4. Interceptors automatically attach the token to every request.

---

## 🧩 Main Modules

### 👤 Auth Module
- Login and session management.  
- Guards to protect private routes.  
- HTTP interceptor to attach tokens.

### 🎓 Student Module
- Full student CRUD.  
- Course and project evaluations.  
- View scores and reports.

### 📚 Course Module
- Create, edit, and list courses.  
- Assign students to courses.

### 📝 Assignment Module
- Manage academic assignments.  
- Qualitative evaluation per student.

### 💻 Project Module
- Evaluate projects with technical criteria.  
- List, create, and edit projects.

---

## 🎨 Shared Components

- `HeaderComponent`: Main navigation.  
- `DeleteModal`: Deletion confirmation.  
- `ErrorModal`: Centralized error handling.  
- `InfoModal`: Centralized info handling.  
- `ProgressCircularIndicator`: Loading indicator.  
- `ContactComponent`: Contact form.

---

## 🧱 Architecture

The project follows an architecture based on **Clean Architecture** and **Domain-Driven Design (DDD)**:

- **Domain Layer:** Entities and repository contracts.  
- **Data Layer:** Implementations that consume the API.  
- **Presentation Layer:** Components, pages, and user views.  
- **Core:** Cross-cutting services, guards, pipes, and utilities.

---

## 🧪 Testing

Run unit tests:

```bash
ng test
```

---

## 🔗 Related Project

- [**JC-Student API (Backend)**](https://github.com/JoseCaro01/jc-student-api)

---

## 📄 License

This project currently has no public license.  
All rights reserved © JCaro
