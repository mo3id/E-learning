# E-Learning Platform

A course platform built with React, TypeScript, Redux Toolkit and Ant Design: a marketing site, a course catalogue, and a student dashboard with progress charts, course pages, modules and lessons.

**Live demo: https://e-learning-opal-five.vercel.app/**

Demo account (already filled in on the login form): `student@elearning.dev` / `demo1234`

## What is in it

- Landing page with hero carousel, course slider, categories, mentors and help sections
- Authentication screens: login, register, email verification, password reset
- Student dashboard: progress and achievement charts, my courses with per-course progress, course details with modules and lessons, assignments
- Teacher side: create and edit courses, add modules, lessons and resources, add students to a course
- Role-based routing and protected routes

## Notes on the demo

The original project talked to a Laravel API that only ran on a local network address. The deployed demo has no backend, so every request is answered by fixtures inside `src/Services/api.tsx` (a custom axios adapter). Point `url` in that file at a real API and remove the adapter line to talk to the real backend again.

## Stack

React 18, TypeScript, Vite, Redux Toolkit, React Router (hash router), Ant Design, Bootstrap, ApexCharts, Formik + Yup.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` runs `vite build` (see `vercel.json`); the TypeScript type check is separate and is not part of the build.
