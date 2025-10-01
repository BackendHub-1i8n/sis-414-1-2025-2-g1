import { Favorite, Star } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";
import { styleCard, styleFavorite, styleImageCard } from "./styles";

const MenuCard = () => {
  return (
    <Box sx={styleCard}>
      <Box sx={styleFavorite}>
        <Favorite/>
      </Box>
      <img src="/image/menu1.png" style={styleImageCard}/>
      <Box>
        <Typography variant="h5">Fattoush salad</Typography>
        <Typography variant="body2">Description of the item</Typography>
        <Box>
          <Typography variant="body2">$24.00</Typography>
          <Typography variant="body2">
            <Star />
            4.9
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
export default MenuCard;
