/**
 * @file
 * Message template overrides.
 */

((Drupal, once) => {
  /**
   * Overrides message theme function.
   *
   * @param {object} message
   *   The message object.
   * @param {string} message.text
   *   The message text.
   * @param {object} options
   *   The message context.
   * @param {string} options.type
   *   The message type.
   * @param {string} options.id
   *   ID of the message, for reference.
   *
   * @return {HTMLElement}
   *   A DOM Node.
   */
  Drupal.theme.message = ({ text }, { type, id }) => {
    const messagesTypes = Drupal.Message.getMessageTypeLabels();
    const messageWrapper = document.createElement('div');
    const alertType = type === 'status' ? 'success' : type;
    messageWrapper.setAttribute(
      'class',
      `alert alert-${alertType}`,
    );
    messageWrapper.setAttribute(
      'role',
      type === 'error' || type === 'warning' ? 'alert' : 'status',
    );
    messageWrapper.setAttribute('aria-labelledby', `${id}-title`);
    messageWrapper.setAttribute('data-drupal-message-id', id);
    messageWrapper.setAttribute('data-drupal-message-type', type);

    messageWrapper.innerHTML = `
    <svg width="24" height="24" aria-hidden="true">
      <use href="/themes/custom/demo_theme_2/img/sprites/default-icons.svg#${type}"></use>
    </svg>
    <div class="alert__text">
       <h2 class="visually-hidden">
        ${messagesTypes[type]}
      </h2>
         ${text}
    </div>
    <button type="button" class="alert__close" aria-label="Close Error message">
      <svg width="24" height="24" aria-hidden="true">
        <use href="/themes/custom/demo_theme_2/img/sprites/default-icons.svg#close"></use>
      </svg>
    </button>`;

    return messageWrapper;
  };

  Drupal.behaviors.demoAlerts = {
    attach(context) {
      if (Drupal.demoAlertsUserInteracted === undefined) {
        Drupal.demoAlertsUserInteracted = false;
      }

      once('demoAlerts', '[data-drupal-messages] .alert', context)
        .forEach((alert, index) => {
          const btn = alert.querySelector('.alert__close');

          const removeAlert = () => {
            alert.style.opacity = '0';
            setTimeout(() => alert.remove(), 300);
          };

          if (btn) {
            btn.addEventListener('click', () => {
              Drupal.demoAlertsUserInteracted = true;
              removeAlert();
            });
          }

          const timeout = setTimeout(() => {
            if (
              !Drupal.demoAlertsUserInteracted &&
              document.body.contains(alert)
            ) {
              removeAlert();
            }
          }, 8 * 1000 + index * 300);

          alert.addEventListener('mouseenter', () => {
            Drupal.demoAlertsUserInteracted = true;
            clearTimeout(timeout);
          });
        });
    }
  };
})(Drupal, once);
