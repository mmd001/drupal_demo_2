(function (Drupal) {
  if (typeof Drupal.Ajax !== 'undefined') {
    const BODY_CLASS = 'ajax-throbber-body';
    const BODY_CLASS_FULLSCREEN = `${BODY_CLASS}--full`;
    const ELEMENT_CLASS = 'ajax-throbber-element';

    const setProgressIndicatorFullscreenOrigin = Drupal.Ajax.prototype.setProgressIndicatorFullscreen;
    Drupal.Ajax.prototype.setProgressIndicatorFullscreen = function () {
      document.body.classList.add(BODY_CLASS);
      if (this.element) {
        this.element.classList.add(ELEMENT_CLASS);
      }
      setProgressIndicatorFullscreenOrigin.call(this);
    };

    const setProgressIndicatorThrobberOrigin = Drupal.Ajax.prototype.setProgressIndicatorThrobber;
    Drupal.Ajax.prototype.setProgressIndicatorThrobber = function () {
      document.body.classList.add(BODY_CLASS, BODY_CLASS_FULLSCREEN);
      if (this.element) {
        this.element.classList.add(ELEMENT_CLASS);
        this.element.dispatchEvent(new Event('drupalAjaxStart'));
      }
      setProgressIndicatorThrobberOrigin.call(this);
    }

    const successOrigin = Drupal.Ajax.prototype.success;
    Drupal.Ajax.prototype.success = function (response, status) {
      document.body.classList.remove(BODY_CLASS, BODY_CLASS_FULLSCREEN);
      if (this.element) {
        this.element.classList.remove(ELEMENT_CLASS);
        this.element.dispatchEvent(new Event('drupalAjaxEnd'));
        this.element.dispatchEvent(new Event('drupalAjaxEndSuccess'));
      }
      successOrigin.call(this, response, status);
    };

    const errorOrigin = Drupal.Ajax.prototype.error;
    Drupal.Ajax.prototype.error = function (xmlhttprequest, uri, customMessage) {
      document.body.classList.remove(BODY_CLASS, BODY_CLASS_FULLSCREEN);
      if (this.element) {
        this.element.classList.remove(ELEMENT_CLASS);
        this.element.dispatchEvent(new Event('drupalAjaxEnd'));
        this.element.dispatchEvent(new Event('drupalAjaxEndError'));
      }
      errorOrigin.call(this, xmlhttprequest, uri, customMessage);
    };

    Drupal.theme.ajaxProgressIndicatorFullscreen = () => '<div class="ajax-progress ajax-throbber--full">' +
      '<span class="visually-hidden">' + Drupal.t('Loading...') + '</span>' +
      '</div>';

    Drupal.theme.ajaxProgressThrobber = (message) => {
      // Build markup without adding extra white space since it affects rendering.
      const messageMarkup =
        typeof message === 'string'
          ? Drupal.theme('ajaxProgressMessage', message)
          : '';
      const throbber = '<div class="loading loading-spinner loading-sm"></div>';
      return `<div class="ajax-progress ajax-progress-throbber">${throbber}<div class="hidden">${messageMarkup}</div></div>`;
    };
  }
})(Drupal);
