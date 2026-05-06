import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import ProtectedLayout from "./ProtectedLayout";
import MainLayout from "../layouts/MainLayout";

import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";

import Beranda from "../features/dashboard/pages/Beranda";
import BookList from "../features/book/pages/BookList"
import AuthorList from "../features/author/pages/AuthorList";
import UserList from "../features/users/pages/UsersList";
import Forbidden from "../features/auth/pages/Forbidden";
import BookCreate from "../features/book/pages/BookCreate";
import BookEdit from "../features/book/pages/BookEdit";
import AuthorCreate from "../features/author/pages/AuthorCreate";
import AuthorEdit from "../features/author/pages/AuthorEdit";
import LandingPage from "../features/landing/pages/LandingPage";

export const router = createBrowserRouter([
  // Auth routes
  {
    element: <AuthLayout />,
    children: [
      { path: "/auth/login",    element: <Login /> },
      { path: "/auth/register", element: <Register /> },
    ],
  },

  // Protected routes
  {
    element: <ProtectedLayout />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: "/dashboard",              element: <Beranda /> },
          { path: "/buku",          element: <BookList /> },
          { path: "/tambah-buku",   element: <BookCreate /> },
          { path: "/edit-buku/:id", element: <BookEdit /> },
          { path: "/author",        element: <AuthorList /> },
          { path: "/tambah-author", element: <AuthorCreate /> },
          { path: "/edit-author/:id", element: <AuthorEdit /> },
          { path: "/users",           element: <UserList /> },
        //   { path: "/edit-users/:id",  element: <EditUsers /> },
        ],
      },
    ],
  },

  // Public routes
  { path: "/", element: <LandingPage /> },
  { path: "/forbidden", element: <Forbidden /> },
  { path: "*",          element: <div>404 - Halaman tidak ditemukan</div> },
]);
