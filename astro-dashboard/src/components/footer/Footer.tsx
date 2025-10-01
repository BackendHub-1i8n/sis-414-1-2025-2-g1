import { Box, Typography } from "@mui/material";
import { styleCopyright, styleDescriptionFinal, styleFooter, styleLinksFooter, styleSocialBtn } from "./style";
import Logo from "../logo/Logo";
import { Button } from "../button/Button";
import {
  FacebookOutlined,
  Instagram,
  Twitter,
  YouTube,
} from "@mui/icons-material";
import ListLink, { type ILinks } from "../listLinks/ListLinks";

const usefulLinks: ILinks[] = [
  { label: "About us", link: "#" },
  { label: "Events", link: "#" },
  { label: "Blogs", link: "#" },
  { label: "FAQ", link: "#" },
];

const mainMenu: ILinks[] = [
  { label: "Home", link: "#" },
  { label: "Offers", link: "#" },
  { label: "Menus", link: "#" },
  { label: "Reservation", link: "#" },
];

const contactUs: ILinks[] = [
  { label: "example@email.com", link: "#" },
  { label: "+64 958 248 966", link: "#" },
  { label: "Social media", link: "#" },
];

export const Footer = () => {
  return (
    <Box sx={styleFooter} component="footer">
      <Box>
        <Logo />
        <Typography sx={styleDescriptionFinal} component="p" variant="body1">
          Savor the artistry where every dish is a culinary masterpiece
        </Typography>
      </Box>
      <Box sx={styleLinksFooter}>
        <ListLink title="Useful links" listLinks={usefulLinks} />
        <ListLink title="Main Menu" listLinks={mainMenu} />
        <ListLink title="Contact Us" listLinks={contactUs} />
      </Box>
      <Box sx={styleSocialBtn}>
        <Button aloneIcon Icon={FacebookOutlined} />
        <Button aloneIcon Icon={Instagram} />
        <Button aloneIcon Icon={Twitter} />
        <Button aloneIcon Icon={YouTube} />
      </Box>
      <Box sx={styleCopyright}>
        <Typography variant="body1" component="strong">
          Copyright {new Date().getFullYear()} Dscode | All rights reserved
        </Typography>
      </Box>
    </Box>
  );
};
