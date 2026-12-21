import axios from "axios";

// ---------------------------------------------------------------------------
// Demo build
// ---------------------------------------------------------------------------
// This project was written against a Laravel API that only ran on a local
// network (192.168.80.164). The deployed demo has no backend, so every request
// is answered by `demoAdapter` below from the fixtures in this file. Point
// `url` at a real API server and remove the `axios_common.defaults.adapter`
// line at the bottom to talk to the real backend again.
// ---------------------------------------------------------------------------

export const url = "http://192.168.80.164:8000";

const defaultOptions = {
  baseURL: `${url}/api/`,
  headers: {
    "Content-Type": "application/json",
  },
};

const teacher = {
  id: 2,
  first_name: "Sara",
  last_name: "Hassan",
  username: "sara.hassan",
  code: 2214,
  photo: "/images/person1.png",
};

const teacherTwo = {
  id: 3,
  first_name: "Omar",
  last_name: "Khaled",
  username: "omar.khaled",
  code: 2215,
  photo: "/images/person2.png",
};

const demoUser = {
  id: 1,
  first_name: "Mohamed",
  last_name: "Eid",
  name: "Mohamed Eid",
  username: "mohamed.eid",
  email: "student@elearning.dev",
  role: "student",
  grade: 3,
  class: "A",
  photo: "/images/user.jpg",
  access_token: "demo-access-token",
};

const courseList = [
  {
    id: 1,
    name: "JavaScript Fundamentals",
    tittle: "JavaScript Fundamentals",
    subject: "Programming",
    description:
      "Start from variables and functions and finish with the event loop, closures and async/await. Every module ends with a small project you can show.",
    photo: "/images/paython.jpg",
    rate: "4.8",
    stars: 5,
    author: "Sara Hassan",
    price: 30,
    hours: "18",
    active: 1,
    teacher,
  },
  {
    id: 2,
    name: "React in Practice",
    tittle: "React in Practice",
    subject: "Frontend",
    description:
      "Components, hooks, routing and state management while you build a real dashboard. Includes forms, API integration and deployment.",
    photo: "/images/course.jpg",
    rate: "4.9",
    stars: 5,
    author: "Omar Khaled",
    price: 45,
    hours: "24",
    active: 1,
    teacher: teacherTwo,
  },
  {
    id: 3,
    name: "Python for Beginners",
    tittle: "Python for Beginners",
    subject: "Programming",
    description:
      "A calm introduction to Python: syntax, data structures, files and a first look at working with APIs and data.",
    photo: "/images/paython.jpg",
    rate: "4.6",
    stars: 4,
    author: "Sara Hassan",
    price: 25,
    hours: "16",
    active: 1,
    teacher,
  },
  {
    id: 4,
    name: "UI Design Essentials",
    tittle: "UI Design Essentials",
    subject: "Design",
    description:
      "Layout, typography, colour and spacing explained through before-and-after examples, ending with a small design system.",
    photo: "/images/banner2.png",
    rate: "4.7",
    stars: 4,
    author: "Omar Khaled",
    price: 35,
    hours: "12",
    active: 1,
    teacher: teacherTwo,
  },
  {
    id: 5,
    name: "Node.js and REST APIs",
    tittle: "Node.js and REST APIs",
    subject: "Backend",
    description:
      "Build and document a REST API with Node, Express and a database, then secure it with tokens and deploy it.",
    photo: "/images/banner3.png",
    rate: "4.5",
    stars: 4,
    author: "Sara Hassan",
    price: 40,
    hours: "20",
    active: 1,
    teacher,
  },
  {
    id: 6,
    name: "Databases with SQL",
    tittle: "Databases with SQL",
    subject: "Data",
    description:
      "Tables, joins, indexes and query tuning, practised on a realistic schema you build yourself.",
    photo: "/images/banner4.png",
    rate: "4.4",
    stars: 4,
    author: "Omar Khaled",
    price: 30,
    hours: "14",
    active: 1,
    teacher: teacherTwo,
  },
];

const courseDetails = (id: string) => {
  const course = courseList.find((item) => String(item.id) === id) || courseList[0];
  return {
    ...course,
    modules: [
      {
        id: 1,
        name: "Getting started",
        lessons: [
          { id: 1, name: "Welcome and setup" },
          { id: 2, name: "How the course works" },
        ],
      },
      {
        id: 2,
        name: "Core concepts",
        assessments: {
          id: 11,
          name: "Core concepts quiz",
          module_id: 2,
          course_id: 1,
        },
        lessons: [
          { id: 3, name: "Your first project" },
          { id: 4, name: "Working with data" },
          { id: 5, name: "Practice set" },
        ],
      },
      {
        id: 3,
        name: "Putting it together",
        assessments: {
          id: 12,
          name: "Final project submission",
          module_id: 3,
          course_id: 1,
        },
        lessons: [
          { id: 6, name: "Final project brief" },
          { id: 7, name: "Review and next steps" },
        ],
      },
    ],
  };
};

const myCourses = courseList.slice(0, 4).map((course, index) => ({
  ...courseDetails(String(course.id)),
  pivot: {
    student_id: 1,
    course_id: course.id,
    progress: `${[72, 45, 90, 20][index]}`,
  },
}));

const ok = (data: unknown) => ({ success: true, data, message: "ok" });

const demoAdapter = (config: any) => {
  const method = String(config.method || "get").toLowerCase();
  const path = String(config.url || "")
    .replace(/^\/+/, "")
    .replace(/\/+$/, "")
    .split("?")[0];

  const respond = (payload: unknown) =>
    Promise.resolve({
      data: payload,
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    });

  if (method === "post" && path === "login") {
    return respond(ok({ ...demoUser }));
  }

  if (method === "post" && path === "register") {
    return respond(ok({ ...demoUser }));
  }

  if (method === "post" && path === "logout") {
    return respond(ok({}));
  }

  if (method === "get" && path === "me") {
    return respond(ok({ ...demoUser }));
  }

  if (method === "get" && path === "Courses") {
    return respond(ok(courseList));
  }

  if (method === "get" && path === "view-my-courses") {
    return respond(ok(myCourses));
  }

  if (method === "get" && path.startsWith("Courses/")) {
    return respond(ok(courseDetails(path.split("/")[1])));
  }

  if (method === "get" && path.startsWith("Students/")) {
    return respond(
      ok({
        id: 1,
        first_name: "Mohamed",
        last_name: "Eid",
        courses: myCourses.map((course) => ({ name: course.name, grade: 85 })),
        assessments: [],
      })
    );
  }

  return respond(ok({}));
};

// Create instance
const axios_common = axios.create(defaultOptions);

axios_common.defaults.adapter = demoAdapter;

// Set the AUTH token for any request
axios_common.interceptors.request.use(function (config) {
  const token = localStorage.getItem("token");
  config.headers.Authorization = token ? `Bearer ${token}` : "";
  return config;
});

axios_common.interceptors.response.use(
  (res) => {
    return Promise.resolve(res);
  },
  (error) => {
    if (error != null && error.response && error.response.status == 401) {
      localStorage.removeItem("user");
    }
    return Promise.reject(error);
  }
);

export default axios_common;
