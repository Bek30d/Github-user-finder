import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import GroupIcon from "@mui/icons-material/Group";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import Skeleton from "@mui/material/Skeleton";
import Alert from "@mui/material/Alert";
import Grid from "@mui/material/Grid";
import { useUserDataContext } from "../context/UserDataContext";

const ProfileCard = () => {
  const { userData, loading, error } = useUserDataContext();

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  if (loading) {
    return (
      <Card>
        <CardHeader
          avatar={
            <Skeleton
              variant="circular"
              width={64}
              height={64}
              animation="wave"
            />
          }
          title={<Skeleton width="40%" height={24} animation="wave" />}
          subheader={<Skeleton width="30%" height={20} animation="wave" />}
        />
        <CardContent>
          <Skeleton height={60} sx={{ mb: 2 }} animation="wave" />
          <Grid container spacing={1.5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Skeleton height={24} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Skeleton height={24} />
            </Grid>
          </Grid>
          <Skeleton width="40%" height={20} sx={{ mt: 3 }} animation="wave" />
        </CardContent>
      </Card>
    );
  }

  if (!userData) return null;

  return (
    <Card>
      <CardHeader
        avatar={
          <Avatar
            src={userData.avatar_url}
            alt={userData.login}
            sx={{ width: 64, height: 64 }}
          />
        }
        title={userData.name || userData.login}
        subheader={
          <Grid container alignItems="center" spacing={1} wrap="nowrap">
            <Grid>
              <AlternateEmailIcon fontSize="small" />
            </Grid>
            <Grid>
              <Typography variant="body2">{userData.login}</Typography>
            </Grid>
          </Grid>
        }
      />
      <CardContent>
        {userData.bio && (
          <Typography sx={{ mb: 1.5 }}>{userData.bio}</Typography>
        )}

        {/* Followers / Following grid */}
        <Grid container spacing={1.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <InfoRow
              icon={<GroupIcon />}
              label="Followers"
              value={userData.followers}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <InfoRow
              icon={<GroupIcon />}
              label="Following"
              value={userData.following}
            />
          </Grid>
        </Grid>

        {/* Link row in Grid to keep layout consistent */}
        <Grid container sx={{ mt: 2 }}>
          <Grid>
            <Link href={userData.html_url} target="_blank" rel="noreferrer">
              View on GitHub →
            </Link>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <Grid container alignItems="center" spacing={1} wrap="nowrap">
      <Grid aria-hidden>{icon}</Grid>
      <Grid>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {label}:
        </Typography>
      </Grid>
      <Grid>
        <Typography variant="body2">{value}</Typography>
      </Grid>
    </Grid>
  );
}
