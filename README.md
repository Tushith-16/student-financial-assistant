# 🎓 Student Financial Assistant

> A modern, beginner-friendly web application designed for college students to navigate personal finance, scholarships, education loans, budgeting, beginner investing, and cyber fraud prevention.

---

## 🌟 Key Features

The application provides eight dedicated modules easily accessible via a responsive sidebar:

1. **🤖 AI Chatbot**
   - Answers student queries regarding Indian scholarships, loans, budgeting, and savings.
   - Built-in **Offline Curated Knowledge Engine** works immediately with zero configuration.
   - Optional toggle for **Google Gemini AI** via the in-app settings modal or `.env.local` without exposing private keys.

2. **🎓 Scholarships Directory**
   - Curated catalog of authentic Indian scholarships (NSP Central Sector Scheme, AICTE Pragati for Girls, Post-Matric Welfare, Reliance Foundation, Tata Capital Pankh).
   - Filter by category and search by keyword.
   - Direct links to official government and CSR portals (e.g., `scholarships.gov.in`).
   - Clear guidelines and scam prevention notices.

3. **🏛️ Education Loans & EMI Calculator**
   - Simple explanations of Indian education loan regulations: zero-collateral limits up to ₹7.5 Lakhs, moratorium periods (grace period), and Section 80E tax deductions.
   - Fully interactive **Loan EMI Calculator**: adjusts principal, annual interest rate, and tenure with sliders.
   - Displays monthly EMI, total interest, total amount, visual proportion bar, and year-by-year amortization schedule.

4. **💰 Save Money (Student Budget Calculator)**
   - Enter monthly allowance / stipend and track expenses across college categories (mess, canteen, travel, books, internet, entertainment).
   - Add/remove custom expense categories.
   - Real-time remaining balance calculation and savings goal progress meter.

5. **📈 Beginner Investing Guide**
   - Plain-English explanations of Savings Accounts, Recurring Deposits (RDs), Fixed Deposits (FDs), Mutual Funds, and Systematic Investment Plans (SIPs).
   - Objective pros, cons, and risk levels without promising unrealistic returns.
   - Interactive **SIP & Compounding Visualizer** demonstrating the power of early investing over college years.

6. **📋 My Financial Plan**
   - Automated personalized student planner: input your allowance, living setup (hostel vs day scholar), and primary goal (e.g. laptop or semester fees).
   - Automatically generates a 50/30/20 budget breakdown, milestone achievement timeline, and printable summary.

7. **📚 Financial Literacy & Knowledge Quiz**
   - 4 digestible lessons on the 50/30/20 rule, compounding math, emergency cushions, and responsible borrowing / CIBIL health.
   - Live interactive Compound Interest slider playground.
   - 4-question student self-assessment quiz with immediate feedback and celebratory effects.

8. **🛡️ Scam Awareness & Cyber Safety**
   - Detailed breakdowns of the 5 most common scams targeting Indian college students (fake scholarship fees, predatory 7-day loan apps, UPI "enter PIN to receive" phishing, Telegram prepaid task jobs).
   - Interactive **"Scam Detector" Tool**: paste suspicious SMS or offer messages to scan for fraud keywords.
   - Quick access to official emergency numbers (**1930 Cyber Crime Helpline** and `cybercrime.gov.in`).

---

## 🚀 How to Run the Project

### 1. Prerequisites
- **Node.js**: Installed in your environment.

### 2. Start the Development Server
Open PowerShell or your terminal in this project folder and run:
```bash
npm run dev
```

The application will start immediately. Open your browser and navigate to:
```
http://localhost:5173/
```

### 3. Build for Production (Optional)
To verify or create an optimized production build:
```bash
npm run build
```

---

## 🔑 Optional: Connecting Live Google Gemini AI

The application includes an **offline student knowledge engine** that works out of the box with zero setup. 

If you would like to test live generative AI responses:
1. Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Click the **"AI Settings"** button in the top navigation bar or sidebar of the app.
3. Paste your API key and click **Save Settings**.
4. The key is stored locally in your browser (`localStorage`) and is never shared or exposed in backend servers.

---

## 🛠️ Technology Stack
- **Frontend Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v3 with PostCSS & Autoprefixer
- **Icons**: Lucide React
- **Animations & Effects**: Canvas Confetti & CSS3 Transitions
