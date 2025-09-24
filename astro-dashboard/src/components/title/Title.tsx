import { primaryColor } from "@/styles/global";
import { Box, Typography } from "@mui/material";
interface propsTitle {
  subtitle?: string;
  title: string;
  colorLastLetters?: boolean;
}

const Title = ({ subtitle, title, colorLastLetters }: propsTitle) => {
  const titleTextAll = title.trim().split(" ");
  const lastLetters = titleTextAll.pop();
  return (
    <Box>
      {subtitle && <Typography variant="subtitle1">{subtitle}</Typography>}
      {!colorLastLetters ? (
        <Typography variant="h3">{title}</Typography>
      ) : (
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          {titleTextAll.map((e, i) => {
            return `${e} `;
          })}
          <Typography
            sx={{ color: primaryColor }}
            component="span"
            variant="inherit"
          >
            {lastLetters}
          </Typography>
        </Typography>
      )}
    </Box>
  );
};
export default Title;
