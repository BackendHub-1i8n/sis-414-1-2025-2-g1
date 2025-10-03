import { a as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead } from './astro/server_l--_kwjV.mjs';
import 'kleur/colors';
import 'html-escaper';
import { jsx, jsxs } from 'react/jsx-runtime';
import * as React from 'react';
import { useState, useCallback, useEffect } from 'react';
import { ArrowBackIos, ArrowForwardIos, Favorite, Star, FacebookOutlined, Instagram, Twitter, YouTube, SearchOutlined, ShoppingBagOutlined, PhoneOutlined, PlayArrow } from '@mui/icons-material';
import useEmblaCarousel from 'embla-carousel-react';
/* empty css                                */
import { Box, Typography, IconButton, Button as Button$1, Link as Link$1, Grid } from '@mui/material';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Button$2 from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import Rating from '@mui/material/Rating';

const useDotButton = (emblaApi) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);
  const onDotButtonClick = useCallback(
    (index) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi]
  );
  const onInit = useCallback((emblaApi2) => {
    setScrollSnaps(emblaApi2.scrollSnapList());
  }, []);
  const onSelect = useCallback((emblaApi2) => {
    setSelectedIndex(emblaApi2.selectedScrollSnap());
  }, []);
  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on("reInit", onInit).on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);
  return {
    selectedIndex,
    scrollSnaps,
    onDotButtonClick
  };
};
const DotButton = (props) => {
  const { children, ...restProps } = props;
  return /* @__PURE__ */ jsx("button", { type: "button", ...restProps, children });
};

const primaryColor = "#39db4a";
const secondayColor = "#efefef";
const paragrahColor = "555555";
const ligthColor = "#ffffff";
const darkColor = "#272727";
const marginBody = "0px 50px";
const subtitleColor = "#ff6868";

const usePrevNextButtons = (emblaApi) => {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);
  const onPrevButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
  }, [emblaApi]);
  const onNextButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);
  const onSelect = useCallback((emblaApi2) => {
    setPrevBtnDisabled(!emblaApi2.canScrollPrev());
    setNextBtnDisabled(!emblaApi2.canScrollNext());
  }, []);
  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onSelect]);
  return {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  };
};
const styleButtons = {
  padding: "20px",
  borderRadius: "50%",
  margin: "0px 15px",
  cursor: "pointer"
};
const PrevButton = (props) => {
  const { children, ...restProps } = props;
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type: "button",
      ...restProps,
      style: { background: secondayColor, ...styleButtons },
      children: [
        /* @__PURE__ */ jsx(ArrowBackIos, {}),
        children
      ]
    }
  );
};
const NextButton = (props) => {
  const { children, ...restProps } = props;
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type: "button",
      ...restProps,
      style: { background: primaryColor, ...styleButtons },
      children: [
        /* @__PURE__ */ jsx(ArrowForwardIos, {}),
        children
      ]
    }
  );
};

const styleCard = {
  width: 380,
  height: 500,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-evenly",
  margin: "0px 20px",
  boxShadow: "0px 17px 22px 0px #c8c8c8ff",
  borderRadius: "25px"
};
const styleImageCard$1 = {
  width: 250,
  height: 250
};
const styleFavorite = {
  backgroundColor: primaryColor,
  width: 75,
  height: 60,
  position: "absolute",
  top: 0,
  right: "-28px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: "0px 25px 0px 25px"
};

