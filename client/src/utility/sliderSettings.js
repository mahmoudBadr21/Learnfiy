import { Autoplay } from "swiper/modules";

export const sliderSettings = {
  modules: [Autoplay],
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  loop: true,
  slidesPerView: "auto",
  spaceBetween: 30,
  breakpoints: {
    480: {
      spaceBetween: 20,
    },
    970: {
      spaceBetween: 20,
    },
    1100: {
      spaceBetween: 20,
    },
  }
}