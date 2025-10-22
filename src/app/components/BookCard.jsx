"use client";
import * as React from "react";
import { styled } from "@mui/material/styles";
import {
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
  IconButton,
  Typography,
  Button,
  Skeleton,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ShareIcon from "@mui/icons-material/Share";
import Link from "next/link";

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
}));

export default function BookCard({
  id,
  title,
  author,
  genre,
  image,
  overview,
  loading = false,
}) {
  const [expanded, setExpanded] = React.useState(false);

  if (loading) {
    return (
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          bgcolor: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "16px",
          backdropFilter: "blur(8px)",
        }}
      >
        <CardHeader
          avatar={<Skeleton variant="circular" width={40} height={40} />}
          title={<Skeleton height={10} width="80%" />}
          subheader={<Skeleton height={10} width="40%" />}
        />
        <Skeleton sx={{ height: 500 }} variant="rectangular" />
        <CardContent>
          <Skeleton height={10} />
          <Skeleton height={10} />
          <Skeleton height={10} width="80%" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.2)",
        borderRadius: "20px",
        boxShadow: "0 0 20px rgba(255,255,255,0.05)",
        overflow: "hidden",
        backdropFilter: "blur(12px)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        cursor: "pointer", // 👈 makes the hover interactive
        "&:hover": {
          transform: "translateY(-8px) scale(1.03)", // 👈 slight zoom
          boxShadow: "0 0 25px rgba(255,255,255,0.15)", // 👈 subtle glow
        },
      }}
    >
      <CardHeader
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon sx={{ color: "#fff" }} />
          </IconButton>
        }
        title={
          <Typography
            variant="h6"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              minHeight: "3em",
              background: "linear-gradient(90deg,#3A29FF,#FF94B4,#FF3232)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {title}
          </Typography>
        }
        subheader={
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.7)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {author || "Unknown author"}
          </Typography>
        }
      />

      <CardMedia
        component="img"
        image={image || "https://via.placeholder.com/150"}
        alt={title}
        sx={{
          width: "100%",
          height: 400,
          objectFit: "cover",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          transition: "transform 0.4s ease", // 👈 smooth hover zoom for image
          "&:hover": {
            transform: "scale(1.05)",
          },
        }}
      />

      <CardContent>
        <Typography
          variant="body2"
          sx={{
            color: "rgba(255,255,255,0.8)",
          }}
        >
          {overview || "No overview available."}
        </Typography>
      </CardContent>

      <CardActions disableSpacing sx={{ justifyContent: "space-between" }}>
        <Link href={`/book/${id}`} style={{ textDecoration: "none" }}>
          <Button
            variant="outlined"
            sx={{
              color: "#fff",
              borderColor: "rgba(255,255,255,0.3)",
              borderRadius: "10px",

              "&:hover": {
                borderColor: "#FF94B4",

                background:
                  "linear-gradient(90deg, rgba(58,41,255,0.2), rgba(255,50,50,0.2))",
              },
            }}
          >
            See More
          </Button>
        </Link>
        <IconButton aria-label="share">
          <ShareIcon sx={{ color: "#fff" }} />
        </IconButton>
      </CardActions>
    </Card>
  );
}
