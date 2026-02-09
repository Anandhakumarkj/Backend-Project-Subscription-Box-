# Subscription Box Service

A full-stack web application for managing subscription box services with user authentication, product management, and order processing.

## 🚀 Features

- **User Authentication**: Secure login/register system with JWT
- **Product Management**: Browse and select subscription boxes
- **Order Processing**: Secure checkout and order management
- **Responsive Design**: Modern UI with Tailwind CSS
- **Real-time Updates**: Dynamic content updates

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling framework
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
subscription-box/
├── client/
│   ├── public/
│   │   ├── index.html        # Complete responsive HTML
│   │   └── ...              # Other static files
│   ├── src/
│   │   ├── components/      # All React components
│   │   ├── context/         # Auth context
│   │   ├── services/        # API services
│   │   ├── App.js           # Main app
│   │   └── index.js         # Entry point
│   └── package.json
├── server/
│   ├── models/              # MongoDB models
│   ├── routes/              # Express routes
│   ├── middleware/          # Auth middleware
│   ├── app.js               # Express setup
│   ├── .env                 # Environment vars
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd subscription-box
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   cd server
   npm install
   
   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment variables
   cd ../server
   cp env.example .env
   
   # Edit .env with your configuration
   nano .env
   ```

4. **Database Setup**
   - Ensure MongoDB is running locally or update the connection string in `.env`
   - The application will automatically create collections

### Running the Application

1. **Start the server**
   ```bash
   cd server
   npm start
   # Server will run on http://localhost:5000
   ```

2. **Start the client**
   ```bash
   cd client
   npm start
   # Client will run on http://localhost:3000
   ```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Cancel order

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/subscription-box
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:3000
```

## 🎨 Customization

### Styling
- The application uses Tailwind CSS for styling
- Custom colors and animations are defined in `client/public/index.html`
- Component-specific styles can be added using Tailwind classes

### Adding New Features
1. Create new components in `client/src/components/`
2. Add routes in `client/src/App.js`
3. Create API endpoints in `server/routes/`
4. Add models in `server/models/`

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the React app: `npm run build`
2. Deploy the `build` folder

### Backend (Heroku/Railway)
1. Set environment variables
2. Deploy the server directory
3. Update CORS origin in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@subscription-box.com or create an issue in the repository. 