// const BASE_URL = "http://localhost:8081/api";
const BASE_URL = "https://rahulatilier-backend.onrender.com/api";
export const getHeaders = (token?: string) => ({
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

export const api = {
  // Auth
  register: (data: { username: string; email: string; password: string }) =>
    fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  login: (data: { username: string; password: string }) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  // Contact
  submitContact: (data: object) =>
    fetch(`${BASE_URL}/contact`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  getContacts: (token: string) =>
    fetch(`${BASE_URL}/contact`, { headers: getHeaders(token) }).then((r) => r.json()),

  markContactRead: (id: number, token: string) =>
    fetch(`${BASE_URL}/contact/${id}/read`, {
      method: "PUT",
      headers: getHeaders(token),
    }).then((r) => r.json()),

  // Portfolio
  getPortfolio: () =>
    fetch(`${BASE_URL}/portfolio`).then((r) => r.json()),

  createPortfolio: (data: FormData, token: string) =>
  fetch(`${BASE_URL}/portfolio/admin`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: data,
  }).then((r) => r.json()),

  updatePortfolio: (id: number, data: FormData, token: string) =>
  fetch(`${BASE_URL}/portfolio/admin/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: data,
  }).then((r) => r.json()),

  deletePortfolio: (id: number, token: string) =>
    fetch(`${BASE_URL}/portfolio/admin/${id}`, {
      method: "DELETE",
      headers: getHeaders(token),
    }).then((r) => r.json()),

  // Testimonials
  getTestimonials: () =>
    fetch(`${BASE_URL}/testimonials`).then((r) => r.json()),

  createTestimonial: (data: object, token: string) =>
    fetch(`${BASE_URL}/testimonials/admin`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  updateTestimonial: (id: number, data: object, token: string) =>
    fetch(`${BASE_URL}/testimonials/admin/${id}`, {
      method: "PUT",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  deleteTestimonial: (id: number, token: string) =>
    fetch(`${BASE_URL}/testimonials/admin/${id}`, {
      method: "DELETE",
      headers: getHeaders(token),
    }).then((r) => r.json()),

  // Packages
  getPackages: () =>
    fetch(`${BASE_URL}/packages`).then((r) => r.json()),

  createPackage: (data: object, token: string) =>
    fetch(`${BASE_URL}/packages/admin`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  updatePackage: (id: number, data: object, token: string) =>
    fetch(`${BASE_URL}/packages/admin/${id}`, {
      method: "PUT",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  deletePackage: (id: number, token: string) =>
    fetch(`${BASE_URL}/packages/admin/${id}`, {
      method: "DELETE",
      headers: getHeaders(token),
    }).then((r) => r.json()),

  // Process
  getProcess: () =>
    fetch(`${BASE_URL}/process`).then((r) => r.json()),

  createProcess: (data: object, token: string) =>
    fetch(`${BASE_URL}/process/admin`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  updateProcess: (id: number, data: object, token: string) =>
    fetch(`${BASE_URL}/process/admin/${id}`, {
      method: "PUT",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  deleteProcess: (id: number, token: string) =>
    fetch(`${BASE_URL}/process/admin/${id}`, {
      method: "DELETE",
      headers: getHeaders(token),
    }).then((r) => r.json()),

  // Admin user management
  getUsers: (token: string) =>
    fetch(`${BASE_URL}/admin/users`, { headers: getHeaders(token) }).then((r) => r.json()),

  updateUserRole: (id: number, isAdmin: boolean, token: string) =>
    fetch(`${BASE_URL}/admin/users/${id}/role?isAdmin=${isAdmin}`, {
      method: "PUT",
      headers: getHeaders(token),
    }).then((r) => r.json()),

  deleteUser: (id: number, token: string) =>
    fetch(`${BASE_URL}/admin/users/${id}`, {
      method: "DELETE",
      headers: getHeaders(token),
    }).then((r) => r.json()),
};