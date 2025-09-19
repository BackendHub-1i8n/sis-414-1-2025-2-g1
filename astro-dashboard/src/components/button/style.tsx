import { primaryColor } from "@/styles/global";
import type { Theme } from "@emotion/react";
import type { SxProps } from "@mui/material";

export const primary: SxProps<Theme> = {
  borderRadius: "25px",
  textTransform: "capitalize",
  backgroundColor: primaryColor,
};
