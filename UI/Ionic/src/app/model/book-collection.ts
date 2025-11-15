import { Book } from "./book";

export interface BookCollection {
    name: string;
    version: string;
    books: Book[];
}
