import { BookCollection } from '../book-collection';

export class Bibles {
  public static Default: BookCollection = {
    name: 'Default',
    version: '1',
    books: [
      // Old Testament - Pentateuch
      { bookId: 'genesis', name: 'Genesis', testament: 'old' },
      { bookId: 'exodus', name: 'Exodus', testament: 'old' },
      { bookId: 'leviticus', name: 'Leviticus', testament: 'old' },
      { bookId: 'numbers', name: 'Numbers', testament: 'old' },
      { bookId: 'deuteronomy', name: 'Deuteronomy', testament: 'old' },
      // Old Testament - Historical Books
      { bookId: 'joshua', name: 'Joshua', testament: 'old' },
      { bookId: 'judges', name: 'Judges', testament: 'old' },
      { bookId: 'ruth', name: 'Ruth', testament: 'old' },
      { bookId: '1samuel', name: '1 Samuel', testament: 'old' },
      { bookId: '2samuel', name: '2 Samuel', testament: 'old' },
      { bookId: '1kings', name: '1 Kings', testament: 'old' },
      { bookId: '2kings', name: '2 Kings', testament: 'old' },
      { bookId: '1chronicles', name: '1 Chronicles', testament: 'old' },
      { bookId: '2chronicles', name: '2 Chronicles', testament: 'old' },
      { bookId: 'ezra', name: 'Ezra', testament: 'old' },
      { bookId: 'nehemiah', name: 'Nehemiah', testament: 'old' },
      { bookId: 'esther', name: 'Esther', testament: 'old' },
      // Old Testament - Wisdom Books
      { bookId: 'job', name: 'Job', testament: 'old' },
      { bookId: 'psalms', name: 'Psalms', testament: 'old' },
      { bookId: 'proverbs', name: 'Proverbs', testament: 'old' },
      { bookId: 'ecclesiastes', name: 'Ecclesiastes', testament: 'old' },
      { bookId: 'songofsolomon', name: 'Song of Solomon', testament: 'old' },
      // Old Testament - Major Prophets
      { bookId: 'isaiah', name: 'Isaiah', testament: 'old' },
      { bookId: 'jeremiah', name: 'Jeremiah', testament: 'old' },
      { bookId: 'lamentations', name: 'Lamentations', testament: 'old' },
      { bookId: 'ezekiel', name: 'Ezekiel', testament: 'old' },
      { bookId: 'daniel', name: 'Daniel', testament: 'old' },
      // Old Testament - Minor Prophets
      { bookId: 'hosea', name: 'Hosea', testament: 'old' },
      { bookId: 'joel', name: 'Joel', testament: 'old' },
      { bookId: 'amos', name: 'Amos', testament: 'old' },
      { bookId: 'obadiah', name: 'Obadiah', testament: 'old' },
      { bookId: 'jonah', name: 'Jonah', testament: 'old' },
      { bookId: 'micah', name: 'Micah', testament: 'old' },
      { bookId: 'nahum', name: 'Nahum', testament: 'old' },
      { bookId: 'habakkuk', name: 'Habakkuk', testament: 'old' },
      { bookId: 'zephaniah', name: 'Zephaniah', testament: 'old' },
      { bookId: 'haggai', name: 'Haggai', testament: 'old' },
      { bookId: 'zechariah', name: 'Zechariah', testament: 'old' },
      { bookId: 'malachi', name: 'Malachi', testament: 'old' },
      // New Testament - Gospels and Acts
      { bookId: 'matthew', name: 'Matthew', testament: 'new' },
      { bookId: 'mark', name: 'Mark', testament: 'new' },
      { bookId: 'luke', name: 'Luke', testament: 'new' },
      { bookId: 'john', name: 'John', testament: 'new' },
      { bookId: 'acts', name: 'Acts', testament: 'new' },
      // New Testament - Pauline Epistles
      { bookId: 'romans', name: 'Romans', testament: 'new' },
      { bookId: '1corinthians', name: '1 Corinthians', testament: 'new' },
      { bookId: '2corinthians', name: '2 Corinthians', testament: 'new' },
      { bookId: 'galatians', name: 'Galatians', testament: 'new' },
      { bookId: 'ephesians', name: 'Ephesians', testament: 'new' },
      { bookId: 'philippians', name: 'Philippians', testament: 'new' },
      { bookId: 'colossians', name: 'Colossians', testament: 'new' },
      { bookId: '1thessalonians', name: '1 Thessalonians', testament: 'new' },
      { bookId: '2thessalonians', name: '2 Thessalonians', testament: 'new' },
      { bookId: '1timothy', name: '1 Timothy', testament: 'new' },
      { bookId: '2timothy', name: '2 Timothy', testament: 'new' },
      { bookId: 'titus', name: 'Titus', testament: 'new' },
      { bookId: 'philemon', name: 'Philemon', testament: 'new' },
      // New Testament - General Epistles and Revelation
      { bookId: 'hebrews', name: 'Hebrews', testament: 'new' },
      { bookId: 'james', name: 'James', testament: 'new' },
      { bookId: '1peter', name: '1 Peter', testament: 'new' },
      { bookId: '2peter', name: '2 Peter', testament: 'new' },
      { bookId: '1john', name: '1 John', testament: 'new' },
      { bookId: '2john', name: '2 John', testament: 'new' },
      { bookId: '3john', name: '3 John', testament: 'new' },
      { bookId: 'jude', name: 'Jude', testament: 'new' },
      { bookId: 'revelation', name: 'Revelation', testament: 'new' }
    ]
  };
}
