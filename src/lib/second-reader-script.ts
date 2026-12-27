// The script of the second reader's page, as text: it is written into the page, and the page's policy lets in this very text
// and no other script (second-reader-page.ts hashes it). It is plain old JavaScript on purpose (no arrows, no fetch, no
// promises): a phone of ten years ago has to run it. Everything it shows goes in as text, never as HTML.
//
// What it keeps: one random word for this browser, in localStorage, so that the link opens here again and nowhere else.
// Nothing of a report, and not the link's word: that is taken out of the address line at once, so it is in no history.

export const DEVICE_KEY = 'tsw-second-reader'

export const SCRIPT = String.raw`
(function (W, URL_, KEY) {
  'use strict';
  var WORD = /^[A-Za-z0-9_-]{43}$/;
  var page = document.getElementById('page');
  var live = document.getElementById('live');
  var token = null, device = null, busy = false, turn = 0, pressed = null;

  // ---- small parts
  function fill(text, values) {
    return text.replace(/\{(\w+)\}/g, function (all, key) { return values && values[key] != null ? String(values[key]) : all; });
  }
  function el(tag, text, cls) {
    var node = document.createElement(tag);
    if (text != null) node.appendChild(document.createTextNode(text));
    if (cls) node.className = cls;
    return node;
  }
  function add(parent) {
    for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]);
    return parent;
  }
  /** Text in which the few known things (W.links) can be tapped. Nothing from a report ever comes through here. */
  function linked(tag, text) {
    var node = el(tag), rest = text;
    for (var i = 0; i < W.links.length; i++) {
      var at = rest.indexOf(W.links[i].text);
      if (at < 0) continue;
      node.appendChild(document.createTextNode(rest.slice(0, at)));
      var link = el('a', W.links[i].text);
      link.href = W.links[i].href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      node.appendChild(link);
      rest = rest.slice(at + W.links[i].text.length);
    }
    node.appendChild(document.createTextNode(rest));
    return node;
  }
  function empty(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function button(label, press, cls) {
    var node = el('button', label, cls);
    node.type = 'button';
    node.onclick = function () { if (busy) return; pressed = node; press(node); pressed = null; };
    return node;
  }
  function say(text) { live.textContent = ''; live.textContent = text; }
  function when(iso) {
    var at = new Date(iso);
    if (isNaN(at.getTime())) return '';
    try { return at.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return at.toLocaleString(); }
  }
  function day(iso) {
    var at = new Date(iso);
    if (isNaN(at.getTime())) return '';
    try { return at.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); } catch (e) { return at.toLocaleDateString(); }
  }
  /** A new page: its heading gets the focus, so a screen reader starts there. */
  function show() {
    empty(page);
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) page.appendChild(arguments[i]);
    var head = page.getElementsByTagName('h1')[0];
    if (head) { head.tabIndex = -1; try { head.focus(); } catch (e) {} }
    window.scrollTo(0, 0);
  }

  // ---- the link's word and this browser's
  function take() {
    var word = String(window.location.hash || '').replace(/^#/, '');
    if (!word) return null;
    // Out of the address line, and so out of the history and of what a browser syncs.
    try { window.history.replaceState(null, '', window.location.pathname); } catch (e) { window.location.hash = ''; }
    return WORD.test(word) ? word : null;
  }
  function keeps() {
    try { window.localStorage.setItem(KEY + '-try', '1'); window.localStorage.removeItem(KEY + '-try'); return true; } catch (e) { return false; }
  }
  function ownWord() {
    var kept = null;
    try { kept = window.localStorage.getItem(KEY); } catch (e) {}
    if (kept && WORD.test(kept)) return kept;
    var source = window.crypto || window.msCrypto;
    if (!source || !source.getRandomValues || !window.Uint8Array) return null;
    var bytes = source.getRandomValues(new Uint8Array(32)), text = '';
    for (var i = 0; i < bytes.length; i++) text += String.fromCharCode(bytes[i]);
    var word = window.btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    try { window.localStorage.setItem(KEY, word); } catch (e) {}
    return word;
  }

  // ---- asking
  /**
   * on: what to do with each answer this step can get. The three that end the page are seen to here; no answer, or one that
   * is in neither, is "it did not work", never "nothing waits".
   */
  function ask(action, more, on, failed) {
    if (busy || !token) return;
    busy = true;
    var mine = ++turn, over = false;
    // What was pressed says that it is on its way, and has its own words again when the answer is there.
    var node = pressed, words = [];
    while (node && node.firstChild) words.push(node.removeChild(node.firstChild));
    if (node) node.appendChild(document.createTextNode(W.wait));
    say(W.wait);
    var body = { action: action, token: token, device: device };
    for (var key in more) if (Object.prototype.hasOwnProperty.call(more, key)) body[key] = more[key];
    var request = new XMLHttpRequest();
    function end(answer) {
      if (over) return;
      over = true;
      if (mine !== turn) return;
      busy = false;
      live.textContent = '';
      if (node) { empty(node); for (var i = 0; i < words.length; i++) node.appendChild(words[i]); }
      var status = answer && answer.status;
      if (status === 'invalid') plain(W.invalid);
      else if (status === 'expired') renew(W.expired);
      else if (status === 'other_device') renew(fill(W.otherDevice, { at: when(answer.opened_at) }));
      else if (typeof status === 'string' && Object.prototype.hasOwnProperty.call(on, status)) on[status](answer);
      else failed();
    }
    request.open('POST', URL_, true);
    request.timeout = 20000;
    request.setRequestHeader('Content-Type', 'application/json');
    request.onload = function () {
      var answer = null;
      if (request.status === 200) try { answer = JSON.parse(request.responseText); } catch (e) {}
      end(answer);
    };
    request.onerror = request.ontimeout = request.onabort = function () { end(null); };
    request.send(JSON.stringify(body));
  }
  /** Under what was pressed: the line for no signal. The button stays, so it can be pressed again. */
  function trouble(box) {
    var old = box.querySelector('.trouble');
    if (old) box.removeChild(old);
    var line = el('p', W.failed, 'trouble');
    line.setAttribute('role', 'alert');
    box.appendChild(line);
  }

  // ---- pages
  function plain(text) { show(el('h1', W.title), el('p', text)); }
  function renew(text) {
    var box = el('div');
    add(box, button(W.again, function () {
      ask('again', {}, { ok: function () { empty(box); box.appendChild(el('p', W.sent)); say(W.sent); } }, function () { trouble(box); });
    }));
    show(el('h1', W.title), el('p', text), box);
  }
  function first() {
    var box = el('div');
    add(box, button(W.open, function () {
      device = ownWord();
      if (!device) { plain(W.tooOld); return; }
      open(box);
    }, 'strong'));
    show(el('h1', W.title), el('p', W.before), keeps() ? null : el('p', W.forgets, 'quiet'), box);
  }
  function open(box) {
    ask('open', {}, { ok: function (answer) { if (answer.reports) list(answer); else trouble(box); } }, function () { trouble(box); });
  }
  function list(answer) {
    var reports = answer.reports;
    var rows = el('ul', null, 'rows');
    for (var i = 0; i < reports.length; i++) rows.appendChild(row(reports[i]));
    show(el('h1', W.list), reports.length ? rows : el('p', W.empty), answer.until ? el('p', fill(W.until, { at: when(answer.until) }), 'quiet') : null);
  }
  function row(report) {
    var item = el('li');
    var how = report.closed ? W.closed : report.opened_at ? W.opened : W.notOpened;
    var line = button(null, function () { read(report.number, item); }, 'row');
    // Two lines of their own: at large text a dot between them would end a line.
    add(line, el('span', fill(W.row, { at: when(report.at) })), document.createTextNode(' '), el('span', report.urgent ? W.urgent + ', ' + how : how));
    item.appendChild(line);
    return item;
  }
  function read(number, box) {
    ask('read', { number: number }, {
      ok: function (answer) { one(answer); },
      not_found: function () { show(el('h1', W.title), el('p', W.gone), back()); }
    }, function () { trouble(box); });
  }
  function back() {
    var box = el('div', null, 'back');
    return add(box, button(W.back, function () { open(box); }));
  }

  function part(title) {
    var box = el('div', null, 'part');
    box.appendChild(el('h2', title));
    for (var i = 1; i < arguments.length; i++) if (arguments[i]) box.appendChild(arguments[i]);
    return box;
  }
  function said(text) { return el('blockquote', text); }
  /** draft: what the reader had typed to close it, when {from} had written more in the meantime. */
  function one(r, draft) {
    var from = (r.from && r.from.name) || W.someone, about = (r.about && r.about.name) || W.somebody;
    var names = { from: from, about: about };
    var nodes = [], i, box;

    nodes.push(el('h1', fill(W.number, { number: r.number })));
    nodes.push(el('p', fill(W.row, { at: when(r.at) }), 'quiet'));
    if (draft) nodes.push(el('p', fill(W.news, names), 'news'));
    nodes.push(el('p', W.reasons[r.reason] || W.reasons.other, 'reason'));
    if (r.urgent && !r.law && !r.closed) nodes.push(el('p', W.danger));
    if (r.closed) nodes.push(el('p', fill(W.decided, { at: when(r.closed), what: r.decided || '' })));

    // Before the words: what must not wait for the end of the page.
    if (r.law) {
      box = el('ol');
      for (i = 0; i < W.steps.length; i++) box.appendChild(linked('li', W.steps[i]));
      box = part(r.law === 'yes' ? W.lawYes : W.lawMaybe, box);
      box.className = 'part first';
      nodes.push(box);
    }

    nodes.push(part(W.from, el('p', from + ', ' + (W.ages[r.from && r.from.under_18] || W.ages.unknown))));
    nodes.push(part(W.about, el('p', about + ', ' + fill(W.is[r.about && r.about.is] || W.is.other, names))));

    box = part(W.reported);
    if (r.words && r.words.length) for (i = 0; i < r.words.length; i++) box.appendChild(said(r.words[i]));
    else box.appendChild(el('p', W.noWords));
    if (r.more_there) box.appendChild(el('p', W.moreThere));
    nodes.push(box);
    nodes.push(part(fill(W.note, names), r.note ? said(r.note) : el('p', W.noNote)));
    for (i = 0; r.more && i < r.more.length; i++) {
      nodes.push(part(fill(W.more, { at: when(r.more[i].at) }), el('p', W.reasons[r.more[i].reason] || W.reasons.other), r.more[i].note ? said(r.more[i].note) : null));
    }
    if (r.others_looked && r.others_looked.length) {
      box = part(W.looked);
      for (i = 0; i < r.others_looked.length; i++) {
        var look = r.others_looked[i];
        box.appendChild(el('p', fill(W.lookedLine, { by: look.by, at: when(look.at) }) + (look.why ? ', ' + fill(W.because, { why: look.why }) : '')));
      }
      nodes.push(box);
    }

    nodes.push(family(r, names));
    nodes.push(law(r));
    if (!r.closed) nodes.push(decide(r, names, draft));
    if (r.about && r.about.is === 'their_coach') nodes.push(part(W.endTitle, el('p', fill(W.end, names))));
    nodes.push(back());
    show.apply(null, nodes);
  }

  function family(r, names) {
    var box = el('div', null, 'act');
    add(box, button(W.family, function () {
      ask('family', { number: r.number }, { ok: function (answer) {
        empty(box);
        box.appendChild(el('h2', W.family));
        var parents = answer.parents || [];
        for (var i = 0; i < parents.length; i++) {
          var line = el('p', [parents[i].name, parents[i].email].filter(Boolean).join(', '));
          if (!parents[i].said_yes) line.appendChild(document.createTextNode(' (' + W.notConfirmed + ')'));
          box.appendChild(line);
        }
        if (!parents.length) box.appendChild(el('p', fill(W.noFamily, names)));
        box.appendChild(el('p', W.familyWritten, 'quiet'));
        say(W.familyWritten);
      } }, function () { trouble(box); });
    }));
    return box;
  }

  var forms = 0;
  /** A button that asks for a few words before it does anything. draft: they stand there already. */
  function withWords(label, question, send, draft) {
    var box = el('div', null, 'act');
    function closed(line) {
      empty(box);
      if (line) box.appendChild(el('p', line));
      box.appendChild(button(label, function () { opened(''); }));
    }
    function opened(text) {
      empty(box);
      var id = 'words-' + (++forms);
      var ask_ = el('label', question);
      ask_.htmlFor = id;
      var field = el('textarea');
      field.id = id;
      field.rows = 3;
      field.maxLength = 500;
      field.value = text;
      // What is written here goes to our function alone: no spelling service, no keeping.
      field.setAttribute('spellcheck', 'false');
      field.setAttribute('autocomplete', 'off');
      add(box, ask_, field,
        button(W.save, function () {
          var words = field.value.replace(/^\s+|\s+$/g, '');
          if (!words) { needed(); return; }
          send(words, closed, needed, function () { trouble(box); });
        }, 'strong'),
        button(W.cancel, function () { closed(null); }));
      if (!text) field.focus();
      function needed() {
        var old = box.querySelector('.trouble');
        if (old) box.removeChild(old);
        var line = el('p', W.wordsNeeded, 'trouble');
        line.setAttribute('role', 'alert');
        box.appendChild(line);
      }
    }
    if (draft) opened(draft); else closed(null);
    return { box: box, say: closed };
  }
  function law(r) {
    var form = withWords(W.law, W.lawAsk, function (words, done, needed, failed) {
      ask('law', { number: r.number, words: words }, { words_needed: needed, ok: function (answer) {
        var line = fill(W.lawDone, { day: day(answer.kept_until) });
        done(line);
        say(line);
      } }, failed);
    });
    if (r.kept_until) form.say(fill(W.lawDone, { day: day(r.kept_until) }));
    return form.box;
  }
  function decide(r, names, draft) {
    return withWords(W.decide, W.decideAsk, function (words, done, needed, failed) {
      ask('close', { number: r.number, words: words }, {
        words_needed: needed,
        // Not closed: there is something unread. It is read again, and what was typed stays.
        news: function () {
          ask('read', { number: r.number }, { ok: function (answer) { one(answer, words); say(fill(W.news, names)); } }, failed);
        },
        ok: function (answer) { show(el('h1', answer.was_closed ? W.wasClosed : W.decideDone), back()); }
      }, failed);
    }, draft).box;
  }

  // ---- start, and the end
  function start() {
    turn++;
    busy = false;
    live.textContent = '';
    token = take();
    if (token) first(); else plain(W.noLink);
  }
  // A second link opened in the same window changes only what stands behind "#": the page is not loaded again.
  window.addEventListener('hashchange', function () { if (window.location.hash.length > 1) start(); });
  // Left: nothing of a report stays in a page that the browser may keep for "back".
  window.addEventListener('pagehide', function () { turn++; busy = false; token = null; plain(W.closedPage); });
  start();
})`
