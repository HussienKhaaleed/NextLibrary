# NextLibrary - Full-Stack Book Management System

<div align="center">
  
![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.1-blue?style=for-the-badge&logo=react)
![Material UI](https://img.shields.io/badge/Material_UI-7.3-blue?style=for-the-badge&logo=mui)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)

</div>

A modern full-stack web application built with Next.js App Router to browse, manage, and explore a collection of books. This project leverages Next.js' integrated backend capabilities to provide a complete solution with API routes and frontend components.

## 📚 Features

- **Browse Books**: View a collection of classic literature with cover images
- **Book Details**: Access detailed information about each book
- **Add New Books**: Contribute to the collection by adding new books
- **Edit & Delete**: Modify or remove existing books
- **Responsive Design**: Enjoy a seamless experience on any device
- **Beautiful UI**: Glassmorphism design with smooth animations
- **Full-Stack Solution**: All-in-one Next.js application with API routes

## 🚀 Tech Stack

- **Full-Stack Framework**: 
  - [Next.js](https://nextjs.org/) 15.5.4 with App Router
  - Built-in API Routes for backend functionality

- **UI Framework**: 
  - [Material UI](https://mui.com/) 7.3.4
  - [TailwindCSS](https://tailwindcss.com/) 4.0

- **Styling**:
  - [Emotion](https://emotion.sh/)
  - [Styled Components](https://styled-components.com/)
  - [Bootstrap](https://getbootstrap.com/) & React Bootstrap

- **Development**:
  - Turbopack for faster builds

## 🛠️ Project Structure

```
├── data/              # Book data source with sample books
├── public/            # Static assets
└── src/
    └── app/
        ├── components/    # Reusable UI components
        │   ├── Aurora.jsx          # Visual background effect
        │   ├── BookCard.jsx        # Card component for displaying books
        │   └── NavBar.jsx          # Navigation component
        │
        ├── book/          # Book pages
        │   ├── page.js             # Book listing page
        │   └── [id]/               # Dynamic book routes
        │       └── page.js         # Individual book detail page with edit/delete functionality
        │
        ├── addbook/       # Add new book functionality
        │   └── page.js             # Form page for adding new books
        │
        └── api/           # Backend API routes
            └── book/              # Book-related APIs
                ├── route.js       # GET (list all), POST (create new)
                └── [id]/          # Dynamic book ID routes
                    └── route.js   # GET, PUT, DELETE for individual books
```

## 🔧 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/HussienKhaaleed/NextLibrary.git
   cd NextLibrary
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server with Turbopack
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔄 API Routes

### Built with Next.js App Router API Routes

| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|-------------|----------|
| `/api/book` | GET | Fetch all books | - | Array of book objects |
| `/api/book` | POST | Add a new book | `{title, author, genre, image, overview}` | Newly created book with ID |
| `/api/book/[id]` | GET | Get a specific book | - | Single book object |
| `/api/book/[id]` | PUT | Update a book | `{title, author, genre, image, overview}` | Updated book object |
| `/api/book/[id]` | DELETE | Delete a book | - | No content (204) |

This integrated API system allows the application to function as a complete full-stack solution within a single Next.js project.

## 🎨 UI Components

- **BookCard** - Displays book information with a modern glassmorphic design, animations, and interactive elements
- **NavBar** - Navigation component for app-wide navigation
- **Aurora** - Background visual effect component that adds depth and modern aesthetics

## 🔑 Key Implementation Features

- **Next.js App Router** - Leverages the latest Next.js routing system with nested layouts and dynamic routes
- **Full CRUD Operations** - Complete Create, Read, Update, Delete functionality for books
- **Client-Side Navigation** - Smooth transitions between pages with Next.js's built-in routing
- **Server Components** - Utilizes Next.js server components where appropriate
- **API Routes** - Backend functionality through Next.js API routes
- **Form Handling** - Client-side form validation and submission
- **Error Handling** - Robust error handling with user-friendly notifications
- **Material UI Integration** - Modern UI components with custom styling
- **Responsive Design** - Adapts to different screen sizes and devices



