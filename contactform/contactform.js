jQuery(document).ready(function ($) {
  "use strict";

  // Replace with your Edition 2 (2027) Google Form formResponse endpoint once created
  var GOOGLE_FORM_URL = "";

  $('form.contactForm').submit(function () {
    var f = $(this).find('.form-group'),
      ferror = false,
      emailExp = /^[^\s()<>@,;:\/]+@\w[\w\.-]+\.[a-z]{2,}$/i;

    f.children('input, textarea').each(function () {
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
        }
        i.next('.validation').html(ierror ? (i.attr('data-msg') !== undefined ? i.attr('data-msg') : 'Invalid input') : '').toggle(ierror);
      }
    });

    if (ferror) return false;

    if (!GOOGLE_FORM_URL) {
      $("#sendmessage").removeClass("show");
      $("#errormessage")
        .addClass("show")
        .html('Contact form endpoint is not linked yet. Please reach us directly at <a href="mailto:d3mat@psgias.ac.in">d3mat@psgias.ac.in</a>.');
      return false;
    }

    var formData = $(this).serialize();
    var container = document.getElementById("contactContainer");
    var iframe = document.createElement("iframe");
    iframe.src = GOOGLE_FORM_URL + "?" + formData + "&submit=Submit";
    iframe.name = "contact-iframe";
    iframe.id = "contact-iframe";
    iframe.style.display = "none";
    container.innerHTML = "";
    container.appendChild(iframe);

    var response = document.getElementById('contact-iframe');
    if (response) {
      $("#sendmessage").addClass("show");
      $("#errormessage").removeClass("show");
      $('.contactForm').find("input[type='text'], input[type='email'], textarea").val("");
    } else {
      $("#sendmessage").removeClass("show");
      $("#errormessage").addClass("show").html("There was an error submitting the form. Please try again.");
    }

    return false;
  });
});
