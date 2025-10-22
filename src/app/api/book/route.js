import { Books } from "../../../../data/book";

export async function GET(req) {
  return new Response(JSON.stringify(Books));
}

export async function POST(req) {
  const newBook = await req.json();
  const newId = Books.length > 0 ? Math.max(...Books.map((book) => parseInt(book.id) || 0)) + 1 : 1;
  const bookWithId = {...newBook, id: newId};

  Books.push(bookWithId);
  return new Response(JSON.stringify(bookWithId), { status: 201 });
}
