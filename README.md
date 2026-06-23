# Super App

A modern React-based Super App that combines user onboarding, personalized content, productivity tools, and entertainment discovery in a single dashboard.

## Features

### User Registration

* Register with Name, Username, Email, and Mobile Number
* Form validation for required fields
* User data managed using Zustand

### Category Selection

* Select entertainment categories based on interests
* Minimum 3 categories required to proceed
* Selected categories stored globally using Zustand

### Super Dashboard

* User profile display
* Live Weather Widget
* Latest News Feed
* Countdown Timer
* Notes Widget with Local Storage persistence

### Entertainment Discovery

* Fetch movies based on selected interests
* Movie cards with interactive UI
* Movie details modal popup

## Tech Stack

* React
* Vite
* Tailwind CSS
* React Router DOM
* Zustand
* Axios

## APIs Used

### Weather API

OpenWeatherMap API

### News API

NewsAPI

### Movies API

OMDb API

## State Management

Zustand is used for:

* User information
* Selected categories
* Global state sharing across pages

## Local Storage

The application stores:

* User Notes
* Persistent dashboard content

## Installation

1. Clone the repository

```bash
git clone <repository-url>
```

2. Navigate to the project

```bash
cd super-app
```

3. Install dependencies

```bash
npm install
```

4. Create a .env file in the root directory

```env
VITE_WEATHER_API_KEY=your_key
VITE_NEWS_API_KEY=your_key
VITE_OMDB_API_KEY=your_key
```

5. Run the application

```bash
npm run dev
```

## Project Structure

```text
super-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── RegistrationForm.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── WeatherWidget.jsx
│   │   ├── NewsWidget.jsx
│   │   ├── TimerWidget.jsx
│   │   ├── NotesWidget.jsx
│   │   ├── MovieCard.jsx
│   │   └── MovieModal.jsx
│   ├── pages/
│   │   ├── Register.jsx
│   │   ├── Categories.jsx
│   │   ├── Dashboard.jsx
│   │   └── Movies.jsx
│   ├── services/
│   │   ├── weatherApi.js
│   │   ├── newsApi.js
│   │   └── movieApi.js
│   ├── store/
│   │   └── useStore.js
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Future Improvements

* User authentication with backend
* Dark/Light theme support
* Movie recommendations using AI
* Personalized news feed
* Responsive mobile enhancements

## Author

Vikas Akula
