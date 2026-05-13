export type RiskLevel = "Low" | "Medium" | "High"
export type ReportStatus = "Pending" | "Cleaned"

export interface User {
  id: string
  name: string
  email: string
  password?: string
  role: "User" | "Officer"
  avatar?: string
}

export interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  text: string
  createdAt: string
}

export interface Report {
  id: string
  ticketId: string
  imageUrl: string
  postCleanupImageUrl?: string
  pincode: string
  district: string
  gpsLocation: string
  description: string
  riskLevel: RiskLevel
  status: ReportStatus
  createdAt: string
  upvotes: string[]
  comments: Comment[]
}

// PERSISTENCE HELPERS
const STORAGE_KEYS = {
  REPORTS: "swarmshield_reports",
  USERS: "swarmshield_users",
  CURRENT_USER: "swarmshield_current_user"
}

function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : defaultValue
}

function saveToStorage(key: string, data: any) {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(data))
  }
}

const SAMPLE_REPORTS: Report[] = [
  {
    id: "1",
    ticketId: "SS-2026-0001",
    imageUrl: "https://www.mosquito-authority.com/images/articles/puddle.jpg.webp",
    pincode: "560001",
    district: "Bangalore Urban",
    gpsLocation: "12.9716, 77.5946",
    description: "Large stagnant water body near residential area with visible mosquito breeding. Multiple puddles formed after recent rains near the community park.",
    riskLevel: "High",
    status: "Pending",
    createdAt: "2026-02-24T10:30:00Z",
    upvotes: ["user-1", "user-2"],
    comments: [
      {
        id: "c1",
        userId: "user-1",
        userName: "Rahul Sharma",
        text: "This is really bad, right next to the park entrance.",
        createdAt: "2026-02-24T11:00:00Z",
      }
    ],
  },
  {
    id: "2",
    ticketId: "SS-2026-0002",
    imageUrl: "https://media.assettype.com/sentinelassam-english%2F2026-04-22%2Fcdael5in%2FPublic-safety-at-risk-near-Govt-Girls%E2%80%99-HS-School-in-Dibrugarh.jpg?w=480&dpr=2&auto=format%2Ccompress&fit=max&q=85",
    pincode: "110001",
    district: "New Delhi",
    gpsLocation: "28.6139, 77.2090",
    description: "Open drain near school campus with accumulated water. Potential breeding ground for disease-carrying mosquitoes.",
    riskLevel: "Medium",
    status: "Pending",
    createdAt: "2026-02-23T14:15:00Z",
    upvotes: ["user-3"],
    comments: [],
  },
  {
    id: "3",
    ticketId: "SS-2026-0003",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzT-pJ3ssEkNz12WC8LnD7VHyOzMQKmbLiTQ&s",
    pincode: "400001",
    district: "Mumbai",
    gpsLocation: "19.0760, 72.8777",
    description: "Construction site with accumulated rainwater. Workers reported mosquito activity around the site.",
    riskLevel: "High",
    status: "Cleaned",
    createdAt: "2026-02-22T09:00:00Z",
    upvotes: ["user-1", "user-4", "user-5"],
    comments: [
      {
        id: "c2",
        userId: "officer-1",
        userName: "Officer Kumar",
        text: "Site cleared and treated with larvicide.",
        createdAt: "2026-02-23T10:00:00Z",
      }
    ],
    postCleanupImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhT66u6761rW_9O-hYjW5-4H04O6p6Gz0kGA&s",
  },
    {
    id: "4",
    ticketId: "SS-2026-0004",
    imageUrl: "https://static.toiimg.com/thumb/msid-65111572,width-1280,height-720,resizemode-4/65111572.jpg",
    pincode: "600001",
    district: "Chennai",
    gpsLocation: "13.0827, 80.2707",
    description: "Small puddle formed in a vacant lot. Minor water collection observed after recent rainfall.",
    riskLevel: "Low",
    status: "Pending",
    createdAt: "2026-02-21T16:45:00Z",
    upvotes: [],
    comments: [],
  },
  {
    id: "5",
    ticketId: "SS-2026-0005",
    imageUrl: "https://th-i.thgim.com/public/news/cities/Tiruchirapalli/xuq8eo/article68378228.ece/alternates/LANDSCAPE_1200/1720357472074.jpg",
    pincode: "700001",
    district: "Kolkata",
    gpsLocation: "22.5726, 88.3639",
    description: "Blocked drainage causing water stagnation in residential colony. Multiple complaints received from local residents.",
    riskLevel: "High",
    status: "Cleaned",
    createdAt: "2026-02-20T11:20:00Z",
    upvotes: ["user-2", "user-6"],
    comments: [],
    postCleanupImageUrl: "https://static.vecteezy.com/system/resources/previews/007/582/385/non_2x/cleaned-drainage-canal-at-the-edge-of-the-city-free-photo.jpg",
  },
  {
    id: "6",
    ticketId: "SS-2026-0006",
    imageUrl: "https://www.milkwood.net/wp-content/uploads/2011/10/p1040857.jpg",
    pincode: "500001",
    district: "Hyderabad",
    gpsLocation: "17.3850, 78.4867",
    description: "Water tank overflow creating small pools in the backyard. Neighbors concerned about dengue risk.",
    riskLevel: "Medium",
    status: "Pending",
    createdAt: "2026-02-19T08:30:00Z",
    upvotes: ["user-1"],
    comments: [],
  },
]

