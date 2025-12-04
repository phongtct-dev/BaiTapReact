import type { SxProps, Theme } from "@mui/material";

export const defaultButtonStyle: SxProps<Theme> = {
  borderRadius: 8,
  textTransform: "none",
  paddingX: 3,
  paddingY: 1.5,
  fontWeight: 500,
  backgroundColor: "#1976d2",       // màu primary
  color: "#fff",
  "&:hover": { backgroundColor: "#115293" }, // hover
};
