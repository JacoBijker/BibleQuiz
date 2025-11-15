# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Tech Stack & Architecture

This is an **Ionic Angular Bible Quiz application** with the following architecture:
- **Framework**: Ionic 8 + Angular 20 (standalone components)
- **Language**: TypeScript
- **Mobile**: Capacitor for Android builds
- **Routing**: Angular Router with lazy loading
- **Testing**: Jasmine + Karma
- **Build**: Angular CLI + Ionic CLI

## Key Directories

- `UI/Ionic/` - Main Ionic application
- `UI/Ionic/src/app/pages/` - Page components (home, quiz, campaign-map, quiz-setup, quick-play, settings)
- `UI/Ionic/src/app/services/` - Injectable services (question, audio, confetti, progress)
- `UI/Ionic/src/app/model/` - TypeScript interfaces and enums
- `UI/Ionic/src/assets/data/questions/` - Bible quiz question JSON files (all 66 Bible books completed)
- `UI/Ionic/android/` - Capacitor Android build configuration

## Common Commands

```bash
cd UI/Ionic

# Development
npm start                 # Start dev server
npm run build            # Build for production
npm run watch            # Build with watch mode
npm test                 # Run unit tests
npm run lint             # Run ESLint

# Ionic/Capacitor
npx ionic build          # Ionic build
npx ionic serve          # Ionic dev server
npx cap sync android     # Sync Capacitor Android
npx cap build android    # Build Android app
```

## Application Structure

### Core Models
- `Question`: Quiz questions with options, difficulty levels (easy/medium/hard/theologian), and optional explanations
- `Book`: Bible books with testament classification
- `Difficulty`: Enum for question difficulty levels

### Key Services
- `QuestionService`: Loads and caches questions from JSON files, handles random question selection
- `AudioService`: Plays correct/incorrect answer sounds
- `ConfettiService`: Handles celebration animations
- `ProgressService`: Tracks user progress through campaign

### Question Data System
Questions are stored in separate JSON files by book and difficulty:
- Pattern: `{bookId}-{difficulty}.json` (e.g., `genesis-easy.json`)
- Each book has 80 questions total (20 per difficulty level)
- All 66 Bible books are completed
- Theologian-level questions include detailed theological explanations

### Page Components
- `HomePage`: Main navigation hub
- `CampaignMapComponent`: Campaign mode with book progression
- `QuickPlayComponent`: Quick game setup
- `QuizSetupComponent`: Quiz configuration before starting
- `QuizComponent`: Main quiz gameplay
- `SettingsComponent`: App settings

## Development Notes

- Uses Angular standalone components pattern throughout
- Lazy-loaded routes for performance
- Question files are cached in memory after first load
- All components have corresponding `.spec.ts` test files
- SCSS theming with custom star rating styles and parchment background textures