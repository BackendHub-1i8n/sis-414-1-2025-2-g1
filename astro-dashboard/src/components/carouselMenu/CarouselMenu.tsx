import React from "react";
import type { EmblaOptionsType } from "embla-carousel";
import { DotButton, useDotButton } from "./EmblaCarouselDotButton";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import useEmblaCarousel from "embla-carousel-react";
import "./style.css";
import MenuCard, { type IMenuCardProps } from "../menuCard/menu-card";
import { Box } from "@mui/material";
import Title from "../title/Title";

type PropType = {
  slides: number[];
  options?: EmblaOptionsType;
};

const menuCard: IMenuCardProps[] = [
  {
    image: "/image/menu1.png",
    title: "Fattoush salad",
    description: "Description of the item",
    price: 24.0,
    star: 4.8,
  },
  {
    image: "/image/menu1.png",
    title: "Vegetable salad",
    description: "Description of the item",
    price: 26.0,
    star: 4.6,
  },
  {
    image: "/image/menu1.png",
    title: "Egg vegi salad",
    description: "Description of the item",
    price: 23.0,
    star: 4.4,
  },
  {
    image: "/image/menu1.png",
    title: "Fattoush salad",
    description: "Description of the item",
    price: 24.0,
    star: 4.8,
  },
  {
    image: "/image/menu1.png",
    title: "Vegetable salad",
    description: "Description of the item",
    price: 26.0,
    star: 4.6,
  },
  {
    image: "/image/menu1.png",
    title: "Egg vegi salad",
    description: "Description of the item",
    price: 23.0,
    star: 4.4,
  },
  {
    image: "/image/menu1.png",
    title: "Fattoush salad",
    description: "Description of the item",
    price: 24.0,
    star: 4.8,
  },
  {
    image: "/image/menu1.png",
    title: "Vegetable salad",
    description: "Description of the item",
    price: 26.0,
    star: 4.6,
  },
  {
    image: "/image/menu1.png",
    title: "Egg vegi salad",
    description: "Description of the item",
    price: 23.0,
    star: 4.4,
  },
];

const CarouselMenu: React.FC<PropType> = (props) => {
  const { slides, options } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi);

  return (
    <Box className="embla" component="section">
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <Title
            subtitle="Special Dishes"
            title="Standout Dishes From Our Menu"
            widthBox="30%"
          />
          <Box className="embla__buttons">
            <PrevButton
              onClick={onPrevButtonClick}
              disabled={prevBtnDisabled}
            />
            <NextButton
              onClick={onNextButtonClick}
              disabled={nextBtnDisabled}
            />
          </Box>
        </Box>

        <Box className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={"embla__dot".concat(
                index === selectedIndex ? " embla__dot--selected" : ""
              )}
            />
          ))}
        </Box>
      </Box>
      <Box className="embla__viewport" ref={emblaRef}>
        <Box className="embla__container">
          {menuCard.map((e, i) => {
            return (
              <Box key={`${e.title}-${i}`} className="embla__slide">
                <MenuCard
                  image={e.image}
                  title={e.title}
                  description={e.description}
                  price={e.price}
                  star={e.star}
                />
              </Box>
            );
          })}
          {/* {slides.map((index) => (
            <div className="embla__slide" key={index}>
              <div className="embla__slide__number">{index + 1}</div>
            </div>
          ))} */}
        </Box>
      </Box>
    </Box>
  );
};

export default CarouselMenu;
