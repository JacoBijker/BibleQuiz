# Bible Quiz Question Files

This directory contains the question files for the Bible Quiz app. Each file represents a set of questions for a specific book of the Bible.

## File Structure

Each file should follow this format:

```json
{
  "bookId": "genesis",
  "questions": [
    {
      "id": "gen-easy-1",
      "text": "Who was the first man created according to Genesis?",
      "options": ["Noah", "Adam", "Abraham", "Joseph"],
      "correctAnswerIndex": 1,
      "difficulty": "easy",
      "reference": "Genesis 2:7"
    },
    {
      "id": "gen-theologian-1",
      "text": "What theological principle is illustrated in Genesis 1:26-27?",
      "options": ["Monotheism", "The Trinity", "The image of God in humanity", "Divine sovereignty"],
      "correctAnswerIndex": 2,
      "difficulty": "theologian",
      "reference": "Genesis 1:26-27",
      "explanation": "Genesis 1:26-27 illustrates the theological principle of the image of God (imago Dei) in humanity. The text states that humans were created 'in the image of God' and 'in His likeness,' establishing a unique relationship between God and humanity not shared with other created beings. This concept forms the foundation for understanding human dignity, value, and purpose in biblical theology."
    }
    // More questions here
  ]
}
```

## Creating New Question Files

1. Use the `template-questions.json` as a starting point
2. Rename the file to `[bookid]-questions.json` (e.g., `exodus-questions.json`)
3. Update the `bookId` field to match the book
4. For each question:
   - Provide a unique `id` using the format `[bookshortname]-[difficulty]-[number]`
   - Write a clear question in the `text` field
   - Provide 4 options in the `options` array
   - Set the `correctAnswerIndex` (0-based index of the correct answer)
   - Set the `difficulty` to "easy", "medium", or "hard"
   - Include a Bible reference in the `reference` field

## Guidelines

1. Each book should have at least:
   - 20 "easy" questions
   - 20 "medium" questions
   - 20 "hard" questions
   - 20 "theologian" questions
2. Questions should be accurate and based on the Bible text
3. For "easy" questions, focus on well-known stories and characters
4. For "medium" questions, include more specific details
5. For "hard" questions, include lesser-known details, numbers, names, and places
6. For "theologian" questions, include theological thinking, apparent contradictions and interpretations

## Testing

After creating a new question file, place it in this directory and it will automatically be loaded by the app when users select that book.
# Bible Quiz Question Files

This directory contains the question files for the Bible Quiz app. Each file represents a set of questions for a specific book of the Bible.

## Completed Books (Old Testament)
- Genesis (80 questions)
- Exodus (80 questions)
- Leviticus (80 questions)
- Numbers (80 questions)
- Deuteronomy (80 questions)
- Joshua (80 questions)
- Judges (80 questions)
- Ruth (80 questions)
- 1 Samuel (80 questions)
- 2 Samuel (80 questions)
- 1 Kings (80 questions)
- 2 Kings (80 questions)
- 1 Chronicles (80 questions)
- 2 Chronicles (80 questions)
- Ezra (80 questions)
- Nehemiah (80 questions)
- Esther (80 questions)
- Job (80 questions)
- Psalms (80 questions)
- Proverbs (80 questions)
- Ecclesiastes (80 questions)
- Song of Solomon (80 questions)
- Isaiah (80 questions)
- Jeremiah (80 questions)
- Lamentations (80 questions)
- Ezekiel (80 questions)
- Daniel (80 questions)
- Hosea (80 questions)
- Joel (80 questions)
- Amos (80 questions)
- Obadiah (80 questions)
- Jonah (80 questions)
- Micah (80 questions)
- Nahum (80 questions)
- Habakkuk (80 questions)
- Zephaniah (80 questions)
- Haggai (80 questions)
- Zechariah (80 questions)
- Malachi (80 questions)

## Completed Books (New Testament)
- Matthew (80 questions)
- Mark (80 questions)
- Luke (80 questions)
- John (80 questions)
- Acts (80 questions)
- Romans (80 questions)
- 1 Corinthians (80 questions)
- 2 Corinthians (80 questions)
- Galatians (80 questions)
- Ephesians (80 questions)
- Philippians (80 questions)
- Colossians (80 questions)
- 1 Thessalonians (80 questions)
- 2 Thessalonians (80 questions)
- 1 Timothy (80 questions)
- 2 Timothy (80 questions)
- Titus (80 questions)
- Philemon (80 questions)
- Hebrews (80 questions)
- James (80 questions)
- 1 Peter (80 questions)
- 2 Peter (80 questions)
- 1 John (80 questions)
- 2 John (80 questions)
- 3 John (80 questions)
- 1 Thessalonians (80 questions)
- 2 Thessalonians (80 questions)
- 1 Timothy (80 questions)
- 2 Timothy (80 questions)
- Titus (80 questions)
- Philemon (80 questions)
- Hebrews (80 questions)
- James (80 questions)
- 1 Peter (80 questions)
- 2 Peter (80 questions)
- 1 John (80 questions)
- 2 John (80 questions)
- 3 John (80 questions)

## Remaining Books (New Testament)
None - All books completed!

## File Structure

Each file should follow this format:

```json
{
  "bookId": "genesis",
  "questions": [
    {
      "id": "gen-easy-1",
      "text": "Who was the first man created according to Genesis?",
      "options": ["Noah", "Adam", "Abraham", "Joseph"],
      "correctAnswerIndex": 1,
      "difficulty": "easy",
      "reference": "Genesis 2:7"
    },
    {
      "id": "gen-theologian-1",
      "text": "What theological principle is illustrated in Genesis 1:26-27?",
      "options": ["Monotheism", "The Trinity", "The image of God in humanity", "Divine sovereignty"],
      "correctAnswerIndex": 2,
      "difficulty": "theologian",
      "reference": "Genesis 1:26-27",
      "explanation": "Genesis 1:26-27 illustrates the theological principle of the image of God (imago Dei) in humanity. The text states that humans were created 'in the image of God' and 'in His likeness,' establishing a unique relationship between God and humanity not shared with other created beings. This concept forms the foundation for understanding human dignity, value, and purpose in biblical theology."
    }
    // More questions here
  ]
}
```

## Creating New Question Files

1. Use the `template-questions.json` as a starting point
2. Rename the file to `[bookid]-questions-[difficulty].json` (e.g., `exodus-questions-easy.json`)
3. Update the `bookId` field to match the book
4. For each question:
   - Provide a unique `id` using the format `[bookshortname]-[difficulty]-[number]`
   - Write a clear question in the `text` field
   - Provide 4 options in the `options` array
   - Set the `correctAnswerIndex` (0-based index of the correct answer)
   - Set the `difficulty` to "easy", "medium", or "hard"
   - Include a Bible reference in the `reference` field

## Guidelines

1. Each book should have at least:
   - 20 "easy" questions
   - 20 "medium" questions
   - 20 "hard" questions
   - 20 "theologian" questions
2. Questions should be accurate and based on the Bible text
3. For "easy" questions, focus on well-known stories and characters
4. For "medium" questions, include more specific details
5. For "hard" questions, include lesser-known details, numbers, names, and places
6. For "theologian" questions, include interpretations, contradictions, high-level theological thinking
7. All "theologian" level questions MUST include an "explanation" field that provides detailed theological analysis of the correct answer, addressing tensions, contradictions, and connecting to broader biblical themes

## Testing

After creating a new question file, place it in this directory and it will automatically be loaded by the app when users select that book.
