import { Books } from "../../../../../data/book";

export function GET(req, { params }) {
  const { id } = params;
  const book = Books.find((b) => +b.id === +id);
  return new Response(JSON.stringify(book));
}

export async function PUT(req, { params }) {
  const { id } = params;
  const updatedBook = await req.json();
  const bookIndex = Books.findIndex((b) => +b.id === +id);
  Books[bookIndex] = { ...Books[bookIndex], ...updatedBook };
  return new Response(JSON.stringify(Books[bookIndex]));
}

export async function DELETE(req, { params }) {
  const { id } = params;
  const bookIndex = Books.findIndex((b) => +b.id === +id);
  Books.splice(bookIndex, 1);
  return new Response(null, { status: 204 });
}
