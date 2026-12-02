/* Portfolio contact form — controlled React inputs, one multi-field handler,
   validation with an errors object, and an accessible success state. */
(function () {
  "use strict";

  var root = document.getElementById("portfolio-contact-form");
  if (!root) return;

  if (!window.React || !window.ReactDOM) {
    root.innerHTML =
      '<p class="form-note">This contact form needs JavaScript. ' +
      'You can email me directly at <a href="mailto:xasanove879@gmail.com">xasanove879@gmail.com</a>.</p>';
    return;
  }

  var h = React.createElement;
  var useState = React.useState;

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var MAX = 500;
  var EMPTY = { name: "", email: "", message: "" };

  function validateField(name, value) {
    var v = (value || "").trim();
    if (name === "name") {
      if (!v) return "Please enter your name.";
      if (v.length < 2) return "Your name needs at least 2 characters.";
    }
    if (name === "email") {
      if (!v) return "Please enter your email address.";
      if (!EMAIL.test(v)) return "Enter a valid email address, like you@example.com.";
    }
    if (name === "message") {
      if (!v) return "Please write a message.";
      if (v.length < 10) return "A little more detail helps — at least 10 characters.";
    }
    return "";
  }

  function ContactForm() {
    var formState = useState(EMPTY);
    var form = formState[0];
    var setForm = formState[1];

    var errorsState = useState({});
    var errors = errorsState[0];
    var setErrors = errorsState[1];

    var touchedState = useState({});
    var touched = touchedState[0];
    var setTouched = touchedState[1];

    var submittedState = useState(false);
    var submitted = submittedState[0];
    var setSubmitted = submittedState[1];

    var statusState = useState("idle");
    var status = statusState[0];
    var setStatus = statusState[1];

    function handleChange(e) {
      var target = e.target;
      var name = target.name;
      var value = name === "message" ? target.value.slice(0, MAX) : target.value;

      setForm(function (prev) {
        var next = Object.assign({}, prev);
        next[name] = value;
        return next;
      });

      setErrors(function (prev) {
        if (!prev[name]) return prev;
        var next = Object.assign({}, prev);
        delete next[name];
        return next;
      });
    }

    function handleBlur(e) {
      var name = e.target.name;
      setTouched(function (prev) {
        var next = Object.assign({}, prev);
        next[name] = true;
        return next;
      });
      var message = validateField(name, form[name]);
      setErrors(function (prev) {
        var next = Object.assign({}, prev);
        if (message) next[name] = message;
        else delete next[name];
        return next;
      });
    }

    function handleSubmit(e) {
      e.preventDefault();
      var found = {};
      ["name", "email", "message"].forEach(function (name) {
        var message = validateField(name, form[name]);
        if (message) found[name] = message;
      });
      setErrors(found);
      setSubmitted(true);
      if (Object.keys(found).length === 0) setStatus("success");
    }

    function reset() {
      setForm(EMPTY);
      setErrors({});
      setTouched({});
      setSubmitted(false);
      setStatus("idle");
    }

    function shown(name) {
      return submitted || touched[name] ? errors[name] : "";
    }

    if (status === "success") {
      var subject = "Portfolio message from " + form.name.trim();
      var body =
        form.message.trim() +
        "\n\n— " + form.name.trim() +
        " (" + form.email.trim() + ")";
      var mailto =
        "mailto:xasanove879@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      return h(
        "div",
        { className: "contact-form contact-success", role: "status", "aria-live": "polite" },
        h("p", { className: "eyebrow" }, "Message ready"),
        h("h3", null, "Thanks, " + form.name.trim() + "!"),
        h(
          "p",
          null,
          "Your message passed validation. Open it in your email app to send it — " +
            "or write to me directly at xasanove879@gmail.com."
        ),
        h(
          "div",
          { className: "form-actions" },
          h("a", { className: "btn", href: mailto }, "Open email app"),
          h(
            "button",
            { type: "button", className: "btn btn-ghost", onClick: reset },
            "Write another"
          )
        )
      );
    }

    function field(name, label, type, placeholder, autocomplete) {
      var error = shown(name);
      var errorId = "pc-" + name + "-error";
      return h(
        "div",
        { className: "form-field" },
        h("label", { className: "form-label", htmlFor: "pc-" + name }, label),
        h("input", {
          id: "pc-" + name,
          className: "form-input",
          name: name,
          type: type,
          value: form[name],
          onChange: handleChange,
          onBlur: handleBlur,
          placeholder: placeholder,
          autoComplete: autocomplete,
          "aria-invalid": !!error,
          "aria-describedby": error ? errorId : undefined
        }),
        error &&
          h(
            "p",
            { id: errorId, className: "form-error", role: "alert" },
            error
          )
      );
    }

    var messageError = shown("message");
    var messageErrorId = "pc-message-error";
    var remaining = MAX - form.message.length;

    return h(
      "form",
      { className: "contact-form", onSubmit: handleSubmit, noValidate: true },
      h("p", { className: "eyebrow" }, "Send a message"),
      h("h3", null, "Let's build something"),
      h(
        "p",
        { className: "form-intro" },
        "This form is a controlled React component built with the Week 13 " +
          "multi-field handler and an errors object."
      ),

      field("name", "Name", "text", "Your name", "name"),
      field("email", "Email", "email", "you@example.com", "email"),

      h(
        "div",
        { className: "form-field" },
        h("label", { className: "form-label", htmlFor: "pc-message" }, "Message"),
        h("textarea", {
          id: "pc-message",
          className: "form-input",
          name: "message",
          value: form.message,
          onChange: handleChange,
          onBlur: handleBlur,
          placeholder: "What would you like to talk about?",
          rows: 4,
          maxLength: MAX,
          "aria-invalid": !!messageError,
          "aria-describedby": messageError
            ? messageErrorId + " pc-message-count"
            : "pc-message-count"
        }),
        messageError &&
          h(
            "p",
            { id: messageErrorId, className: "form-error", role: "alert" },
            messageError
          ),
        h(
          "p",
          { id: "pc-message-count", className: "form-counter" },
          form.message.length + " / " + MAX + (remaining < 50 ? " — " + remaining + " left" : "")
        )
      ),

      h(
        "div",
        { className: "form-actions" },
        h("button", { className: "btn", type: "submit" }, "Send message")
      ),
      h(
        "p",
        { className: "form-note" },
        "No server is connected: submitting validates the fields and prepares " +
          "an email you can send from your own mail app."
      )
    );
  }

  ReactDOM.createRoot(root).render(h(ContactForm));
})();
