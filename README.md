# Receipt Scanner & Expense Tracker

A modern, mobile-first web application for tracking grocery expenses through OCR-powered receipt scanning. Features a dark theme with vibrant highlights inspired by modern fintech apps.

![App Preview](https://img.shields.io/badge/Status-Live-brightgreen)

## ✨ Features

### 📱 Mobile-First Design
- Dark theme with electric blue and neon green accents
- Responsive design optimized for mobile devices
- Bottom navigation for easy thumb navigation
- Touch-friendly interface with large tap targets

### 📸 OCR Receipt Scanning
- Camera integration for real-time receipt scanning
- OCR text extraction using Tesseract.js
- Automatic item categorization with keyword matching
- Support for image uploads from gallery

### 📊 Analytics & Insights
- Category-based spending breakdown
- Weekly spending trends
- Monthly budget tracking with progress indicators
- Visual charts and progress bars

### 🏷️ Smart Categorization
- 10 predefined categories (Produce, Dairy, Meat & Seafood, etc.)
- Automatic categorization based on item keywords
- Visual category icons with color coding
- Spending percentage calculations

### 💾 Data Management
- In-memory storage for fast development
- Complete CRUD operations for receipts and items
- Export functionality (planned)
- Data persistence ready for database integration

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Vite** for fast development and building
- **Wouter** for lightweight routing
- **TanStack Query** for server state management
- **shadcn/ui** components with Radix UI primitives
- **Tailwind CSS** for styling
- **Chart.js** for data visualization
- **Tesseract.js** for OCR processing

### Backend
- **Express.js** with TypeScript
- **Multer** for file upload handling
- **Zod** for schema validation
- **Drizzle ORM** ready for database integration
- RESTful API design

### Database (Ready for Production)
- **Neon Database** (PostgreSQL) integration prepared
- **Drizzle ORM** with type-safe queries
- Schema-first approach with migrations

## 🚀 Getting Started

### Prerequisites
- Node.js 20 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/receipt-tracker.git
cd receipt-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5000`

### Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run type checking
npm run type-check
```

## 📱 App Structure

### Pages
- **Home** - Dashboard with spending overview and quick actions
- **Analytics** - Detailed spending analysis with charts
- **Receipts** - Complete list of scanned receipts
- **Settings** - Budget settings and app preferences

### Key Components
- **CameraModal** - Receipt scanning interface
- **ProcessingModal** - OCR processing feedback
- **BottomNavigation** - Main app navigation
- **SpendingChart** - Interactive spending trends
- **CategoryIcon** - Color-coded category indicators

## 🎨 Design System

### Colors
- **Background**: Dark slate (`hsl(222, 23%, 11%)`)
- **Cards**: Lighter slate (`hsl(220, 13%, 18%)`)
- **Primary**: Electric blue (`hsl(207, 90%, 54%)`)
- **Secondary**: Neon green (`hsl(142, 71%, 45%)`)
- **Accent**: Bright orange (`hsl(21, 90%, 48%)`)

### Typography
- **Font**: Inter system font stack
- **Responsive**: Mobile-optimized text sizes
- **Contrast**: WCAG compliant contrast ratios

## 🔧 Configuration

### Environment Variables
```env
NODE_ENV=development
DATABASE_URL=your_database_url (for production)
```

### Customization
- Modify categories in `server/storage.ts`
- Update color scheme in `client/src/index.css`
- Adjust OCR settings in `client/src/lib/ocr.ts`

## 📊 API Endpoints

### Receipts
- `GET /api/receipts` - Get all receipts with items
- `POST /api/receipts` - Create new receipt with OCR
- `PATCH /api/receipts/:id` - Update receipt
- `DELETE /api/receipts/:id` - Delete receipt

### Analytics
- `GET /api/analytics/category-spending` - Category breakdown
- `GET /api/analytics/spending-trends` - Weekly trends
- `GET /api/analytics/monthly-total` - Monthly totals

### Categories & Budget
- `GET /api/categories` - Get all categories
- `GET /api/budget/:month` - Get monthly budget
- `POST /api/budget` - Create/update budget

## 🏗️ Architecture

### Frontend Architecture
- Component-based with React 18
- Type-safe with TypeScript throughout
- Responsive design with Tailwind CSS
- State management with TanStack Query
- Client-side routing with Wouter

### Backend Architecture
- Express.js RESTful API
- Repository pattern with storage abstraction
- Zod schema validation
- Multer file upload handling
- Session-based authentication ready

### Data Flow
1. User scans receipt with camera
2. OCR extracts text from image
3. Parser extracts items and totals
4. Items automatically categorized
5. Data stored and analytics updated
6. Real-time UI updates via queries

## 🚀 Deployment

### Replit Deployment
The app is optimized for Replit deployment with:
- Automatic dependency management
- Environment variable configuration
- Built-in database integration
- One-click deployment

### Production Considerations
- Add database persistence with Neon
- Configure proper error handling
- Set up monitoring and logging
- Add authentication system
- Optimize OCR performance

## 🔐 Security

- Input validation with Zod schemas
- File upload restrictions
- Environment variable protection
- CORS configuration ready
- XSS protection through React

## 🧪 Testing

Testing setup ready for:
- Unit tests with Jest
- Component tests with React Testing Library
- E2E tests with Playwright
- API tests with Supertest

## 📈 Performance

- Lazy loading of components
- Optimized image processing
- Efficient query caching
- Minimal bundle size with Vite
- Progressive enhancement

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tesseract.js](https://tesseract.projectnaptha.com/) for OCR functionality
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Tailwind CSS](https://tailwindcss.com/) for styling system

## 📞 Support

For support, email support@receipttracker.com or create an issue in this repository.

---

Built with ❤️ for better expense tracking