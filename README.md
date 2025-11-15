# Bible Quiz

A comprehensive Bible quiz application built with Ionic and Angular, featuring questions from all 66 books of the Bible across multiple difficulty levels.

## Features

### Game Modes
- **Campaign Mode**: Progress through all 66 Bible books systematically, unlocking books as you advance
- **Quick Play**: Jump straight into a customizable quiz session with your preferred settings

### Difficulty Levels
- **Easy**: Foundational questions perfect for beginners
- **Medium**: Intermediate questions for deeper understanding
- **Hard**: Challenging questions for advanced Bible students
- **Theologian**: Expert-level questions with detailed theological explanations

### Question Database
- **5,280+ questions** covering all 66 Bible books
- 80 questions per book (20 per difficulty level)
- Carefully crafted multiple-choice questions
- Theologian-level questions include comprehensive explanations
- Regular updates and new question types (including contradiction questions)

### User Experience
- Clean, intuitive interface with parchment-themed design
- Audio feedback for correct/incorrect answers
- Celebration animations with confetti effects
- Star-based rating system for quiz performance
- Progress tracking throughout campaign mode
- Responsive design for mobile and tablet devices

## Tech Stack

- **Framework**: [Ionic 8](https://ionicframework.com/) + [Angular 20](https://angular.dev/)
- **Language**: TypeScript
- **Mobile**: [Capacitor](https://capacitorjs.com/) for native Android builds
- **Architecture**: Standalone components with lazy loading
- **Testing**: Jasmine + Karma
- **Build Tools**: Angular CLI + Ionic CLI

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Android Studio (for Android builds)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/BibleQuiz.git
cd BibleQuiz
```

2. Navigate to the Ionic app directory:
```bash
cd UI/Ionic
```

3. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:4200`

Alternatively, use Ionic's dev server:
```bash
npx ionic serve
```

### Building

Build for production:
```bash
npm run build
```

Build with watch mode for development:
```bash
npm run watch
```

### Testing

Run unit tests:
```bash
npm test
```

Run linter:
```bash
npm run lint
```

### Mobile Development

#### Android

1. Build the Ionic app:
```bash
npx ionic build
```

2. Sync with Capacitor:
```bash
npx cap sync android
```

3. Build Android app:
```bash
npx cap build android
```

Or open in Android Studio:
```bash
npx cap open android
```

## Project Structure

```
BibleQuiz/
├── UI/Ionic/                           # Main Ionic application
│   ├── src/
│   │   ├── app/
│   │   │   ├── pages/                  # Page components
│   │   │   │   ├── home/               # Main navigation hub
│   │   │   │   ├── campaign-map/       # Campaign mode with book progression
│   │   │   │   ├── quick-play/         # Quick game setup
│   │   │   │   ├── quiz-setup/         # Quiz configuration
│   │   │   │   ├── quiz/               # Main quiz gameplay
│   │   │   │   └── settings/           # App settings
│   │   │   ├── services/               # Injectable services
│   │   │   │   ├── question.service.ts # Question loading and caching
│   │   │   │   ├── audio.service.ts    # Sound effects
│   │   │   │   ├── confetti.service.ts # Celebration animations
│   │   │   │   └── progress.service.ts # Campaign progress tracking
│   │   │   └── model/                  # TypeScript interfaces and enums
│   │   └── assets/
│   │       └── data/
│   │           └── questions/          # Bible quiz question JSON files
│   └── android/                        # Capacitor Android configuration
├── Automation/                         # Question generation scripts
└── CLAUDE.md                           # Development guide for AI assistance
```

## Question Format

Questions are organized by book and difficulty level in JSON format:

```json
{
  "questions": [
    {
      "id": 1,
      "question": "Who was the first man created by God?",
      "options": ["Adam", "Noah", "Abraham", "Moses"],
      "correctAnswer": 0,
      "difficulty": "easy",
      "explanation": "Optional explanation for theologian-level questions"
    }
  ]
}
```

File naming convention: `{bookId}-{difficulty}.json` (e.g., `genesis-easy.json`)

## Contributing

Contributions are welcome! Here are some ways you can contribute:

- Report bugs and issues
- Suggest new features or question types
- Submit pull requests with improvements
- Add new questions or improve existing ones
- Improve documentation

Please ensure your code follows the existing patterns and includes appropriate tests.

## Development Notes

- Uses Angular standalone components pattern throughout
- Lazy-loaded routes for optimal performance
- Question files are cached in memory after first load
- All components include corresponding `.spec.ts` test files
- SCSS theming with custom animations and parchment textures

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Ionic Framework](https://ionicframework.com/)
- Powered by [Angular](https://angular.dev/)
- Confetti animations by [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
- Icons from [Ionicons](https://ionic.io/ionicons)

## Support

For questions, issues, or suggestions, please open an issue on GitHub.

---

Made with dedication to help people engage with Scripture in an interactive and enjoyable way.
