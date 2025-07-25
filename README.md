# 🎉 Eventry – Event Management Platform

Eventry is a full-stack event management web application built using **Next.js App Router**, **MongoDB**, and **Tailwind CSS v3.4.1**. The platform enables users to browse events, RSVP or mark interest, and even purchase tickets – with optimized performance and modern SEO best practices baked in.

---

## 🚀 Features

### ✅ UI & Frontend
- Built UI from template with full responsiveness
- Image optimization with blur placeholder (`@plaiceholder/next`)
- Dynamic Meta Tags and SEO Optimization
- Integrated Google Structured Event Schema for better visibility
- Tailwind CSS with Typography plugin
- Loading and Error UI Handling
- Search functionality with debounced `searchTerm`

### 🔐 Authentication
- Auth details stored using Context API
- Login and Registration (Basic Email & Password)
- Context API structured with Provider + useReducer + Custom Hook
- Seamless integration of Client ↔ Server Actions

### 🛠️ Backend & DB
- MongoDB & Mongoose Integration
  - Event, User Schemas
  - Relationships and referencing
- Replace UI dummy data with real MongoDB content
- RSVP to events / Buy Tickets
- Mark events as Interested

### 💡 Use Cases
- Send confirmation emails on successful RSVP/payment (via `resend`)
- Trigger server actions from buttons using `useTransition` (performance-optimized)
- Revalidate route paths after DB update

---

## 🧩 Tech Stack

| Layer         | Tech                             |
|---------------|----------------------------------|
| Framework     | [Next.js 14 (App Router)](https://nextjs.org/) |
| Frontend      | React 18 + Tailwind CSS 3.4.1    |
| State Mgmt    | Context API with useReducer      |
| Backend       | Node.js + Mongoose (MongoDB)     |
| DB            | MongoDB                          |
| Email         | [Resend](https://resend.com/)    |
| Image Blur    | `@plaiceholder/next`             |
| Styling Tools | Tailwind Typography              |