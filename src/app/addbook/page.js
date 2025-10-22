"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Container,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import Link from "next/link";

export default function AddBook() {
  const router = useRouter();
  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    overview: "",
    genre: "",
    image: "",
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    title: false,
    author: false,
    image: false,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookForm({
      ...bookForm,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: false,
      });
    }
  };

  const validateForm = () => {
    const newErrors = {
      title: bookForm.title.trim() === "",
      author: bookForm.author.trim() === "",
      image: bookForm.image.trim() === "",
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setSnackbar({
        open: true,
        message: "Please fill in all required fields",
        severity: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookForm),
      });

      if (response.ok) {
        const newBook = await response.json();
        setSnackbar({
          open: true,
          message: "Book added successfully!",
          severity: "success",
        });
        setTimeout(() => {
          // Navigate to the newly created book's detail page using its ID
          if (newBook && newBook.id) {
            router.push(`/book/${newBook.id}`);
          } else {
            // Fallback to books list if no ID is returned
            router.push("/book");
          }
        }, 1500);
      } else {
        throw new Error("Failed to add book");
      }
    } catch (error) {
      console.error("Error adding book:", error);
      setSnackbar({
        open: true,
        message: "Failed to add book. Please try again.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleImageError = (e) => {
    e.target.style.display = "none";
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "transparent",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 3, md: 8 },
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          backdropFilter: "blur(20px)",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "24px",
          p: { xs: 4, md: 6 },
          boxShadow: "0 0 40px rgba(255,255,255,0.1)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 0 60px rgba(255,255,255,0.25)",
          },
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            background: "linear-gradient(90deg,#FF6EC4,#7873F5)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 1,
            textAlign: "center",
          }}
        >
          Add New Book
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "rgba(255,255,255,0.7)",
            textAlign: "center",
            mb: 4,
          }}
        >
          Fill in the details to add a new book to your collection
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <TextField
            name="title"
            label="Book Title *"
            value={bookForm.title}
            onChange={handleInputChange}
            fullWidth
            error={errors.title}
            helperText={errors.title ? "Title is required" : ""}
            sx={{
              "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.7)" },
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
                "&:hover fieldset": { borderColor: "rgba(255,255,255,0.5)" },
                "&.Mui-focused fieldset": { borderColor: "#FF6EC4" },
              },
              "& .MuiFormHelperText-root": {
                color: "#ff6b6b",
              },
            }}
          />

          <TextField
            name="author"
            label="Author *"
            value={bookForm.author}
            onChange={handleInputChange}
            fullWidth
            error={errors.author}
            helperText={errors.author ? "Author is required" : ""}
            sx={{
              "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.7)" },
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
                "&:hover fieldset": { borderColor: "rgba(255,255,255,0.5)" },
                "&.Mui-focused fieldset": { borderColor: "#FF6EC4" },
              },
              "& .MuiFormHelperText-root": {
                color: "#ff6b6b",
              },
            }}
          />

          <TextField
            name="genre"
            label="Genre"
            value={bookForm.genre}
            onChange={handleInputChange}
            fullWidth
            placeholder="e.g., Fiction, Mystery, Science Fiction"
            sx={{
              "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.7)" },
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
                "&:hover fieldset": { borderColor: "rgba(255,255,255,0.5)" },
                "&.Mui-focused fieldset": { borderColor: "#FF6EC4" },
              },
            }}
          />

          <TextField
            name="overview"
            label="Overview"
            value={bookForm.overview}
            onChange={handleInputChange}
            fullWidth
            multiline
            rows={4}
            placeholder="Brief description of the book..."
            sx={{
              "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.7)" },
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
                "&:hover fieldset": { borderColor: "rgba(255,255,255,0.5)" },
                "&.Mui-focused fieldset": { borderColor: "#FF6EC4" },
              },
            }}
          />

          <TextField
            name="image"
            label="Cover Image URL *"
            value={bookForm.image}
            onChange={handleInputChange}
            fullWidth
            error={errors.image}
            helperText={errors.image ? "Image URL is required" : ""}
            placeholder="https://example.com/book-cover.jpg"
            sx={{
              "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.7)" },
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
                "&:hover fieldset": { borderColor: "rgba(255,255,255,0.5)" },
                "&.Mui-focused fieldset": { borderColor: "#FF6EC4" },
              },
              "& .MuiFormHelperText-root": {
                color: "#ff6b6b",
              },
            }}
          />

          {bookForm.image && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 2,
              }}
            >
              <Box
                component="img"
                src={bookForm.image}
                alt="Book cover preview"
                onError={handleImageError}
                sx={{
                  maxWidth: "200px",
                  maxHeight: "300px",
                  borderRadius: "12px",
                  boxShadow: "0 0 20px rgba(255,255,255,0.2)",
                }}
              />
            </Box>
          )}

          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              justifyContent: "center",
              mt: 2,
            }}
          >
            <Button
              type="submit"
              disabled={loading}
              sx={{
                background: "linear-gradient(90deg,#FF6EC4,#7873F5)",
                color: "#fff",
                px: 4,
                py: 1.5,
                borderRadius: "12px",
                fontWeight: "bold",
                minWidth: "150px",
                "&:hover": {
                  background: "linear-gradient(90deg,#FF5EB4,#6863E5)",
                  transform: "scale(1.03)",
                },
                "&:disabled": {
                  background: "rgba(255,255,255,0.2)",
                  color: "rgba(255,255,255,0.5)",
                },
                transition: "0.3s",
              }}
            >
              {loading ? (
                <CircularProgress size={24} sx={{ color: "#fff" }} />
              ) : (
                "Add Book"
              )}
            </Button>

            <Link href="/book" style={{ textDecoration: "none" }}>
              <Button
                variant="outlined"
                sx={{
                  color: "#fff",
                  borderColor: "rgba(255,255,255,0.3)",
                  px: 4,
                  py: 1.5,
                  borderRadius: "12px",
                  fontWeight: "bold",
                  minWidth: "150px",
                  "&:hover": {
                    borderColor: "#FF6EC4",
                    background: "rgba(255,255,255,0.1)",
                    transform: "scale(1.03)",
                  },
                  transition: "0.3s",
                }}
              >
                Cancel
              </Button>
            </Link>
          </Box>
        </Box>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}