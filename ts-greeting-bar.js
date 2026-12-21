/* =========================================================
   Taft Systems greeting bar for the NEW UI dashboard (version 1.0.2)
   Use together with ts-greeting-bar.css.
   Plain JavaScript, no <script> tags.
   The user's first name comes from window.tsFirstName, which is set
   in the agency Custom JS field before this file loads.
   ========================================================= */
(function () {
  if (window.__gbNew) return;
  window.__gbNew = true;

  function stamp(el) {
    var n = new Date();
    var date = n.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
    var time = n.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', hour12: true });
    el.textContent = date + ' · ' + time;
  }

  function greeting() {
    var h = new Date().getHours();
    return h < 12 ? 'Good morning' : (h < 18 ? 'Good afternoon' : 'Good evening');
  }

  function build() {
    var greet = greeting();
    var d = document.createElement('div');
    d.className = 'gb-bar';
    d.innerHTML =
      '<div class="gb-inner">' +
        '<div class="gb-left">' +
          '<h2 class="gb-hello"></h2>' +
          '<p class="gb-sub">Your dashboard is a great place to start your day.</p>' +
        '</div>' +
        '<div class="gb-right">' +
          '<a class="gb-primary" href="mailto:hello@taftsystems.com" target="_blank" rel="noopener">Email Taft Systems</a>' +
          '<div class="gb-stack">' +
            '<div class="gb-eyebrow"></div>' +
            '<a href="https://taftsystems.com/zoom/" target="_blank" rel="noopener">Join Office Hours at 12p ET (M-F)</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    var raw = String(window.tsFirstName || '');
    var first = (raw.indexOf('{' + '{') > -1) ? '' : raw.trim().split(/\s+/)[0];
    var hello = d.querySelector('.gb-hello');
    var greetText = document.createTextNode(greet + (first ? ', ' : ' '));
    hello.appendChild(greetText);

    // every 30 seconds: refresh the date/time chip and the greeting (morning, afternoon, evening)
    var chip = d.querySelector('.gb-eyebrow');
    stamp(chip);
    var tick = setInterval(function () {
      if (!document.body.contains(d)) { clearInterval(tick); return; }
      stamp(chip);
      greetText.nodeValue = greeting() + (first ? ', ' : ' ');
    }, 30000);
    if (first) {
      var n = document.createElement('span');
      n.className = 'gb-name';
      n.textContent = first;
      hello.appendChild(n);
      hello.appendChild(document.createTextNode(' '));
    }
    var w = document.createElement('span');
    w.className = 'gb-wave';
    w.innerHTML = '&#128075;';
    hello.appendChild(w);
    return d;
  }

  function ensure() {
    var sc = document.getElementById('location-dashboard');
    if (!sc) return;
    if (sc.querySelector(':scope > .gb-bar')) return;
    sc.insertBefore(build(), sc.firstChild);
  }

  var pending = false;
  new MutationObserver(function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; ensure(); });
  }).observe(document.body, { childList: true, subtree: true });
  ensure();
})();
