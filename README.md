# Weather Dashboard

A modern, responsive weather dashboard built with React and TypeScript that provides real-time weather data and forecasts using the OpenWeatherMap API.

## ✨ Features

### 🌤️ Weather Data
- **Real-time Weather**: Current weather conditions with live updates
- **5-Day Forecast**: Extended weather predictions with daily breakdowns
- **Detailed Metrics**: Temperature, humidity, wind speed, pressure, visibility
- **Weather Icons**: Visual representations of current conditions
- **Sunrise/Sunset**: Daily sun cycle information

### 🗺️ Location Services
- **City Search**: Search weather by city name worldwide
- **Geolocation**: Automatic weather detection for current location
- **Global Coverage**: Support for cities and locations worldwide

### 🎨 User Interface
- **Modern Design**: Glass-morphism UI with gradient backgrounds
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects and loading transitions
- **Dark Theme**: Beautiful dark interface with high contrast
- **Accessibility**: Screen reader friendly with proper ARIA labels

### ⚡ Performance
- **Auto-refresh**: Weather data updates every 10 minutes
- **Fast Loading**: Optimized API calls and caching
- **Error Handling**: Graceful error states with retry options
- **Loading States**: Visual feedback during data fetching

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- OpenWeatherMap API key (free registration required)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get OpenWeatherMap API Key**
   - Visit [OpenWeatherMap API](https://openweathermap.org/api)
   - Sign up for a free account
   - Navigate to API Keys section
   - Copy your API key

4. **Configure Environment Variables**
   ```bash
   # Create .env file in project root
   cp .env.example .env
   
   # Add your API key to .env file
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

6. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - The dashboard will load with default weather for New York

## 🛠️ Technology Stack

### Frontend Framework
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with full IntelliSense
- **Vite** - Fast build tool and development server

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons
- **CSS Animations** - Smooth transitions and hover effects

### API Integration
- **OpenWeatherMap API** - Reliable weather data provider
- **Fetch API** - Native browser HTTP client
- **Error Boundaries** - Graceful error handling

### Development Tools
- **ESLint** - Code linting and quality checks
- **TypeScript Compiler** - Type checking and compilation
- **PostCSS** - CSS processing and optimization

## 📁 Project Structure

```
weather-dashboard/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── CurrentWeather.tsx
│   │   ├── WeatherForecast.tsx
│   │   ├── SearchInput.tsx
│   │   ├── WeatherCard.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorMessage.tsx
│   ├── hooks/            # Custom React hooks
│   │   └── useWeatherData.ts
│   ├── services/         # API services
│   │   └── weatherService.ts
│   ├── types/           # TypeScript type definitions
│   │   └── weather.ts
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── .env.example         # Environment variables template
├── package.json         # Project dependencies
└── README.md           # Project documentation
```

## 🎯 Usage Guide

### Searching for Weather
1. **By City Name**: Type any city name in the search bar and press Enter
2. **By Location**: Click the location pin icon (📍) to use your current location
3. **Popular Cities**: Try searching for "London", "Tokyo", "New York", "Paris"

### Understanding Weather Data
- **Temperature**: Displayed in Celsius with "feels like" temperature
- **Weather Conditions**: Descriptive text with matching weather icons
- **Wind**: Speed in km/h with direction indicator
- **Humidity**: Percentage of moisture in the air
- **Pressure**: Atmospheric pressure in hPa
- **Visibility**: How far you can see in kilometers

### Location Permission
If location access is denied:
1. Look for the location icon in your browser's address bar
2. Click it and select "Allow" for location access
3. Refresh the page and try the location feature again

## 🔧 Configuration

### Environment Variables
```bash
# Required: OpenWeatherMap API Key
VITE_OPENWEATHER_API_KEY=your_api_key_here

# Optional: Default city (defaults to "New York")
VITE_DEFAULT_CITY=London
```

### API Rate Limits
- **Free Tier**: 1,000 calls/day, 60 calls/minute
- **Paid Plans**: Higher limits available
- **Caching**: App implements smart caching to minimize API calls

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variable: `VITE_OPENWEATHER_API_KEY`

### Deploy to Vercel
1. Import project to Vercel
2. Add environment variable in project settings
3. Deploy automatically on git push

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Write descriptive commit messages
- Test on multiple devices and browsers
- Ensure accessibility compliance

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenWeatherMap** - Weather data provider
- **Lucide** - Beautiful icon library
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Next generation frontend tooling
- **React Team** - Amazing frontend framework

## 📞 Support

If you encounter any issues or have questions:

1. **Check the Issues**: Look for existing solutions in GitHub Issues
2. **Create New Issue**: Describe your problem with steps to reproduce
3. **Documentation**: Review this README and inline code comments
4. **API Issues**: Check OpenWeatherMap API status and your API key

---

**Made with ❤️ using React, TypeScript, and OpenWeatherMap API**