const MenuCard = ({
  image,
  title,
  description,
  price,
  star
}) => {
  return /* @__PURE__ */ jsxs(Box, { sx: styleCard, children: [
    /* @__PURE__ */ jsx(Box, { sx: styleFavorite, children: /* @__PURE__ */ jsx(Favorite, {}) }),
    /* @__PURE__ */ jsx("img", { src: image, style: styleImageCard$1 }),
    /* @__PURE__ */ jsxs(Box, { sx: { width: "100%", padding: "0px 40px" }, children: [
      /* @__PURE__ */ jsx(Typography, { variant: "h5", sx: { marginBottom: 1, fontWeight: "bold" }, children: title }),
      /* @__PURE__ */ jsx(
        Typography,
        {
          variant: "body2",
          sx: { marginBottom: 1, fontWeight: "bold", color: paragrahColor },
          children: description
        }
      ),
      /* @__PURE__ */ jsxs(Box, { sx: { display: "flex", justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsxs(Typography, { variant: "h6", sx: { fontWeight: "bold" }, component: "span", children: [
          /* @__PURE__ */ jsx(
            Typography,
            {
              variant: "body2",
              sx: { color: subtitleColor },
              component: "span",
              children: "$"
            }
          ),
          price.toFixed(2)
        ] }),
        /* @__PURE__ */ jsxs(
          Typography,
          {
            variant: "body1",
            component: "span",
            sx: {
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ jsx(Star, { color: "warning" }),
              /* @__PURE__ */ jsx(
                Typography,
                {
                  variant: "h6",
                  component: "span",
                  sx: { fontWeight: "bold" },
                  children: star.toFixed(1)
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] });
};

const styleSubTitle = {
  color: subtitleColor,
  textTransform: "uppercase",
  fontWeight: 600,
  letterSpacing: 3,
  marginBottom: 4
};

const Title = ({
  subtitle,
  title,
  colorLastLetters,
  widthBox = "100%"
}) => {
  const titleTextAll = title.trim().split(" ");
  const lastLetters = titleTextAll.pop();
  return /* @__PURE__ */ jsxs(Box, { sx: { width: widthBox }, children: [
    subtitle && /* @__PURE__ */ jsx(Typography, { variant: "subtitle1", sx: styleSubTitle, children: subtitle }),
    !colorLastLetters ? /* @__PURE__ */ jsx(Typography, { variant: "h3", sx: { fontWeight: "bold" }, children: title }) : /* @__PURE__ */ jsxs(Typography, { variant: "h3", sx: { fontWeight: "bold" }, children: [
      titleTextAll.map((e, i) => {
        return `${e} `;
      }),
      /* @__PURE__ */ jsx(
        Typography,
        {
          sx: { color: primaryColor },
          component: "span",
          variant: "inherit",
          children: lastLetters
        }
      )
    ] })
  ] });
};

const menuCard = [
  {
    image: "/image/menu1.png",
    title: "Fattoush salad",
    description: "Description of the item",
    price: 24,
    star: 4.8
  },
  {
    image: "/image/menu1.png",
    title: "Vegetable salad",
    description: "Description of the item",
    price: 26,
    star: 4.6
  },
  {
    image: "/image/menu1.png",
    title: "Egg vegi salad",
    description: "Description of the item",
    price: 23,
    star: 4.4
  },
  {
    image: "/image/menu1.png",
    title: "Fattoush salad",
    description: "Description of the item",
    price: 24,
    star: 4.8
  },
  {
    image: "/image/menu1.png",
    title: "Vegetable salad",
    description: "Description of the item",
    price: 26,
    star: 4.6
  },
  {
    image: "/image/menu1.png",
    title: "Egg vegi salad",
    description: "Description of the item",
    price: 23,
    star: 4.4
  },
  {
    image: "/image/menu1.png",
    title: "Fattoush salad",
    description: "Description of the item",
    price: 24,
    star: 4.8
  },
  {
    image: "/image/menu1.png",
    title: "Vegetable salad",
    description: "Description of the item",
    price: 26,
    star: 4.6
  },
  {
    image: "/image/menu1.png",
    title: "Egg vegi salad",
    description: "Description of the item",
    price: 23,
    star: 4.4
  }
];
const CarouselMenu = (props) => {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi);
  return /* @__PURE__ */ jsxs(Box, { className: "embla", component: "section", children: [
    /* @__PURE__ */ jsxs(Box, { children: [
      /* @__PURE__ */ jsxs(
        Box,
        {
          sx: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end"
          },
          children: [
            /* @__PURE__ */ jsx(
              Title,
              {
                subtitle: "Special Dishes",
                title: "Standout Dishes From Our Menu",
                widthBox: "30%"
              }
            ),
            /* @__PURE__ */ jsxs(Box, { className: "embla__buttons", children: [
              /* @__PURE__ */ jsx(
                PrevButton,
                {
                  onClick: onPrevButtonClick,
                  disabled: prevBtnDisabled
                }
              ),
              /* @__PURE__ */ jsx(
                NextButton,
                {
                  onClick: onNextButtonClick,
                  disabled: nextBtnDisabled
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsx(Box, { className: "embla__dots", children: scrollSnaps.map((_, index) => /* @__PURE__ */ jsx(
        DotButton,
        {
          onClick: () => onDotButtonClick(index),
          className: "embla__dot".concat(
            index === selectedIndex ? " embla__dot--selected" : ""
          )
        },
        index
      )) })
    ] }),
    /* @__PURE__ */ jsx(Box, { className: "embla__viewport", ref: emblaRef, children: /* @__PURE__ */ jsx(Box, { className: "embla__container", children: menuCard.map((e, i) => {
      return /* @__PURE__ */ jsx(Box, { className: "embla__slide", children: /* @__PURE__ */ jsx(
        MenuCard,
        {
          image: e.image,
          title: e.title,
          description: e.description,
          price: e.price,
          star: e.star
        }
      ) }, `${e.title}-${i}`);
    }) }) })
  ] });
};

const styleFooter = {
  margin: marginBody,
  padding: "40px 0px 0px 0px",
  height: 400,
  display: "grid",
  gridTemplateColumns: "30% 70%"
};
const styleDescriptionFinal = {
  width: "50%",
  marginTop: 5
};
const styleLinksFooter = {
  display: "flex",
  justifyContent: "flex-start",
  gap: "150px"
};
const styleSocialBtn = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  gap: "10px"
};
const styleCopyright = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start"
};

const Logo = () => {
  return /* @__PURE__ */ jsx("img", { src: "/image/letter-logo.svg" });
};

const bgPrimaryButton = {
  backgroundColor: primaryColor
};
const bgSecondaryButton = {
  backgroundColor: ligthColor
};
const bgTransparentButton = {
  backgroundColor: "transparent"
};
const bgShadownPrimaryButton = {
  boxShadow: `0px 7px 12px 0px ${primaryColor}`
};
const bgShadownNormalButton = {
  boxShadow: "0px 7px 12px 0px #6a6a6a"
};
const btnButton = {
  borderRadius: "25px",
  textTransform: "capitalize"
};

const Button = ({
  text,
  aloneIcon = false,
  Icon,
  secondary,
  transparent,
  shadowNormal,
  shadowPrimary
}) => {
  let sxStyles = {};
  switch (true) {
    case secondary: {
      sxStyles = { ...btnButton, ...bgSecondaryButton };
      break;
    }
    case transparent: {
      sxStyles = { ...btnButton, ...bgTransparentButton };
      break;
    }
    default: {
      sxStyles = { ...btnButton, ...bgPrimaryButton };
      break;
    }
  }
  const designButton = {
    normal: {
      padding: "10px 30px"
    },
    aloneIcon: {
      padding: "10px 10px"
    }
  };
  sxStyles = {
    ...sxStyles,
    ...designButton[`${aloneIcon ? "aloneIcon" : "normal"}`]
  };
  const designShadownButton = {
    normal: bgShadownNormalButton,
    primary: bgShadownPrimaryButton
  };
  if (shadowNormal || shadowPrimary) {
    sxStyles = {
      ...sxStyles,
      ...designShadownButton[shadowNormal ? "normal" : "primary"]
    };
  }
  const ButtonIcon = /* @__PURE__ */ jsx(Button$1, { variant: "contained", startIcon: Icon && /* @__PURE__ */ jsx(Icon, {}), sx: sxStyles, children: text });
  const ButtonAlone = /* @__PURE__ */ jsx(Button$1, { variant: "contained", sx: sxStyles, children: text });
  return aloneIcon ? /* @__PURE__ */ jsx(IconButton, { "aria-label": "delete", size: "large", sx: sxStyles, children: Icon && /* @__PURE__ */ jsx(Icon, {}) }) : Icon ? ButtonIcon : ButtonAlone;
};

const styleTitleList = {
  fontWeight: "bold"
};

const ListLink = ({ title, listLinks }) => {
  return /* @__PURE__ */ jsxs(List, { dense: true, children: [
    /* @__PURE__ */ jsx(ListItem, { children: /* @__PURE__ */ jsx(
      ListItemText,
      {
        sx: styleTitleList,
        disableTypography: true,
        primary: title
      }
    ) }),
    listLinks.map((e, i) => {
      return /* @__PURE__ */ jsx(ListItem, { children: /* @__PURE__ */ jsx(ListItemText, { primary: e.label }) }, `${e.label}-${i}`);
    })
  ] });
};

const usefulLinks = [
  { label: "About us", link: "#" },
  { label: "Events", link: "#" },
  { label: "Blogs", link: "#" },
  { label: "FAQ", link: "#" }
];
const mainMenu = [
  { label: "Home", link: "#" },
  { label: "Offers", link: "#" },
  { label: "Menus", link: "#" },
  { label: "Reservation", link: "#" }
];
const contactUs = [
  { label: "example@email.com", link: "#" },
  { label: "+64 958 248 966", link: "#" },
  { label: "Social media", link: "#" }
];
const Footer = () => {
  return /* @__PURE__ */ jsxs(Box, { sx: styleFooter, component: "footer", children: [
    /* @__PURE__ */ jsxs(Box, { children: [
      /* @__PURE__ */ jsx(Logo, {}),
      /* @__PURE__ */ jsx(Typography, { sx: styleDescriptionFinal, component: "p", variant: "body1", children: "Savor the artistry where every dish is a culinary masterpiece" })
    ] }),
    /* @__PURE__ */ jsxs(Box, { sx: styleLinksFooter, children: [
      /* @__PURE__ */ jsx(ListLink, { title: "Useful links", listLinks: usefulLinks }),
      /* @__PURE__ */ jsx(ListLink, { title: "Main Menu", listLinks: mainMenu }),
      /* @__PURE__ */ jsx(ListLink, { title: "Contact Us", listLinks: contactUs })
    ] }),
    /* @__PURE__ */ jsxs(Box, { sx: styleSocialBtn, children: [
      /* @__PURE__ */ jsx(Button, { aloneIcon: true, Icon: FacebookOutlined }),
      /* @__PURE__ */ jsx(Button, { aloneIcon: true, Icon: Instagram }),
      /* @__PURE__ */ jsx(Button, { aloneIcon: true, Icon: Twitter }),
      /* @__PURE__ */ jsx(Button, { aloneIcon: true, Icon: YouTube })
    ] }),
    /* @__PURE__ */ jsx(Box, { sx: styleCopyright, children: /* @__PURE__ */ jsxs(Typography, { variant: "body1", component: "strong", children: [
      "Copyright ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Dscode | All rights reserved"
    ] }) })
  ] });
};

const linkStyle = {
  fontSize: 15,
  textDecoration: "none",
  color: darkColor,
  "&:hover": {
    color: primaryColor
  },
  fontWeight: "600"
};

function BasicMenu({ text, menu }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return /* @__PURE__ */ jsxs(Box, { children: [
    /* @__PURE__ */ jsx(
      Button$2,
      {
        sx: {
          fontSize: 15,
          color: darkColor,
          fontWeight: "600",
          textTransform: "capitalize",
          padding: 0
        },
        id: "basic-button",
        "aria-controls": open ? "basic-menu" : void 0,
        "aria-haspopup": "true",
        "aria-expanded": open ? "true" : void 0,
        onClick: handleClick,
        endIcon: /* @__PURE__ */ jsx(
          KeyboardArrowDown,
          {
            fontSize: "medium",
            sx: { fill: primaryColor, margin: 0 }
          }
        ),
        children: text
      }
    ),
    /* @__PURE__ */ jsx(
      Menu,
      {
        id: "basic-menu",
        anchorEl,
        open,
        onClose: handleClose,
        slotProps: {
          list: {
            "aria-labelledby": "basic-button"
          }
        },
        children: menu.map((e, i) => {
          return /* @__PURE__ */ jsx(MenuItem, { onClick: handleClose, children: e.label }, `${e.label}-${i}`);
        })
      }
    )
  ] });
}

const Link = (props) => {
  return props.isMenu && props.subMenu ? /* @__PURE__ */ jsx(BasicMenu, { text: props.label, menu: props.subMenu }) : /* @__PURE__ */ jsx(Link$1, { sx: linkStyle, href: props.href, children: props.label });
};

const navStyle = {
  padding: "20px 0px",
  margin: marginBody,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const menu = [
  { label: "Home", href: "#", isMenu: false },
  {
    label: "Menu",
    href: "#",
    isMenu: true,
    subMenu: [{ label: "Profile" }, { label: "About" }]
  },
  {
    label: "Services",
    href: "#",
    isMenu: true,
    subMenu: [
      { label: "Profile" },
      { label: "About" },
      { label: "Aqui no mas" }
    ]
  },
  { label: "Offers", href: "#", isMenu: false }
];
function Header() {
  return /* @__PURE__ */ jsxs(Box, { sx: navStyle, children: [
    /* @__PURE__ */ jsx(Logo, {}),
    /* @__PURE__ */ jsx(
      Box,
      {
        sx: {
          display: "flex",
          width: "40%",
          justifyContent: "space-evenly",
          alignItems: "center"
        },
        children: menu.map((e, i) => {
          return /* @__PURE__ */ jsx(
            Link,
            {
              label: e.label,
              href: e.href,
              isMenu: e.isMenu,
              subMenu: e.subMenu
            },
            `${e.label}-${i}`
          );
        })
      }
    ),
    /* @__PURE__ */ jsxs(Box, { children: [
      /* @__PURE__ */ jsx(Button, { aloneIcon: true, Icon: SearchOutlined, transparent: true }),
      /* @__PURE__ */ jsx(Button, { aloneIcon: true, Icon: ShoppingBagOutlined, transparent: true }),
      /* @__PURE__ */ jsx(Button, { text: "Contact", Icon: PhoneOutlined })
    ] })
  ] });
}

const ImagePeople = () => {
  return /* @__PURE__ */ jsxs(
    Box,
    {
      sx: {
        position: "relative",
        width: 500,
        height: 550
      },
      children: [
        /* @__PURE__ */ jsx(
          Box,
          {
            sx: {
              backgroundImage: `url('/image/image.webp')`,
              backgroundSize: "100% 100%",
              backgroundRepeat: "no-repeat",
              backgroundPositionX: "-15px",
              width: "100%",
              height: "100%",
              position: "absolute",
              bottom: 0
            }
          }
        ),
        /* @__PURE__ */ jsx(
          Box,
          {
            sx: {
              background: primaryColor,
              width: "85%",
              height: "76%",
              borderRadius: "50%",
              position: "absolute",
              bottom: "-1px",
              left: "10%",
              zIndex: "-1"
            }
          }
        )
      ]
    }
  );
};

const styleSimpleCard = {
  width: 280,
  display: "flex",
  backgroundColor: ligthColor,
  padding: "15px",
  borderRadius: "20px",
  boxShadow: "0px 7px 12px 0px #8f8f8fff",
  gap: 2
};
const styleImageCard = {
  width: 80,
  height: 80
};

const SimpleCard = ({ image, title, price, star }) => {
  return /* @__PURE__ */ jsxs(Box, { sx: styleSimpleCard, children: [
    /* @__PURE__ */ jsx("img", { src: image, style: styleImageCard }),
    /* @__PURE__ */ jsxs(Box, { children: [
      /* @__PURE__ */ jsx(Typography, { variant: "h6", children: title }),
      /* @__PURE__ */ jsx(
        Rating,
        {
          name: "simple-uncontrolled",
          defaultValue: star
        }
      ),
      /* @__PURE__ */ jsxs(Typography, { variant: "body2", component: "span", children: [
        "$",
        price.toFixed(2)
      ] })
    ] })
  ] });
};

const $$Hero = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Grid", Grid, { "container": true, "spacing": 2, "sx": { margin: marginBody }, "client:load": true, "client:component-hydration": "load", "client:component-path": "@mui/material", "client:component-export": "Grid" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Grid", Grid, { "size": 6, "sx": {
    height: 550,
    padding: "70px 0px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-evenly"
  } }, { "default": ($$result3) => renderTemplate` ${renderComponent($$result3, "Title", Title, { "client:load": true, "title": "Dive into Delights Of Delectable Food", "colorLastLetters": true, "client:component-hydration": "load", "client:component-path": "@/components/title/Title", "client:component-export": "default" })} ${renderComponent($$result3, "Typography", Typography, { "variant": "body1" }, { "default": ($$result4) => renderTemplate`
Where Each Plate Weaves a Story of Culinary Mastery and Passionate
      Craftsmanship
` })} ${renderComponent($$result3, "Box", Box, { "sx": {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "30px"
  } }, { "default": ($$result4) => renderTemplate` ${renderComponent($$result4, "Button", Button, { "text": "Order Now", "shadowPrimary": true })} ${renderComponent($$result4, "Box", Box, { "sx": {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "15px"
  } }, { "default": ($$result5) => renderTemplate` ${renderComponent($$result5, "Typography", Typography, { "variant": "body1", "component": "span" }, { "default": ($$result6) => renderTemplate`Watch Video` })} ${renderComponent($$result5, "Button", Button, { "aloneIcon": true, "Icon": PlayArrow, "transparent": true, "shadowNormal": true })} ` })} ` })} ` })} ${renderComponent($$result2, "Grid", Grid, { "size": 6 }, { "default": ($$result3) => renderTemplate` ${renderComponent($$result3, "Box", Box, { "sx": {
    width: "100%",
    height: 500,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative"
  } }, { "default": ($$result4) => renderTemplate` ${renderComponent($$result4, "ImagePeople", ImagePeople, {})} ${renderComponent($$result4, "Box", Box, { "sx": {
    width: "100%",
    position: "absolute",
    bottom: -95,
    display: "flex",
    justifyContent: "space-around"
  } }, { "default": ($$result5) => renderTemplate` ${renderComponent($$result5, "SimpleCard", SimpleCard, { "image": "/image/sc-1.png", ",": true, "title": "Spicy noodles", "price": 18, "star": 3 })} ${renderComponent($$result5, "SimpleCard", SimpleCard, { "image": "/image/sc-1.png", ",": true, "title": "Vegetarian", "price": 23, "star": 4 })} ` })} ` })} ` })} ` })}`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/view/hero/Hero.astro", void 0);

const $$Presentation = createComponent(($$result, $$props, $$slots) => {
  const OPTIONS = { slidesToScroll: "auto" };
  const SLIDE_COUNT = 10;
  const SLIDES = Array.from(Array(SLIDE_COUNT).keys());
  return renderTemplate`${maybeRenderHead()}<section> ${renderComponent($$result, "Header", Header, { "client:load": true, "client:component-hydration": "load", "client:component-path": "@/components/header/Header", "client:component-export": "default" })} ${renderComponent($$result, "Hero", $$Hero, {})} ${renderComponent($$result, "CarouselMenu", CarouselMenu, { "client:load": true, "slides": SLIDES, "options": OPTIONS, "client:component-hydration": "load", "client:component-path": "@/components/carouselMenu/CarouselMenu", "client:component-export": "default" })} ${renderComponent($$result, "Footer", Footer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "@/components/footer/Footer", "client:component-export": "Footer" })} </section>`;
}, "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/presentation/Presentation.astro", void 0);

const $$file = "/home/blade-liger/Work/sistemas/2025/tecnologias-emergentes/astro-dashboard/src/pages/presentation/Presentation.astro";
const $$url = "/presentation/Presentation";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Presentation,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$Presentation as $, _page as _ };
