import axios from "axios";
import { API_BASE_URL } from "../utils/fileUrl";

// Axios instance with base config
const API = axios.create({
  baseURL: "https://smart-hostel-management-backend.onrender.com/api",
  withCredentials: true
});

// Request interceptor — attach token from localStorage
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Response interceptor — handle 401 auto-redirect
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// ===== AUTH API =====
export const authAPI = {
  login: (data) => API.post("/users/login", data),
  signup: (formData) => API.post("/users/register", formData),
  logout: () => API.post("/users/logout"),
};

// ===== USER API =====
export const userAPI = {
  getAll: () => API.get("/users"),
  getById: (id) => API.get(`/users/${id}`),
  update: (id, data) => API.put(`/users/${id}`, data),
  delete: (id) => API.delete(`/users/${id}`),
  verify: (id) => API.put(`/users/verify/${id}`),
  createWarden: (formData) => API.post("/users/create-warden", formData),
};

// ===== ROOM API =====
export const roomAPI = {
  getAll: () => API.get("/rooms"),
  getById: (id) => API.get(`/rooms/${id}`),
  create: (data) => API.post("/rooms", data),
  update: (id, data) => API.put(`/rooms/${id}`, data),
  delete: (id) => API.delete(`/rooms/${id}`),
};

// ===== FEE API =====
export const feeAPI = {
  assign: (data) => API.post("/fees/assign", data),
  getMyFees: () => API.get("/fees/my"),
  getAllFees: () => API.get("/fees/all"),
  payFee: (id) => API.put(`/fees/pay/${id}`),
};

// ===== LEAVE API =====
export const leaveAPI = {
  apply: (data) => API.post("/leaves/apply", data),
  getMyLeaves: () => API.get("/leaves/my"),
  getAllLeaves: () => API.get("/leaves/all"),
  updateStatus: (id, data) => API.put(`/leaves/${id}`, data),
};

// ===== ATTENDANCE API =====
export const attendanceAPI = {
  mark: (data) => API.post("/attendance/mark", data),
  getMyAttendance: () => API.get("/attendance/my"),
  getAllAttendance: () => API.get("/attendance/all"),
  getSummary: (studentId) => API.get(`/attendance/summary/${studentId}`),
};

// ===== COMPLAINT API =====
export const complaintAPI = {
  create: (data) => API.post("/complaints", data),
  getAll: () => API.get("/complaints"),
  updateStatus: (id, data) => API.put(`/complaints/${id}`, data),
};

// ===== ROOM ALLOCATION API =====
export const roomAllocationAPI = {
  assign: (data) => API.post("/room-allocation/assign", data),
  vacate: (data) => API.post("/room-allocation/vacate", data),
  getDetails: (roomId) => API.get(`/room-allocation/${roomId}`),
  getAvailable: () => API.get("/room-allocation"),
};

// ===== DASHBOARD API =====
export const dashboardAPI = {
  getOccupancy: () => API.get("/dashboard/occupancy"),
  getFees: () => API.get("/dashboard/fees"),
  getComplaints: () => API.get("/dashboard/complaints"),
  getAttendance: () => API.get("/dashboard/attendance"),
  getLeaves: () => API.get("/dashboard/leaves"),
};

// ===== NOTICE API =====
export const noticeAPI = {
  upload: (formData) => API.post("/notices/upload", formData),
  getAll: () => API.get("/notices"),
  delete: (id) => API.delete(`/notices/${id}`),
};

// ===== DISCIPLINE API =====
export const disciplineAPI = {
  record: (data) => API.post("/discipline/record", data),
  getMyViolations: () => API.get("/discipline/my"),
  getAllViolations: () => API.get("/discipline/all"),
  getStudentViolations: (studentId) => API.get(`/discipline/student/${studentId}`),
};

// ===== ROOM CHANGE API =====
export const roomChangeAPI = {
  request: (data) => API.post("/room-change/request", data),
  getAll: () => API.get("/room-change"),
  updateStatus: (id, data) => API.put(`/room-change/${id}/status`, data),
};

export default API;
