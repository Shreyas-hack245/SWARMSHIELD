# 🛡️ SWARMSHIELD
**One Photo. One Report. One Step Closer to a Healthier Community.**

SWARMSHIELD is an AI-powered public health surveillance platform designed to combat vector-borne diseases like Dengue, Malaria, and Cholera. By empowering citizens to report stagnant water and high-risk areas, we bridge the gap between community awareness and government action.

## 🚨 The Problem
Stagnant water is a silent killer. In urban and rural areas, undetected water logging becomes a breeding ground for mosquitoes and bacteria. Current reporting methods are slow, manual, and lack real-time tracking, leading to delayed sanitization and preventable outbreaks.

## ✨ Key Features

1. **Gemini AI Risk Analysis:** Automatically scans uploaded hazard images using Gemini AI to detect specific risks (e.g., stagnant water, open drainage) and categorizes the risk level (High/Medium/Low).
2. **Interactive Vulnerability Map:** A real-time, interactive geospatial map built with Leaflet. It visualizes reported hazards across districts using custom markers and status indicators, allowing authorities to pinpoint high-risk clusters instantly.
3. **Citizen Reporting Portal:** A frictionless, mobile-responsive interface for citizens to upload photo evidence. Features auto-GPS location detection, interactive map pinning, and instant AI feedback during the submission process.
4. **Officer Command Center:** A dedicated, secure dashboard for public health officers. Authorities can view aggregate platform statistics, manage incoming reports, and track operational metrics like active hazards and response times.
5. **Real-time Status Tracking & Discussion:** Every submitted report generates a unique Ticket ID. Citizens can track the resolution progress (Pending -> Cleaned) and engage in a discussion thread with officers and other community members directly on the report card.


## 🗺️ Platform Architecture & Workflow

```mermaid
graph TD
    A[Citizen] -->|Uploads Image and Location| B[Report Form]
    B -->|Triggers Analysis| C{Gemini AI Vision}
    C -->|Returns Hazards and Risk Level| B
    B -->|Submits Data| D[(Platform Data Store)]
    
    D -->|Real-time Sync| E[Vulnerability Map]
    D -->|Real-time Sync| F[Officer Command Center]
    
    F -->|Review and Dispatch| G[Health Officer]
    G -->|Sanitizes Area and Uploads Proof| D
    
    D -->|Updates Status to Cleaned| H[Community and Citizen]
    
    classDef ai fill:#4F46E5,stroke:#fff,stroke-width:2px,color:#fff;
    classDef db fill:#0B1220,stroke:#4F46E5,stroke-width:2px,color:#fff;
    classDef user fill:#10B981,stroke:#fff,stroke-width:2px,color:#fff;
    
    class C ai;
    class D db;
    class A,G,H user;
```

## 🛠️ Tech Stack
- **Frontend Framework:** React (Vite)
- **Styling:** Tailwind CSS, custom CSS animations, Glassmorphism UI
- **Routing:** React Router DOM
- **Mapping:** React-Leaflet, OpenStreetMap
- **Icons:** Lucide-React
- **AI Integration:** Google Gemini Vision (Simulated, ready for API)

## 💻 Installation & Setup

1. **Install Dependencies**
   Ensure you have `pnpm` installed:
   ```bash
   npm install -g pnpm
   ```

2. **Run the Development Server**
   ```bash
   pnpm install
   pnpm dev
   ```

3. **View the Application**
   Open your browser and navigate to the localhost URL provided in your terminal (usually `http://localhost:5173`).
