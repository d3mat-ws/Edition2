jQuery(document).ready(function ($) {
  "use strict";

  // Replace with your Edition 2 (2027) Google Form formResponse endpoint once created
  var GOOGLE_FORM_URL = "";

  $('form.registrationForm').submit(function () {
    var f = $(this).find('.form-group'),
      ferror = false,
      emailExp = /^[^\s()<>@,;:\/]+@\w[\w\.-]+\.[a-z]{2,}$/i;

    f.children('input').each(function () {
      var i = $(this);
      var rule = i.attr('data-rule');

      if (rule !== undefined) {
        var ierror = false;
        var pos = rule.indexOf(':', 0);
        if (pos >= 0) {
          var exp = rule.substr(pos + 1, rule.length);
          rule = rule.substr(0, pos);
        } else {
          rule = rule.substr(pos + 1, rule.length);
        }

        switch (rule) {
          case 'required':
            if (i.val().trim() === '') {
              ferror = ierror = true;
            }
            break;

          case 'minlen':
            if (i.val().trim().length < parseInt(exp, 10)) {
              ferror = ierror = true;
            }
            break;

          case 'email':
            if (!emailExp.test(i.val().trim())) {
              ferror = ierror = true;
            }
            break;

          case 'checked':
            if (!i.is(':checked')) {
              ferror = ierror = true;
            }
            break;

          case 'regexp':
            exp = new RegExp(exp);
            if (!exp.test(i.val())) {
              ferror = ierror = true;
            }
            break;
        }
        i.next('.validation').html(ierror ? (i.attr('data-msg') !== undefined ? i.attr('data-msg') : 'Invalid input') : '').toggle(ierror);
      }
    });

    if (ferror) return false;

    if (!GOOGLE_FORM_URL) {
      $("#sendregistration").removeClass("show");
      $("#errorregistration")
        .addClass("show")
        .html('Online registration form submission is not active yet. Please email <a href="mailto:d3mat@psgias.ac.in">d3mat@psgias.ac.in</a> for early inquiries.');
      return false;
    }

    var formData = $(this).serialize();
    var container = document.getElementById("registerContainer");
    var iframe = document.createElement("iframe");
    iframe.src = GOOGLE_FORM_URL + "?" + formData + "&submit=Submit";
    iframe.name = "register-iframe";
    iframe.id = "register-iframe";
    iframe.style.display = "none";
    container.innerHTML = "";
    container.appendChild(iframe);

    var response = document.getElementById('register-iframe');
    if (response) {
      $("#sendregistration").addClass("show");
      $("#errorregistration").removeClass("show");
      $('.registrationForm').remove();
    } else {
      $("#sendregistration").removeClass("show");
      $("#errorregistration").addClass("show").html("There was an error submitting the form. Please try again.");
    }

    return false;
  });
});