let nextId = 7

// INITIALIZE DATA
let reports: Report[] = getFromStorage<Report[]>(STORAGE_KEYS.REPORTS, SAMPLE_REPORTS)
let users: User[] = getFromStorage<User[]>(STORAGE_KEYS.USERS, [
  { id: "officer-1", name: "Officer Vikram", email: "officer@swarmshield.gov", password: "admin", role: "Officer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=officer" }
])
let currentUser: User | null = getFromStorage<User | null>(STORAGE_KEYS.CURRENT_USER, null)

export function getCurrentUser() {
  return currentUser
}

export function register(name: string, email: string, password: string, role: "User" | "Officer" = "User") {
  if (users.find(u => u.email === email)) return { error: "Email already exists" }
  
  const newUser: User = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email,
    password,
    role,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
  }
  
  users.push(newUser)
  saveToStorage(STORAGE_KEYS.USERS, users)
  
  currentUser = newUser
  saveToStorage(STORAGE_KEYS.CURRENT_USER, currentUser)
  return { user: newUser }
}

export function login(email: string, password: string) {
  const user = users.find(u => u.email === email && u.password === password)
  if (!user) return { error: "Invalid email or password" }
  
  currentUser = user
  saveToStorage(STORAGE_KEYS.CURRENT_USER, currentUser)
  return { user: currentUser }
}

export function logout() {
  currentUser = null
  saveToStorage(STORAGE_KEYS.CURRENT_USER, null)
}

export function getReports(): Report[] {
  return [...reports]
}

export function addReport(data: {
  imageUrl: string
  pincode: string
  district: string
  gpsLocation: string
  description: string
  riskLevel?: RiskLevel
}): Report {
  const riskLevels: RiskLevel[] = ["Low", "Medium", "High"]
  const riskLevel = data.riskLevel || riskLevels[Math.floor(Math.random() * riskLevels.length)]
  
  const report: Report = {
    id: String(Date.now()),
    ticketId: `SS-2026-${String(reports.length + 1).padStart(4, "0")}`,
    imageUrl: data.imageUrl,
    pincode: data.pincode,
    district: data.district,
    gpsLocation: data.gpsLocation,
    description: data.description,
    riskLevel,
    status: "Pending",
    createdAt: new Date().toISOString(),
    upvotes: [],
    comments: [],
  }
  
  reports = [report, ...reports]
  saveToStorage(STORAGE_KEYS.REPORTS, reports)
  return report
}

export function toggleUpvote(reportId: string, userId: string) {
  const index = reports.findIndex(r => r.id === reportId)
  if (index === -1) return
  
  const report = reports[index]
  const upvotes = [...report.upvotes]
  const userIndex = upvotes.indexOf(userId)
  
  if (userIndex === -1) {
    upvotes.push(userId)
  } else {
    upvotes.splice(userIndex, 1)
  }
  
  reports[index] = { ...report, upvotes }
  saveToStorage(STORAGE_KEYS.REPORTS, reports)
  return [...reports]
}

export function addComment(reportId: string, text: string, user: User) {
  const index = reports.findIndex(r => r.id === reportId)
  if (index === -1) return
  
  const report = reports[index]
  const comment: Comment = {
    id: Math.random().toString(36).substr(2, 9),
    userId: user.id,
    userName: user.name,
    userAvatar: user.avatar,
    text: text,
    createdAt: new Date().toISOString(),
  }
  
  reports[index] = { 
    ...report, 
    comments: [...report.comments, comment] 
  }
  
  saveToStorage(STORAGE_KEYS.REPORTS, reports)
  return [...reports]
}

export function markAsCleaned(id: string, postCleanupImageUrl?: string): Report | null {
  const index = reports.findIndex((r) => r.id === id)
  if (index === -1) return null
  
  reports[index] = {
    ...reports[index],
    status: "Cleaned",
    postCleanupImageUrl: postCleanupImageUrl || "",
  }
  saveToStorage(STORAGE_KEYS.REPORTS, reports)
  return reports[index]
}
