/**
 * @file
 */

((Drupal, once) => {
  Drupal.behaviors.paCalendarSummary = {
    attach(context) {
      once('paCalendarSummary', '.demo-calendar-summary', context).forEach((el) => {
        const slider = el.querySelector('.swiper');

        const swiper = new Swiper(slider, {
          slidesPerView: 1,
          spaceBetween: 16,
          navigation: {
            nextEl: el.querySelector('.swiper-button-next'),
            prevEl: el.querySelector('.swiper-button-prev'),
            addIcons: false,
          },
          breakpoints: {
            560: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
            1200: {
              slidesPerView: 5,
            },
          },
        });
      });
    }
  };
})(Drupal, once);
