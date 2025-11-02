import Box from "@mui/material/Box";

type Props = {
  children: React.ReactNode;
  value: number;
  index: number;
};

export default function TabPanel({ children, value, index }: Props) {
  const active = value === index;

  return (
    <div
      role="tabpanel"
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      hidden={!active}
    >
      <Box
        sx={{
          py: 2,
          display: active ? "block" : "none",
        }}
      >
        {children}
      </Box>
    </div>
  );
}
