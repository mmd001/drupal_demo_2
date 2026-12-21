// Add default dialog options.
(function ($) {
  $.widget('ui.dialog', $.ui.dialog, {
    options: {
      draggable: false,
      modal: true,
      autoOpen: false,
      closeOnEscape: true,
      open: function(event, ui) {
        const dialog = event.target.closest('.ui-dialog');
        if (!dialog) return;
        const closeBtn = dialog.querySelector('.ui-dialog-titlebar-close');
        closeBtn.setAttribute('aria-label', 'Close dialog');
        closeBtn.innerHTML = '<svg className="fill-current" width="32" height="32" aria-hidden="true"><use href="/themes/custom/demo_theme_2/img/sprites/default-icons.svg#close"></use></svg>'
      }
    }
  });
})(jQuery);
