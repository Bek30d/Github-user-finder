import * as React from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import StarIcon from "@mui/icons-material/Star";
import Alert from "@mui/material/Alert";
import { useUserRepoContext } from "../context/UserRepoContext";
import useInfiniteScroll from "../hooks/useInfiniteScroll";
import { getUserRepos } from "../github/api";
import { CircularProgress } from "@mui/material";

const RepoList: React.FC = () => {
  const { userRepos, error, username, setUserRepos } = useUserRepoContext();

  const fetchMoreData = React.useCallback(
    async (page: number) => {
      const who = username;
      if (!who) return [];
      const repos = await getUserRepos(username, page);

      if (who !== username) return [];

      setUserRepos((prevRepos) => [...prevRepos, ...repos]);
      return repos;
    },
    [username, setUserRepos]
  );

  const { loading, observerRef, reset } = useInfiniteScroll(fetchMoreData);

  React.useEffect(() => {
    if (!username) return;
    reset();
  }, [username, reset]);

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  if (!userRepos || userRepos.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
        No repositories found.
      </Typography>
    );
  }

  return (
    <Grid id={"scrollArea"} container spacing={2}>
      {userRepos.map((repo) => (
        <Grid size={{ lg: 4, sm: 12, md: 6 }} container key={repo.id}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: 1,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                component={Link}
                href={repo.html_url}
                underline="hover"
                target="_blank"
                sx={{
                  display: "block",
                  mb: 1,
                  fontWeight: 500,
                }}
              >
                {repo.name}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  minHeight: 40,
                  mb: 1.5,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {repo.description || "No description available."}
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <StarIcon fontSize="small" sx={{ color: "gold" }} />
                <Typography variant="body2" color="text.secondary">
                  {repo.stargazers_count}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
      {loading && (
        <Grid
          size={12}
          container
          sx={{ display: "flex", justifyContent: "center" }}
        >
          <CircularProgress />
        </Grid>
      )}
      <Box ref={observerRef} />
    </Grid>
  );
};

export default RepoList;
