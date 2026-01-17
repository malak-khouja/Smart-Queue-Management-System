# Smart Queue Management System

A modern, full-stack queue management system designed to streamline customer service operations across multiple sectors and services.

## 📋 Overview

The Smart Queue Management System is a web-based application that allows organizations to efficiently manage customer queues, issue tickets, and track service requests. The system supports multiple sectors and services, enabling better organization and reduced wait times.

## 🔗 Quick Links

- 📦 **Repository**: [GitHub](https://github.com/malak-khouja/Smart-Queue-Management-System)
- 🌐 **Live Demo**: [View Live](https://filedattenteintelligente.netlify.app/)

## ✨ Features

- **User Authentication**: Secure login and signup for clients and personnel
- **Multi-Sector Support**: Organize queues by different sectors
- **Service Categories**: Multiple service types within each sector
- **Ticket Management**: Generate and track service tickets
- **Real-time Queue Status**: Monitor queue positions and wait times
- **User Profiles**: Personalized user accounts and preferences
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

### Frontend
- **React** with TypeScript
- **CSS** for styling
- Modern component architecture
- Type-safe development

### Backend
- **Node.js** with Express.js
- **MongoDB** for data persistence
- JWT-based authentication
- RESTful API architecture

## 📁 Project Structure

```
Smart Queue Management System/
├── frontend/                 # React TypeScript application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Auth/        # Authentication components
│   │   │   ├── Queue/       # Queue management components
│   │   │   └── Shared/      # Shared components (Navbar, Footer)
│   │   ├── pages/           # Main application pages
│   │   ├── services/        # API service layer
│   │   └── types/           # TypeScript type definitions
│   └── public/              # Static assets
│
├── backend/                 # Node.js Express server
│   ├── config/              # Database configuration
│   ├── middleware/          # Authentication middleware
│   ├── models/              # MongoDB schemas
│   │   ├── client.js
│   │   ├── personnel.js
│   │   ├── queue.js
│   │   └── ticket.js
│   └── routes/              # API endpoints
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Smart Queue Management System"
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   The server will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The application will open at `http://localhost:3000`

### Building for Production

**Frontend Build**
```bash
cd frontend
npm run build
```

The production build will be created in the `build/` directory.

## 📡 API Endpoints

### Authentication
- `POST /api/client/signup` - Register new client
- `POST /api/client/login` - Client login
- `POST /api/personnel/signup` - Register new personnel
- `POST /api/personnel/login` - Personnel login

### Queue Management
- `GET /api/queue` - Get all queues
- `POST /api/queue` - Create new queue
- `PUT /api/queue/:id` - Update queue
- `DELETE /api/queue/:id` - Delete queue

### Ticket Management
- `GET /api/ticket` - Get all tickets
- `POST /api/ticket` - Create new ticket
- `PUT /api/ticket/:id` - Update ticket status
- `DELETE /api/ticket/:id` - Delete ticket

## 🔐 Authentication

The system uses JWT (JSON Web Tokens) for secure authentication. Tokens are required for protected routes and must be included in the Authorization header:

```
Authorization: Bearer <token>
```

## 👥 User Roles

- **Client**: Can join queues, view ticket status, and manage profile
- **Personnel**: Can manage queues, process tickets, and view analytics

## 🎨 Key Components

### Frontend Components
- **Login/Signup**: User authentication forms
- **QueueCard**: Display queue information
- **SectorDropdown**: Sector selection
- **ServiceDropdown**: Service selection
- **Navbar/Footer**: Shared navigation components

### Backend Models
- **Client**: User information and credentials
- **Personnel**: Staff member data
- **Queue**: Queue configuration and status
- **Ticket**: Service ticket details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 📞 Contact

For questions or support, please visit the Contact page in the application.

---

**Built with ❤️ for better customer service experiences**

