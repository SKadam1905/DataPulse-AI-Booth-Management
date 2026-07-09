# 🗳️ DataPulse AI Booth Management

![DataPulse Workflow](./DataPulse%20%23U2013%20AI%20Driven%20Booth%20Intelligence%20Platform_Workflow.png)

DataPulse AI Booth Management is an AI-powered booth intelligence platform that converts static voter and booth-level data into actionable analytics. It helps administrators and booth officers understand demographics, segment voters, visualize relationships through knowledge graphs, and send targeted governance/scheme recommendations.

> Built as a hackathon-ready full-stack project for data-driven governance, booth analytics, and citizen engagement.

---

## 🚀 Key Features

- **Role-Based Login** for Admin, Booth Officer, and Citizen/Voter workflows
- **Admin Dashboard** with KPIs, booth performance, demographic charts, and alerts
- **CSV Data Upload** for voter/booth datasets
- **AI-Based Voter Segmentation** using clustering and analytics
- **Knowledge Graph Visualization** for voters, booths, and government schemes
- **Booth Intelligence Module** with local insights and engagement heatmaps
- **Governance Updates** for campaign/scheme communication
- **Citizen Engagement Dashboard** for feedback and issue tracking
- **Personalized Scheme Recommendations** based on demographic profiles
- **Dark Mode + Responsive UI** for modern user experience

---

## 🧠 Project Objective

The goal of this project is to transform raw voter list data into meaningful booth-level intelligence. Instead of manually analyzing static lists, the platform provides dashboards, AI insights, and visual relationships that support smarter governance and better citizen outreach.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS, Chart.js, Recharts, Leaflet |
| Backend | Node.js, Express.js, MongoDB, Mongoose |
| AI Service | Python, FastAPI, Scikit-learn, Pandas |
| Visualization | Charts, Maps, Knowledge Graphs |
| Authentication | JWT-based authentication |
| Data | CSV, JSON, MongoDB |

---

## 📁 Folder Structure

```text
dataPulse-ai-booth-management/
├── frontend/          # React + Vite frontend application
├── backend/           # Node.js + Express backend API
├── ai-service/        # Python FastAPI AI/ML service
├── data/              # Sample voter dataset
├── docs/              # Design system, wireframes, components
├── README.md          # Project documentation
└── LICENSE            # Project license
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/SKadam1905/DataPulse-AI-Booth-Management.git
cd DataPulse-AI-Booth-Management
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
node server.js
```

Backend runs at:

```text
http://localhost:5001
```

> Update `.env` with your own MongoDB URI, JWT secret, email credentials, and Telegram token if required.

### 3. AI Service Setup

```bash
cd ai-service
pip install -r requirements.txt
uvicorn api:app --reload
```

AI service runs at:

```text
http://127.0.0.1:8000
```

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

---

## 📊 Sample CSV Format

Upload a CSV file with columns similar to:

| Column | Description |
|---|---|
| Name | Voter name |
| Age | Age in years |
| Gender | Male/Female/Other |
| BoothID | Booth identifier |
| Area | Rural/Urban |
| Occupation | Farmer, Student, Business, Retired, etc. |
| Region | Local geographic region |

Sample dataset:

```text
data/sample_voters.csv
```

---

## 🔌 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/upload` | Upload voter CSV dataset |
| GET | `/api/analytics` | Get dashboard analytics |
| GET | `/api/voters` | Fetch voter records |
| POST | `/api/auth/login` | Login authentication |
| POST | `/api/campaigns` | Create governance campaign |

---

## 🤖 AI Workflow

1. Upload voter/booth dataset
2. Clean and process demographic data
3. Segment voters using AI/ML logic
4. Map voters to booths, regions, and schemes
5. Generate insights for officers/admins
6. Display dashboards, charts, and graph visualizations
7. Support targeted citizen engagement

---

## 🎯 Use Cases

- Booth-level voter analytics
- Governance scheme recommendation
- Citizen issue tracking
- Election booth management prototype
- Hackathon/project demonstration
- Data analytics and AI portfolio project

---

## 🏆 Hackathon / Portfolio Highlight

**DataPulse AI Booth Management** demonstrates practical use of full-stack development, data analytics, AI-based segmentation, and knowledge graph visualization for governance intelligence.

This project is suitable for showcasing skills in:

- React.js frontend development
- Node.js backend API development
- Python AI/ML service integration
- Data visualization and dashboard design
- CSV data processing and analytics
- Real-world problem-solving using AI

---

## 🔮 Future Scope

- Firebase/Twilio OTP authentication
- Real-time booth officer mobile app
- Advanced ML recommendation engine
- GIS-based live booth maps
- WhatsApp/SMS integration
- Role-based admin controls
- Cloud deployment using Vercel, Render, or Railway
- Data privacy and audit logging

---

## 👤 Author

**Shubham Kadam**  
GitHub: [SKadam1905](https://github.com/SKadam1905)

---

## 📄 License

This project is released under the MIT License. Check the original repository/license if this project is based on collaborative or forked work.
