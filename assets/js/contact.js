/* Contact letter + "coming soon" links.
   Setup (1 minute): get a free access key at https://web3forms.com (enter your email, the key arrives in your inbox),
   then paste it below. Messages are delivered to that email. */
var WEB3FORMS_KEY = '2629482f-6641-452d-9a7a-bcdebf9d6c09';
var SEND_TO = 'orquiolajennyjoy@gmail.com'; // fallback when no key is set

(function () {
  document.querySelectorAll('a[href="#"]').forEach(function (a) {
    a.setAttribute('aria-disabled', 'true');
    a.title = 'Coming soon';
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });
  var b = document.getElementById('send'), st = document.getElementById('sendst');
  if (!b) return;
  var fields = ['lt-n', 'lt-r', 'lt-m'].map(function (id) { return document.getElementById(id); });
  function v(id) { return document.getElementById(id).value.trim(); }
  function say(t) { st.textContent = t; }
  b.addEventListener('click', function () {
    var n = v('lt-n'), r = v('lt-r'), m = v('lt-m');
    if (!n || !r || !m) { say('Please fill in your name, email and message.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r)) { say('Please enter a valid email so I can reply.'); return; }
    if (WEB3FORMS_KEY.indexOf('PASTE_') === 0) {
      var body = 'My name is ' + n + '.\nYou can reply to ' + r + '.\n\n' + m;
      location.href = 'mailto:' + SEND_TO + '?subject=' + encodeURIComponent('A letter from ' + n) + '&body=' + encodeURIComponent(body);
      say('Opening your email app…'); return;
    }
    b.disabled = true; say('Sending…');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: 'A letter from ' + n + ' (ny– portfolio)', name: n, email: r, message: m })
    }).then(function (res) { return res.json(); }).then(function (data) {
      if (data && data.success) { say('Sent. Thank you, I will write back soon.'); fields.forEach(function (f) { f.value = ''; }); }
      else { say('Something went wrong. Please email ' + SEND_TO + ' instead.'); }
    }).catch(function () { say('Could not send. Check your connection or email ' + SEND_TO + '.'); })
      .then(function () { b.disabled = false; });
  });
})();
