# NPM Packages Required for UUA

## Backend Dependencies

### Production Dependencies
```bash
npm install express@^4.18.2
npm install cors@^2.8.5
npm install dotenv@^16.3.1
npm install multer@^1.4.5-lts.1
npm install helmet@^7.1.0
```

### Development Dependencies
```bash
npm install --save-dev nodemon@^3.0.1
```

## Frontend Dependencies

### Production Dependencies
```bash
npm install @angular/animations@^20.3.0
npm install @angular/cdk@^20.3.0
npm install @angular/material@^20.3.0
npm install @angular/platform-browser-dynamic@^20.3.0
```

### Development Dependencies
```bash
npm install --save-dev tailwindcss@^3.3.6
npm install --save-dev postcss@^8.4.32
npm install --save-dev autoprefixer@^10.4.16
```

## Installation Commands

### Backend Setup
```bash
cd backend
npm install
```

### Frontend Setup
```bash
cd frontend
npm install
```

## Package Purposes

**Backend:**
- `express`: Web framework for Node.js
- `cors`: Enable cross-origin requests from frontend
- `dotenv`: Environment variable management
- `multer`: File upload handling (future feature)
- `helmet`: Security headers
- `nodemon`: Development auto-restart

**Frontend:**
- `@angular/animations`: Angular animations
- `@angular/cdk`: Component dev kit
- `@angular/material`: Material Design components
- `tailwindcss`: Utility-first CSS framework
- `postcss`: CSS processing
- `autoprefixer`: CSS vendor prefixes

All other Angular dependencies are included in the generated project.