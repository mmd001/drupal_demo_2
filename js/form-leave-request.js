(function (Drupal, $, once) {
  Drupal.behaviors.demoLeaveRequestForm = {
    attach(context) {

      once('demoLeaveRequestForm', '.leave-request-form').forEach(form => {
        const startDateEl = form.querySelector('input[name="date_from[0][value][date]"]');
        const startTimeEl = form.querySelector('input[name="date_from[0][value][time]"]');
        const endDateEl = form.querySelector('input[name="date_to[0][value][date]"]');
        const endTimeEl = form.querySelector('input[name="date_to[0][value][time]"]');
        const datePickerEl = form.querySelector('input.js-input-daterangepicker');
        const leaveType = form.querySelector('select[name="leave_type"]');

        if (!datePickerEl) return;

        const today = moment().startOf('day');

        const defaultStart = moment(today).hour(9).minute(0);
        const defaultEnd = moment(today).hour(18).minute(0);

        const parseDateTime = (date, time) => {
          if (date && time) {
            const dt = moment(`${date} ${time}`, 'YYYY-MM-DD HH:mm');
            return dt.isValid() ? dt : null;
          }
          return null;
        };

        let initialStart = parseDateTime(startDateEl.value, startTimeEl.value);
        let initialEnd = parseDateTime(endDateEl.value, endTimeEl.value);

        if (!initialStart) {
          initialStart = defaultStart;
          startDateEl.value = defaultStart.format('YYYY-MM-DD');
          startTimeEl.value = defaultStart.format('HH:mm');
        }

        if (!initialEnd) {
          initialEnd = defaultEnd;
          endDateEl.value = defaultEnd.format('YYYY-MM-DD');
          endTimeEl.value = defaultEnd.format('HH:mm');
        }

        const $datePickerEl = $(datePickerEl);
        const excludedDates = $(datePickerEl).data('excluded-dates') ?? {};
        const isAdmin = form.getAttribute('data-is-admin') === 'true';

        const daterangepickerOptions = {
          timePicker: true,
          timePicker24Hour: true,
          autoUpdateInput: true,
          locale: {
            format: 'D MMM YYYY HH:mm'
          },
          startDate: initialStart,
          endDate: initialEnd,
          parentEl: datePickerEl.parentNode,
          isInvalidDate: function (date) {
            const excluded = excludedDates.typeOverrides?.[leaveType.value] ?? excludedDates.default ?? {};

            if (excluded?.allowWeekends === false && (date.day() === 0 || date.day() === 6)) {
              return true;
            }

            return !!(excluded.excludedDays?.includes(date.format('YYYY-MM-DD')));
          }
        };

        // Only restrict past dates for non-admin users
        if (!isAdmin) {
          daterangepickerOptions.minDate = moment().startOf('day');
        }

        $datePickerEl.daterangepicker(daterangepickerOptions, function (start, end) {
          startDateEl.value = start.format('YYYY-MM-DD');
          startTimeEl.value = start.format('HH:mm');
          endDateEl.value = end.format('YYYY-MM-DD');
          endTimeEl.value = end.format('HH:mm');
        });
      });
    }
  };
})(Drupal, jQuery, once);
