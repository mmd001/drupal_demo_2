(function (Drupal, drupalSettings, once) {
  Drupal.behaviors.demoMenu = {
    attach(context) {
      once('demoMenu', 'header.header', context).forEach(header => {
        const mobileMenu = header.querySelector('#mobile-menu');
        const openButton = header.querySelector('.js-mobile-open');
        const closeButton = header.querySelector('.js-mobile-close');
        const mainMenu = header.querySelector('.menu--main');
        const userMenu = header.querySelector('.menu--main-center');

        if (openButton && mobileMenu && closeButton) {
          openButton.addEventListener('click', () => {
            header.classList.add('header--menu-open');
          });

          closeButton.addEventListener('click', () => {
            header.classList.remove('header--menu-open');
          });

          if (mainMenu) {
            mobileMenu.append(mainMenu.cloneNode(true))
          }

          if (userMenu) {
            mobileMenu.append(userMenu.cloneNode(true))
          }
        }
      });
    }
  }

  Drupal.behaviors.demoAside= {
    attach(context) {
      once('demoAside', '.region--aside', context).forEach(aside => {
        const toggle = aside.querySelector('.page-aside__toggle');

        toggle.addEventListener('click', () => {
          aside.classList.toggle('is-open');
        });

        setTimeout(() => {
          const accountActiveItem = aside.querySelector('.menu--account a.is-active');
          const text = toggle.querySelector('#page-aside__title');
          if (accountActiveItem && text) {
            text.innerHTML = accountActiveItem.innerHTML;
          }
        }, 200);
      });
    }
  }
})(Drupal, window.drupalSettings, once);
