import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import { useUserDataContext } from "../context/UserDataContext";

const About: React.FC = () => {
  const { userData, loading, error } = useUserDataContext();

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  if (!userData) {
    return (
      <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
        Search for a username to view their profile details.
      </Typography>
    );
  }

  const {
    company,
    location,
    blog,
    twitter_username,
    email,
    hireable,
    created_at,
    public_repos,
    type,
  } = userData;

  const formattedDate = created_at
    ? new Date(created_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
      })
    : null;

  return (
    <Box sx={{ mt: 2 }}>
      <Grid container spacing={2}>
        {company && (
          <Grid size={{ xs: 6, md: 4, lg: 3 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Company:</strong> {company}
            </Typography>
          </Grid>
        )}

        {location && (
          <Grid size={{ xs: 6, md: 4, lg: 3 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Location:</strong> {location}
            </Typography>
          </Grid>
        )}

        {blog && (
          <Grid size={{ xs: 6, md: 4, lg: 3 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Website:</strong>{" "}
              <Link href={blog} target="_blank" underline="hover">
                {blog}
              </Link>
            </Typography>
          </Grid>
        )}

        {twitter_username && (
          <Grid size={{ xs: 6, md: 4, lg: 3 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Twitter:</strong>{" "}
              <Link
                href={`https://twitter.com/${twitter_username}`}
                target="_blank"
                underline="hover"
              >
                @{twitter_username}
              </Link>
            </Typography>
          </Grid>
        )}

        {email && (
          <Grid size={{ xs: 6, md: 4, lg: 3 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Email:</strong>{" "}
              <Link href={`mailto:${email}`} underline="hover">
                {email}
              </Link>
            </Typography>
          </Grid>
        )}

        <Grid size={{ xs: 6, md: 4, lg: 3 }}>
          <Typography variant="body2" color="text.secondary">
            <strong>Public Repositories:</strong> {public_repos}
          </Typography>
        </Grid>

        <Divider sx={{ my: 2 }} />

        {formattedDate && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Joined GitHub:</strong> {formattedDate}
            </Typography>
          </Grid>
        )}

        {hireable !== undefined && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Open to work:</strong> {hireable ? "✅ Yes" : "❌ No"}
            </Typography>
          </Grid>
        )}

        {type && (
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" color="text.secondary">
              <strong>Account Type:</strong> {type}
            </Typography>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default About;
