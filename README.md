Overview
NashPay Frontend aik enterprise-grade Dashboard aur Checkout system hai jo merchants aur customers ko aik seamless digital payment experience faraham krta hai. Ye application Angular 21 kay latest features par mabni hai, jo performance aur high-scalability ko mad-e-nazar rakh kr build ki gai hai.

Technology,Badge,Category,Version
Angular,,Core Framework,21.2.0
Tailwind CSS,,UI Styling,4.1.12
TypeScript,,Programming,~5.9.2
RxJS,,Reactive Logic,~7.8.0
Vitest,,Unit Testing,^4.0.8

📂 Logical Project Structure
Bash
src/app/
├── 🛡️ guards/        # Route access control (Auth/Role)
├── 🏗️ layouts/       # Master shells (Admin, Customer, Public)
├── 📦 modules/       # Feature-based lazy loaded modules
│   ├── 💳 checkout/   # Public payment flow
│   ├── 📊 dashboard/  # Merchant & Admin insights
│   └── 🏠 landing/    # Marketing homepage
├── 🤝 shared/        # Reusable core assets
│   ├── 🧩 components/ # UI Elements (Navbar, Sidebar)
│   ├── 🔌 interceptors/# JWT & Error handling
│   └── ⚙️ services/    # Business logic & API calls
└── 📄 models/        # Strict TypeScript interfaces
✨ Key Features & Portals
🏢 Merchant Dashboard
Live Stats: Real-time revenue tracking aur balance management.

Developer Tools: API Key generation aur management.

Settlements: Direct bank withdrawal requests.

👤 Customer Portal
Digital Wallet: Wallet ledger history aur balance maintenance.

Quick Pay: "Pay with NashPay" integration for swift payments.

👑 Admin Command Center
User Management: Full control over merchants and customers.

Fraud Detection: Transaction monitoring across the platform.

KYC Review: Merchant document verification workflow.

🔐 Security & Integration
Authentication Flow
JWT Storage: Tokens are securely managed in localStorage.

Auto-Injection: AuthInterceptor automatically adds Bearer headers to all requests.

Guarded Routes: Role-based access ensures Admin can't access Customer data and vice versa.

API Integration
Frontend connects with the .NET 10 Backend at:

http://localhost:5000/api

🚀 Getting Started
1. Install Dependencies
Bash
npm install
2. Launch Development
Bash
ng serve
Open http://localhost:4200/ to see NashPay in action!

3. Testing & Formatting
Bash
# Run Vitest suite
ng test

# Format code with Prettier
npx prettier --write .
📅 Roadmap (Phase 2)
🔄 Refunds & Disputes: Complete automated chargeback workflow.

📜 Audit Logs: Track every action for security compliance.

🎨 White-labeling: Theme customization for merchants.

📱 PWA Support: Installable mobile application experience.
