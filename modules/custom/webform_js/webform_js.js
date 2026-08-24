(function ($) {

  Drupal.behaviors.webformJs = {
    attach: function (context, settings) {

      function calculateTotal() {

        var slots = parseInt(
          $('#edit-submitted-booking-details-number-of-slots').val(),
          10
        ) || 0;

        var weeks = parseInt(
          $('#edit-submitted-booking-details-weeks-to-book').val(),
          10
        ) || 0;

        var total = slots * weeks * 15;

        console.log('Slots: ' + slots);
        console.log('Weeks: ' + weeks);
        console.log('Total: ' + total);

        $('#total-cost').text('£' + total.toFixed(2));

        // Store the calculated value in the hidden Webform field.
        $('#edit-submitted-booking-details-booking-cost').val(total);

      }

      $('#edit-submitted-booking-details-number-of-slots')
        .bind('keyup change', calculateTotal);

      $('#edit-submitted-booking-details-weeks-to-book')
        .bind('keyup change', calculateTotal);

      calculateTotal();

    }
  };

})(jQuery);
