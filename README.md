# Random Users UI

Deployment link-https://random-user-ui-eosin.vercel.app/

A simple web application that fetches and displays random users in a clean, responsive card layout.

## 🎯 Features

- **Random User Fetching**: Retrieves random user data from the FreeAPI
- **Responsive Design**: Grid layout that adapts to different screen sizes
- **User Cards**: Displays user profile pictures, names, and email addresses
- **Error Handling**: Gracefully handles API errors with user-friendly messages
- **Lightweight**: No external dependencies, pure HTML/CSS/JavaScript

## 🚀 How It Works

1. The application fetches random user data from [FreeAPI](https://freeapi.app)
2. Extracts user information from the API response with robust parsing
3. Renders each user as a stylized card with:
   - Profile picture (circular avatar)
   - Full name
   - Email address
4. Cards are displayed in a responsive grid that automatically adjusts to screen size

## 📁 Project Structure

```
random-user-ui/
├── index.html      # HTML structure
├── script.js       # JavaScript logic for fetching and rendering users
├── style.css       # Styling and responsive layout
└── README.md       # This file
```

## 🔧 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge, etc.)

### Running the Application

1. Open `index.html` in your web browser
   - Simply double-click the file, or
   - Open it through your browser's File menu

2. The page will automatically load and display random users

### Alternative - Local Server

For better performance and to avoid potential CORS issues:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Then open http://localhost:8000 in your browser
```

## 🎨 Styling

The application uses a clean, modern design with:
- Light gray background (#f4f6f8)
- White card containers with subtle shadows
- Responsive grid layout (minimum 250px per card)
- Circular user avatars
- Clear typography using Arial font

## 🔌 API

This project uses the **FreeAPI** public endpoint:
- **URL**: `https://api.freeapi.app/api/v1/public/randomusers`
- **Method**: GET
- **Response**: JSON array of random user objects

## 🐛 Error Handling

If the API is unavailable or returns an unexpected format, the application displays a user-friendly error message instead of crashing.

## 📝 License

This project is free to use and modify for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📧 Support

If you encounter any issues, please check:
1. Your internet connection
2. The API status at https://freeapi.app
3. Browser console for error messages (F12 → Console tab)
