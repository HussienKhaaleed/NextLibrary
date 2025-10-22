"use client";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import Link from "next/link";

export default function BookDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [book, setBook] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({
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

  useEffect(() => {
    fetch(`/api/book/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBook(data);
        setEditForm({
          title: data.title || "",
          author: data.author || "",
          overview: data.overview || "",
          genre: data.genre || "",
          image: data.image || "",
        });
      })
      .catch((err) => console.error("Error fetching book:", err));
  }, [id]);

  const handleEditOpen = () => {
    setEditDialogOpen(true);
  };

  const handleEditClose = () => {
    setEditDialogOpen(false);
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/book/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        const updatedBook = await response.json();
        setBook(updatedBook);
        setEditDialogOpen(false);
        setSnackbar({
          open: true,
          message: "Book updated successfully!",
          severity: "success",
        });
      } else {
        throw new Error("Failed to update book");
      }
    } catch (error) {
      console.error("Error updating book:", error);
      setSnackbar({
        open: true,
        message: "Failed to update book. Please try again.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteOpen = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteClose = () => {
    setDeleteDialogOpen(false);
  };

  const handleDeleteConfirm = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/book/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setSnackbar({
          open: true,
          message: "Book deleted successfully!",
          severity: "success",
        });
        setTimeout(() => {
          router.push("/book");
        }, 1500);
      } else {
        throw new Error("Failed to delete book");
      }
    } catch (error) {
      console.error("Error deleting book:", error);
      setSnackbar({
        open: true,
        message: "Failed to delete book. Please try again.",
        severity: "error",
      });
      setLoading(false);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  if (!book) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        <CircularProgress sx={{ color: "#fff" }} />
      </Box>
    );
  }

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
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src={book.image}
            alt={book.title}
            sx={{
              width: { xs: "100%", md: 300 },
              height: { xs: 400, md: 450 },
              objectFit: "cover",
              borderRadius: "16px",
              boxShadow: "0 0 25px rgba(255,255,255,0.2)",
            }}
          />

          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: "bold",
                background: "linear-gradient(90deg,#FF6EC4,#7873F5)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
              }}
            >
              {book.title}
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: "rgba(255,255,255,0.8)",
                mb: 2,
              }}
            >
              by {book.author || "Unknown Author"}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.9)",
                lineHeight: 1.8,
                mb: 3,
              }}
            >
              {book.overview ||
                "No description available for this book. Explore more from this author or similar genres."}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                mb: 3,
                color: "rgba(255,255,255,0.6)",
                textTransform: "capitalize",
              }}
            >
              Genre: {book.genre || "Not specified"}
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                onClick={handleEditOpen}
                variant="outlined"
                sx={{
                  color: "#fff",
                  borderColor: "rgba(255,255,255,0.3)",
                  px: 3,
                  borderRadius: "12px",
                  "&:hover": {
                    borderColor: "#FF6EC4",
                    background: "rgba(255,255,255,0.1)",
                    transform: "scale(1.03)",
                  },
                  transition: "0.3s",
                }}
              >
                Edit
              </Button>
              <Button
                onClick={handleDeleteOpen}
                variant="outlined"
                sx={{
                  color: "#fff",
                  borderColor: "rgba(255,255,255,0.3)",
                  px: 3,
                  borderRadius: "12px",
                  "&:hover": {
                    borderColor: "#FF6EC4",
                    background: "rgba(255,255,255,0.1)",
                    transform: "scale(1.03)",
                  },
                  transition: "0.3s",
                }}
              >
                Delete
              </Button>
              <Link href="/book" style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  sx={{
                    color: "#fff",
                    borderColor: "rgba(255,255,255,0.3)",
                    px: 3,
                    borderRadius: "12px",
                    "&:hover": {
                      borderColor: "#FF6EC4",
                      background: "rgba(255,255,255,0.1)",
                      transform: "scale(1.03)",
                    },
                    transition: "0.3s",
                  }}
                >
                  Back to Books
                </Button>
              </Link>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Edit Dialog */}
      <Dialog
        open={editDialogOpen}
        onClose={handleEditClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: "rgba(30,30,30,0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "16px",
            color: "#fff",
          },
        }}
      >
        <DialogTitle sx={{ color: "#fff", fontWeight: "bold" }}>
          Edit Book
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
            <TextField
              name="title"
              label="Title"
              value={editForm.title}
              onChange={handleEditChange}
              fullWidth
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
              name="author"
              label="Author"
              value={editForm.author}
              onChange={handleEditChange}
              fullWidth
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
              name="genre"
              label="Genre"
              value={editForm.genre}
              onChange={handleEditChange}
              fullWidth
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
              value={editForm.overview}
              onChange={handleEditChange}
              fullWidth
              multiline
              rows={4}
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
              label="Image URL"
              value={editForm.image}
              onChange={handleEditChange}
              fullWidth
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
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={handleEditClose}
            sx={{ color: "rgba(255,255,255,0.7)" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleEditSubmit}
            disabled={loading}
            sx={{
              background: "linear-gradient(90deg,#FF6EC4,#7873F5)",
              color: "#fff",
              px: 3,
              "&:hover": {
                background: "linear-gradient(90deg,#FF5EB4,#6863E5)",
              },
            }}
          >
            {loading ? <CircularProgress size={24} /> : "Save Changes"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteClose}
        PaperProps={{
          sx: {
            background: "rgba(30,30,30,0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "16px",
            color: "#fff",
          },
        }}
      >
        <DialogTitle sx={{ color: "#fff", fontWeight: "bold" }}>
          Confirm Delete
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>
            Are you sure you want to delete "{book.title}"? This action cannot be
            undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={handleDeleteClose}
            sx={{ color: "rgba(255,255,255,0.7)" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            disabled={loading}
            sx={{
              background: "linear-gradient(90deg,#FF6EC4,#7873F5)",
              color: "#fff",
              px: 3,
              "&:hover": {
                background: "linear-gradient(90deg,#FF5EB4,#6863E5)",
              },
            }}
          >
            {loading ? <CircularProgress size={24} /> : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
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