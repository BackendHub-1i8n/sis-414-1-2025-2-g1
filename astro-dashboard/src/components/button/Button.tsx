import { PhoneOutlined } from "@mui/icons-material";
import { IconButton, Button as MButton } from "@mui/material";
import SvgIcon from "@mui/material/SvgIcon";
import { primary } from "./style";
type SvgIconComponent = typeof SvgIcon;
interface propsButton {
  text?: string;
  aloneIcon?: boolean;
  Icon?: SvgIconComponent;
}

export const Button = ({ text, aloneIcon = false, Icon }: propsButton) => {
  return aloneIcon ? (
    <IconButton aria-label="delete" size="large">
      {Icon && <Icon />}
    </IconButton>
  ) : (
    <MButton variant="contained" startIcon={<PhoneOutlined />} sx={primary}>
      {text}
    </MButton>
  );
};
