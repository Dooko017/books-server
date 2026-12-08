import express from "express";
import { BOOKS } from "./books.js";

const app = express();

app.get("/", (req, res) => {
  res.send("«📚 Номын сангийн server ажиллаж байна!");
});

app.get("/books", (req, res) => {
  const { genre, maxPrice, minPages } = req.query;

  let result = BOOKS;

  if (genre) {
    result = result.filter((book) => book.genre === genre);
  }
  if (maxPrice) {
    result = result.filter((book) => book.price <= Number(maxPrice));
  }

  if (minPages > 0) {
    result = result.filter((book) => book.pages > Number(minPages));
  }
  res.json(result);
});

app.get("/books/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * BOOKS.length);
  const randomBook = BOOKS[randomIndex];
  res.json(randomBook);
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const book = BOOKS.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({
      error: "Ном олдсонгүй",
    });
  }

  res.json(book);
});

app.get("/books/:id/author", (req, res) => {
  const id = Number(req.params.id);

  const book = BOOKS.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({
      error: "Ном олдсонгүй",
    });
  }
  res.json({ title: book.title, author: book.author });
});

app.listen(4000, () => {
  console.log(`Server: http://localhost:4000`);
});
