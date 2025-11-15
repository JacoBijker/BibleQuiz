# Bible Quiz Game Specification

## Campaign Mode
- Progress through each book of the Bible as a campaign
- Select difficulty for each book: Easy, Medium, Hard, Theologian
- Earn 1-3 stars per book based on performance
- Campaign map shows all books and star progress

## Objective
Players answer Bible-related questions to score points and progress through levels.

## Game Modes
 - Campaign
 - Quick Play
 - Challenge Mode

## Question Types
 - Multiple Choice
 - True/False
 - Fill-in-the-Blank

## Scoring System
- Points for correct answers
- Bonus for answer streaks
- Penalties for incorrect answers
- Stars awarded per book in campaign mode (1-3 based on score, and the color of the book depending on how well Theologian difficulty was completed (Bronze, Silver, Gold))

## Progression
- Each book has 4 difficulties: Easy, Medium, Hard, Theologian
- Unlock next book in campaign by completing current book
- Track star progress for each book

## User Profiles
- Track scores, achievements, and history

## Accessibility
- Readable fonts
- High color contrast
- Audio support

## Platform
- Web and/or mobile

## Technical Overview
- Frontend: Ionic/Capacitor/Angular
- Backend: No backend yet. Uses google play game services
- Database: Locally stored JSON
- Campaign map and progress tracked using google play game services
