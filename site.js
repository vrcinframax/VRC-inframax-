/* Shared helper: sends a form as a pre-filled email to VRC InfraMax.
   (Static site - no server. The visitor's mail app opens with the message ready to send.) */
(function () {
  var TO = 'vrcinframax@gmail.com';
  window.sendInquiry = function (formId, fields, subject, successId) {
    var lines = fields.map(function (f) {
      var el = document.getElementById(f[1]);
      var v = el && el.value ? el.value.trim() : '-';
      return f[0] + ': ' + (v || '-');
    });
    lines.push('', 'Consent to be contacted per Privacy Policy: Yes', 'Sent via vrcinframax.info website form');
    var url = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    var box = document.getElementById(successId);
    if (box) { box.classList.remove('hidden'); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    window.location.href = url;
    // keep values until the mail app has taken over, then clear
    setTimeout(function () { var f = document.getElementById(formId); if (f) f.reset(); }, 1500);
  };
})();
