# Agetic AI - Intelligent Admission & Counselling System

A comprehensive AI-powered admission management system for DYPCET Kolhapur built with React.js frontend and Express.js backend.

## 🚀 Features

### Core Functionality
- **AI-Powered Admission Predictions** - Machine learning models predict student admission likelihood
- **Student Data Management** - Complete CRUD operations with CSV import/export
- **Intelligent Messaging System** - Multi-channel communication (SMS, Email, WhatsApp)
- **Analytics Dashboard** - Real-time insights and visualizations
- **Role-Based Access Control** - Super Admin, Admission Officer, and Faculty roles
- **Document Management** - Track and verify student documents
- **NLP Query System** - Natural language queries for data insights

### Technical Features
- **Modern UI/UX** - Dark theme with professional blue color scheme
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Real-time Updates** - Live data synchronization
- **Secure Authentication** - JWT-based authentication with role permissions
- **Data Visualization** - Interactive charts and graphs using Recharts
- **File Upload** - CSV processing with validation and error handling

## 🛠️ Tech Stack

### Frontend
- **React.js** - Modern JavaScript library for building user interfaces
- **Vite** - Fast dev server and bundler
- **React Router DOM** - Client-side routing
- **Recharts** - Composable charting library for React
- **CSS variables** - Blue theme with accessible contrast

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Fast, unopinionated web framework
- **MongoDB** - NoSQL database for flexible data storage
- **Mongoose** - MongoDB object modeling for Node.js

### Integrations
- **Twilio** - SMS messaging service
- **Nodemailer** - Email sending capability
- **WhatsApp Cloud API** - WhatsApp messaging
- **JWT** - JSON Web Tokens for authentication
- **Multer** - File upload handling
- **CSV Parser** - CSV file processing

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Twilio account (for SMS)
- Gmail account (for email)

### Frontend Setup (React + Vite)
1. Navigate to the frontend folder:
   \`\`\`bash
   cd Frontend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Open http://localhost:5173 in your browser

Vite is configured to proxy API calls from /api to http://localhost:5000 (see vite.config.js). If you deploy without a proxy, set VITE_API_BASE_URL in Frontend.

### Backend Setup (Express + MongoDB)
1. In a new terminal, navigate to the backend folder:
   \`\`\`bash
   cd Backend
   \`\`\`
2. Install backend dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Create a .env file with:
   \`\`\`env
   MONGODB_URI=mongodb://127.0.0.1:27017/agetic_ai
   JWT_SECRET=your-secret-key-here
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASS=your-app-password
   TWILIO_SID=your-twilio-sid
   TWILIO_TOKEN=your-twilio-token
   TWILIO_PHONE=your-twilio-phone-number
   PORT=5000
   \`\`\`
4. Start the backend server:
   \`\`\`bash
   npm run dev
   \`\`\`
The backend will run on http://localhost:5000 and serve REST endpoints under /api.

### Database Setup
The application will automatically create the required collections in MongoDB:
- `users` - System users (admins, officers, faculty)
- `students` - Student records and data
- `messagetemplates` - Message templates for communication
- `analytics` - Analytics and reporting data

## 🎯 Usage

### Login Credentials
Use these demo credentials to access the system:
- **Email:** admin@dypcet.edu.in
- **Password:** admin123
- **Role:** Super Admin

### Key Workflows

#### 1. Student Data Management
- Upload CSV files with student data
- View and edit individual student records
- Track admission probability scores
- Monitor communication history

#### 2. AI Predictions
- Generate admission probability scores
- View prediction factors and recommendations
- Refresh predictions with latest data
- Export prediction reports

#### 3. Messaging System
- Create message templates
- Send bulk messages to students
- Track delivery status
- View communication history

#### 4. Analytics & Reporting
- View admission funnel analysis
- Monitor department-wise performance
- Track monthly trends
- Generate comprehensive reports

## 🏗️ Project Structure

\`\`\`
agetic-ai-dypcet/
├── Frontend/                      # React (Vite) frontend
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── api/client.js
│       ├── modules/auth/AuthContext.jsx
│       ├── components/ProtectedRoute.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Login.jsx
│       │   ├── Students.jsx
│       │   ├── Upload.jsx
│       │   ├── Analytics.jsx
│       │   ├── Messages.jsx
│       │   └── Predictions.jsx
│       └── styles.css
├── Backend/                       # Express.js backend
│   ├── server.js
│   └── src/
│       ├── middleware/auth.js
│       ├── models/
│       │   ├── User.js
│       │   └── Student.js
│       └── routes/
│           ├── auth.js
│           ├── students.js
│           ├── analytics.js
│           ├── messages.js
│           └── ai.js
└── README.md
\`\`\`

### Routing and Endpoints
- Frontend routes are defined with React Router in Frontend/src/App.jsx:
  - /dashboard, /students, /upload, /analytics, /messages, /predictions (all protected), and /login
- Backend REST API endpoints (served at http://localhost:5000/api):
  - Auth: POST /api/auth/register, POST /api/auth/login
  - Students: GET/POST/PUT/DELETE /api/students, POST /api/students/upload
  - Analytics: GET /api/analytics/dashboard
  - Messages: GET /api/messages/templates, POST /api/messages/send
  - AI: POST /api/ai/predict-admission

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

\`\`\`env
# Database
MONGODB_URI=mongodb://localhost:27017/agetic-ai

# Authentication
JWT_SECRET=your-super-secret-jwt-key

# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password

# Twilio Configuration
TWILIO_SID=your-twilio-account-sid
TWILIO_TOKEN=your-twilio-auth-token
TWILIO_PHONE=+1234567890

# Server Configuration
PORT=5000
\`\`\`

### CSV Upload Format
When uploading student data, ensure your CSV file has these columns:
- `name` - Full name of the student
- `email` - Valid email address
- `phone` - 10-digit mobile number
- `percentile` - CET percentile score (0-100)
- `department` - Preferred department
- `applicationId` - Unique application identifier (optional)

## 🚀 Deployment

### Frontend (Static hosting e.g., Vercel/Netlify)
1. From Frontend/, build the app:
   \`\`\`bash
   npm run build
   \`\`\`
2. Deploy the dist/ folder to your static host (configure API base URL or proxy).

### Backend (Railway/Render/Heroku)
1. Deploy the Backend/ folder as a Node service
2. Set environment variables from your .env
3. Ensure CORS allows your frontend origin
4. Update Frontend to use VITE_API_BASE_URL if no proxy is used

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- DYPCET Kolhapur for the project requirements
- React.js and Next.js communities for excellent documentation
- Tailwind CSS for the utility-first approach
- MongoDB for flexible data storage
- All open-source contributors who made this project possible

## 📞 Support

For support and queries, please contact:
- **Email:** support@dypcet.edu.in
- **Phone:** +91-231-2601234
- **Address:** DYPCET, Kolhapur, Maharashtra, India

---

**Built with ❤️ for DYPCET Kolhapur**
