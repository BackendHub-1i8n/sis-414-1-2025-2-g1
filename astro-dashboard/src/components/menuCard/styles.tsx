import { darkColor, ligthColor, marginBody } from "@/styles/global";
import type { Theme } from "@emotion/react";
import type { SxProps } from "@mui/material";
import type { CSSProperties } from "react";

export const styleCard: SxProps<Theme> = {
  width: 400,
  height: 500,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-evenly",
  border: "2px solid #000",
  boxShadow: "0px 17px 22px 0px #8f8f8fff",
  borderRadius: "25px",
};

export const styleImageCard: CSSProperties = {
  width: 250,
  height: 250,
};
