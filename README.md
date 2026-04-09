# AI Email Rewriter

A powerful AI-powered email rewriting tool designed to help CRM applications improve lead generation. This project uses Angular for the frontend and Python Flask with Google Gemini AI for the backend.

## Features

- ✨ **AI-Powered Email Rewriting**: Transform your emails using Google Gemini AI
- 🎯 **Multiple Tones**: Choose from Professional, Friendly, Persuasive, or Casual
- 🎯 **Purpose-Based Rewriting**: Optimize for Lead Generation, Follow Up, Introduction, or Proposal
- 💡 **Smart Suggestions**: Get AI-powered suggestions to improve your emails
- 📋 **Copy to Clipboard**: Easy copy functionality for rewritten emails
- 🎨 **Modern UI**: Beautiful, responsive design

## Project Structure

```
ai-email-rewriter/
├── frontend/          # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   └── email-rewriter/
│   │   │   └── services/
│   │   ├── styles.css
│   │   └── index.html
│   ├── package.json
│   └── angular.json
├── backend/           # Flask API with Gemini AI
│   ├── app.py
│   ├── requirements.txt
│   └── .env.example
└── README.md
```

## Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Python** (v3.8 or higher) and **pip**
- **Google Gemini API Key** - Get one from [Google AI Studio](https://makersuite.google.com/app/apikey)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

5. Edit `.env` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   PORT=5000
   ```

6. Run the Flask server:
   ```bash
   python app.py
   ```

   The backend will be running on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm start
   ```

   The frontend will be running on `http://localhost:4200`

   Note: If you're using Angular CLI for the first time, you may need to install it globally:
   ```bash
   npm install -g @angular/cli
   ```

## Usage

1. **Start the Backend**: Make sure the Flask server is running on port 5000
2. **Start the Frontend**: Run the Angular development server
3. **Open Browser**: Navigate to `http://localhost:4200`
4. **Enter Email**: Type or paste your email in the text area
5. **Select Options**: Choose the desired tone and purpose
6. **Rewrite**: Click "✨ Rewrite Email" to get an AI-rewritten version
7. **Get Suggestions**: Click "💡 Get Suggestions" for improvement tips
8. **Copy**: Use the copy button to copy the rewritten email

## API Endpoints

### Health Check
- **GET** `/health` - Check API status

### Rewrite Email
- **POST** `/api/rewrite-email`
  - Body: `{ "email": "string", "tone": "string", "purpose": "string" }`
  - Response: `{ "success": true, "original_email": "...", "rewritten_email": "...", "tone": "...", "purpose": "..." }`

### Get Suggestions
- **POST** `/api/suggest-improvements`
  - Body: `{ "email": "string" }`
  - Response: `{ "success": true, "suggestions": "..." }`

## Configuration

### Backend Configuration

Edit `backend/.env`:
- `GEMINI_API_KEY`: Your Google Gemini API key (required)
- `PORT`: Server port (default: 5000)

### Frontend Configuration

To change the API URL, edit `frontend/src/app/services/email.service.ts`:
```typescript
private apiUrl = 'http://localhost:5000/api';
```

## Troubleshooting

### Backend Issues

- **"GEMINI_API_KEY not found"**: Make sure you've created a `.env` file with your API key
- **Port already in use**: Change the `PORT` in `.env` or stop the process using port 5000
- **Module not found**: Run `pip install -r requirements.txt` again

### Frontend Issues

- **Cannot connect to backend**: Ensure the Flask server is running on port 5000
- **CORS errors**: The backend has CORS enabled, but make sure the API URL matches
- **Build errors**: Make sure you've run `npm install` and have the correct Node.js version

## Technology Stack

- **Frontend**: Angular 17, TypeScript, CSS3
- **Backend**: Python 3, Flask, Flask-CORS
- **AI**: Google Gemini Pro API
- **Styling**: Custom CSS with modern design principles

## Future Enhancements

- [ ] Email templates library
- [ ] Save rewritten emails
- [ ] Multiple language support
- [ ] Email analytics and metrics
- [ ] Integration with popular CRM systems
- [ ] Batch email rewriting
- [ ] Email validation

## License

This project is a demo application for educational purposes.

## Contributing

Feel free to submit issues and enhancement requests!

