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
import MenuCard from "../menuCard/menu-card";

type PropType = {
  slides: number[];
  options?: EmblaOptionsType;
};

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
    <section className="embla">
      <div className="embla__controls">
        <div className="embla__buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>

        <div className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={"embla__dot".concat(
                index === selectedIndex ? " embla__dot--selected" : ""
              )}
            />
          ))}
        </div>
      </div>
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          <div className="embla__slide">
            <MenuCard />
          </div>
          <div className="embla__slide">
            <MenuCard />
          </div>
          <div className="embla__slide">
            <MenuCard />
          </div>
          <div className="embla__slide">
            <MenuCard />
          </div>
          <div className="embla__slide">
            <MenuCard />
          </div>
          <div className="embla__slide">
            <MenuCard />
          </div>
          <div className="embla__slide">
            <MenuCard />
          </div>
          <div className="embla__slide">
            <MenuCard />
          </div>
          {/* {slides.map((index) => (
            <div className="embla__slide" key={index}>
              <div className="embla__slide__number">{index + 1}</div>
            </div>
          ))} */}
        </div>
      </div>
    </section>
  );
};

export default CarouselMenu;
