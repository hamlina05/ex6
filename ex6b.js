$(document).ready(function() {
  // Function to compute and update fields
  function updateValues() {
    const amount = parseFloat($('#amount').val()) || 0;
    const gstRate = parseFloat($('#gst_rate').val()) || 0;

    const gstAmount = (amount * gstRate) / 100;
    const total = amount + gstAmount;

    $('#actual_amount').text(amount.toFixed(2));
    $('#gst_amount').text(gstAmount.toFixed(2));
    $('#total_amount').text(total.toFixed(2));
  }

  // Trigger calculation when amount changes or GST rate changes
  $('#amount').on('input', updateValues);
  $('#gst_rate').on('change', updateValues);

  // Reset button handler
  $('#reset').on('click', function() {
    $('#amount').val('0');
    $('#gst_rate').val('0');
    updateValues();
  });

  // Initial calculation on page load
  updateValues();
});
