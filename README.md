# NGO Transparency System 🌍

A modern, blockchain-inspired donation tracking platform that ensures complete transparency and accountability for NGO contributions.

## ✨ Features

### 🎨 User Interface
- **Landing Page** - Professional hero section with feature overview
- **Admin Login** - Secure authentication for admins
- **Dashboard** - Real-time analytics and donation metrics
- **Blockchain Records** - Visual representation of all donations
- **Add Donation** - Simple form to record new donations
- **Verify Donation** - Hash-based verification system

### 📊 Core Features
- **Real-time Analytics**
  - Total donations tracking
  - Donor count metrics
  - Money, food, and clothing distribution
  - Pie chart visualization

- **Blockchain System**
  - Cryptographic hash generation
  - Block chaining with previous hash references
  - Genesis block initialization
  - Immutable donation records

- **Donation Management**
  - Add donations with type (Money/Food/Clothing)
  - Track donor information
  - Automatic blockchain hash generation
  - Timestamp recording

- **Verification System**
  - Hash-based donation lookup
  - Immediate verification feedback
  - Detailed donation information display

### 🎯 Design
- **Modern UI** - Fintech-inspired dashboard style
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Professional Color Scheme** - Green, cream, and warm beige
- **Rounded Cards** - Soft shadows and smooth transitions
- **Clean Typography** - Easy to read and navigate

## 🚀 Tech Stack

### Frontend
- **React 19.2.0** - UI library
- **TypeScript** - Type safety
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Radix UI** - Accessible component library
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **React Router** - Navigation
- **Sonner** - Toast notifications

### Backend
- **Python 3.x** - Programming language
- **Flask 3.0.0** - Web framework
- **Flask-CORS 4.0.0** - Cross-origin support

## 📋 Project Structure

```
cep-project/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── pages/           # Page components
│   │   │   ├── Landing.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── BlockchainRecords.tsx
│   │   │   ├── AddDonation.tsx
│   │   │   └── VerifyDonation.tsx
│   │   ├── components/      # Reusable components
│   │   │   ├── Layout.tsx
│   │   │   └── ui/         # UI component library
│   │   ├── utils/          # Utility functions
│   │   │   └── blockchain.ts
│   │   ├── App.tsx
│   │   ├── routes.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── backend/                  # Python Flask application
│   ├── app.py              # Main Flask application
│   ├── blockchain.py       # Blockchain logic (ready for implementation)
│   ├── models.py           # Data models (ready for implementation)
│   └── requirements.txt     # Python dependencies
│
├── .gitignore
├── README.md
└── .git                    # Git repository
```

## 🛠️ Installation

### Prerequisites
- **Node.js 16+** and **npm**
- **Python 3.8+**
- **Git**

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create a virtual environment (optional but recommended):
```bash
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install Node dependencies:
```bash
npm install
```

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
python app.py
```
Backend runs on: `http://127.0.0.1:5000`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:5173`

## 📦 Available Scripts

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend

- `python app.py` - Start Flask development server

## 🔐 Demo Credentials

For testing the admin login:
- **Email:** `demo@ngo.org`
- **Password:** `demo123`

## 💾 Sample Data

The system comes with sample donations pre-loaded:
- John Smith - $500 (Money)
- Sarah Johnson - 25 kg (Food)
- Michael Chen - 15 items (Clothing)
- Emily Davis - $1000 (Money)
- David Wilson - 50 kg (Food)

## 🌐 API Endpoints

### Donations
- `GET /donations` - Get all donations
- `POST /donations` - Add new donation

## 🎨 Color Scheme

- **Primary Green:** `#7B9579`
- **Accent Warm:** `#E6BB96`
- **Secondary Rose:** `#BE9A98`
- **Light Cream:** `#EACFA5`

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend directory (if needed):
```
VITE_API_URL=http://127.0.0.1:5000
```

## 📚 Documentation

### Blockchain System
The system uses a simplified blockchain model where:
1. Each donation is a "block" containing donor info, type, amount, and timestamps
2. Each block contains a hash of its contents
3. Each block (except genesis) references the previous block's hash
4. This creates an immutable chain of donations

### Hash Verification
Users can verify donations by:
1. Going to the Verify Donation page
2. Entering the transaction hash
3. The system looks up the donation and displays its details

## 🤝 Contributing

To contribute to this project:
1. Create a new branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Commit: `git commit -m 'Add your feature'`
4. Push: `git push origin feature/your-feature`
5. Create a pull request

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created with ❤️ for NGO Transparency and Accountability

## 📞 Support

For support, issues, or suggestions:
- Create an issue on GitHub
- Contact the development team

---

**Built with modern web technologies for transparency and trust.** 🌟
