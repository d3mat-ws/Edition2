jQuery(document).ready(function ($) {
  "use strict";

  // Option 1 (Recommended for Google Drive file uploads + Google Sheets/Form logging):
  // Paste your deployed Google Apps Script Web App URL here to save uploaded transfer proof
  // PDFs/images directly into Google Drive along with registration details.
  var GOOGLE_APPS_SCRIPT_URL = "";

  // Option 2 (Text-only fallback):
  // Paste your Edition 2 (2027) Google Form formResponse endpoint if not using Apps Script.
  var GOOGLE_FORM_URL = "";

  var MAX_PROOF_BYTES = 10 * 1024 * 1024; // 10 MB
  var ALLOWED_MIME_TYPES = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif"
  ];
  var ALLOWED_EXT_REGEX = /\.(pdf|jpe?g|png|webp|gif)$/i;
  var DEFAULT_HELP_TEXT = "Accepted formats: PDF, JPG, PNG, WebP (max 10 MB).";

  function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function validateProofInput($input) {
    var inputEl = $input[0];
    var $validation = $input.siblings('.validation');
    var $help = $('#reg-proof-help');

    if (!inputEl || !inputEl.files || inputEl.files.length === 0) {
      $validation.html('').hide();
      $help.text(DEFAULT_HELP_TEXT);
      return true;
    }

    var file = inputEl.files[0];
    var validType =
      (file.type && ALLOWED_MIME_TYPES.indexOf(file.type) !== -1) ||
      ALLOWED_EXT_REGEX.test(file.name);

    if (!validType) {
      $validation.html('Please upload a valid PDF or image file (JPG, PNG, WebP, GIF).').show();
      $help.text(DEFAULT_HELP_TEXT);
      return false;
    }

    if (file.size > MAX_PROOF_BYTES) {
      $validation.html('File size must be 10 MB or smaller.').show();
      $help.text(DEFAULT_HELP_TEXT);
      return false;
    }

    $validation.html('').hide();
    $help.text('Selected: ' + file.name + ' (' + formatFileSize(file.size) + ')');
    return true;
  }

  $('#reg-proof').on('change', function () {
    validateProofInput($(this));
  });

  function readFileAsBase64(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var result = String(reader.result || '');
        var commaIndex = result.indexOf(',');
        resolve({
          name: file.name,
          mimeType: file.type || 'application/octet-stream',
          size: file.size,
          base64: commaIndex >= 0 ? result.slice(commaIndex + 1) : result
        });
      };
      reader.onerror = function () {
        reject(new Error('Could not read the uploaded transfer proof file.'));
      };
      reader.readAsDataURL(file);
    });
  }

  $('form.registrationForm').submit(function () {
    var $form = $(this);
    var f = $form.find('.form-group'),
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

    var $proofInput = $('#reg-proof');
    if (!validateProofInput($proofInput)) {
      ferror = true;
    }

    if (ferror) return false;

    var proofFile = $proofInput[0] && $proofInput[0].files && $proofInput[0].files[0] ? $proofInput[0].files[0] : null;

    // Submit with file upload to Google Drive via Google Apps Script Web App
    if (GOOGLE_APPS_SCRIPT_URL) {
      var $submitBtn = $form.find('button[type="submit"]');
      $submitBtn.prop('disabled', true).text('Submitting...');

      var payload = {};
      $form.serializeArray().forEach(function (field) {
        payload[field.name] = field.value;
      });

      var filePromise = proofFile ? readFileAsBase64(proofFile) : Promise.resolve(null);
      filePromise
        .then(function (fileData) {
          if (fileData) {
            payload.paymentProof = fileData;
          }
          return fetch(GOOGLE_APPS_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          });
        })
        .then(function () {
          $("#sendregistration").addClass("show");
          $("#errorregistration").removeClass("show");
          $form.remove();
        })
        .catch(function () {
          $submitBtn.prop('disabled', false).text('Register');
          $("#sendregistration").removeClass("show");
          $("#errorregistration").addClass("show").html("There was an error uploading your registration. Please try again.");
        });

      return false;
    }

    if (!GOOGLE_FORM_URL) {
      $("#sendregistration").removeClass("show");
      $("#errorregistration")
        .addClass("show")
        .html('Online registration form submission is not active yet. Please email <a href="mailto:d3mat@psgias.ac.in">d3mat@psgias.ac.in</a> for early inquiries.');
      return false;
    }

    var formData = $form.serialize();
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
      $form.remove();
    } else {
      $("#sendregistration").removeClass("show");
      $("#errorregistration").addClass("show").html("There was an error submitting the form. Please try again.");
    }

    return false;
  });
});
