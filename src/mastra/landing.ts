export const landingHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Mastra Agent — Tools, Memory &amp; Workflows</title>
<meta name="description" content="A Mastra AI agent reference implementation with tools, memory and workflows, built by Unoamaka Charles." />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='black'/%3E%3Ctext x='50' y='68' font-size='56' text-anchor='middle' fill='white' font-family='sans-serif' font-weight='bold'%3EM%3C/text%3E%3C/svg%3E" />
<style>
  * { box-sizing: border-box; margin: 0; }
  body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; background: #fff; color: #000; line-height: 1.55; }
  .wrap { max-width: 880px; margin: 0 auto; padding: 28px 20px 56px; }
  header { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
  .brand { font-weight: 800; font-size: 20px; letter-spacing: -0.02em; }
  .badge { background: #000; color: #fff; font-size: 12px; font-weight: 600; padding: 5px 12px; border-radius: 999px; }
  h1 { font-size: clamp(32px, 6vw, 52px); line-height: 1.08; letter-spacing: -0.03em; margin: 44px 0 14px; }
  .sub { color: #444; font-size: 18px; max-width: 640px; margin-bottom: 28px; }
  .chat { border: 1.5px solid #000; border-radius: 16px; padding: 18px; background: #fff; }
  .chat-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; font-weight: 700; }
  .chat-head span { font-size: 12px; font-weight: 600; color: #555; }
  #log { display: flex; flex-direction: column; gap: 10px; min-height: 150px; }
  .msg { max-width: 85%; padding: 11px 14px; border-radius: 12px; font-size: 15px; white-space: pre-wrap; }
  .agent { background: #f4f4f4; align-self: flex-start; }
  .user { background: #000; color: #fff; align-self: flex-end; }
  .trace { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px; color: #555; align-self: flex-start; }
  form { display: flex; gap: 8px; margin-top: 16px; }
  input { flex: 1; min-width: 0; border: 1.5px solid #000; border-radius: 10px; padding: 12px 14px; font-size: 15px; color: #000; background: #fff; }
  input:focus { outline: 2px solid #000; outline-offset: 2px; }
  button { background: #000; color: #fff; border: 0; border-radius: 10px; padding: 12px 22px; font-size: 15px; font-weight: 700; cursor: pointer; }
  button:hover { background: #222; }
  .chips { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
  .chip { background: #fff; color: #000; border: 1.5px solid #000; border-radius: 999px; padding: 7px 14px; font-size: 13px; font-weight: 600; }
  .chip:hover { background: #f4f4f4; }
  .note { font-size: 13px; color: #555; margin-top: 12px; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 28px; }
  @media (max-width: 640px) { .cards { grid-template-columns: 1fr; } }
  .card { border: 1.5px solid #000; border-radius: 14px; padding: 18px; }
  .card h2 { font-size: 17px; margin-bottom: 6px; }
  .card p { color: #444; font-size: 14.5px; }
  footer { margin-top: 36px; padding-top: 20px; border-top: 1px solid #ddd; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-size: 14px; color: #444; }
  a { color: #000; font-weight: 700; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="brand">&#9670; Mastra Agent</div>
    <div class="badge">&#9679; Demo mode</div>
  </header>

  <h1>AI agents that use tools, memory &amp; workflows.</h1>
  <p class="sub">A reference implementation built with the Mastra framework and TypeScript — a weather agent, a GitHub-analysis agent, and a multi-step workflow, wired together the way production agent systems are.</p>

  <section class="chat" aria-label="Agent demo chat">
    <div class="chat-head">Try the demo agent <span>canned responses &middot; no live model</span></div>
    <div id="log">
      <div class="msg agent">Hi, I&rsquo;m the demo agent. Ask me about the weather, a GitHub repo, or planning something — I&rsquo;ll show you the tool trace behind the answer.</div>
    </div>
    <form id="form">
      <input id="input" type="text" placeholder="Ask the agent..." autocomplete="off" aria-label="Ask the agent" />
      <button type="submit">Send</button>
    </form>
    <div class="chips">
      <button class="chip" type="button" data-q="What is the weather in Abuja?">Weather in Abuja</button>
      <button class="chip" type="button" data-q="Analyse the UnoAlphaa/mastra-app GitHub repo">Analyse a GitHub repo</button>
      <button class="chip" type="button" data-q="Plan a 3-day Abuja trip">Plan a 3-day Abuja trip</button>
    </div>
    <p class="note">Demo mode: replies below are canned examples showing how the agent routes to tools and memory. The real agents run server-side from this codebase — see GitHub.</p>
  </section>

  <section class="cards">
    <div class="card"><h2>Memory</h2><p>Conversation state persists across turns, so the agent remembers context instead of starting cold every message.</p></div>
    <div class="card"><h2>Tools</h2><p>Typed tools for live weather data and GitHub repository analysis — the agent decides when to call them.</p></div>
    <div class="card"><h2>Workflows</h2><p>Multi-step weather workflow with scorers checking tool use, completeness, and translation quality.</p></div>
  </section>

  <footer>
    <span>Built by Unoamaka Charles</span>
    <a href="https://github.com/UnoAlphaa/mastra-app">View the code on GitHub &rarr;</a>
  </footer>
</div>
<script>
  var log = document.getElementById('log');
  var form = document.getElementById('form');
  var input = document.getElementById('input');

  function add(cls, text) {
    var el = document.createElement('div');
    el.className = cls;
    el.textContent = text;
    log.appendChild(el);
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return el;
  }

  function reply(q) {
    var s = q.toLowerCase();
    if (s.indexOf('weather') !== -1 || s.indexOf('rain') !== -1 || s.indexOf('temperature') !== -1) {
      return {
        trace: 'tool: weatherTool \\u2192 location resolved \\u2192 forecast fetched \\u2192 scorer: completeness \\u2713',
        text: 'Demo reply: the weather agent would call its weather tool for that location, then summarise conditions, humidity, wind, and precipitation — and suggest activities that fit the forecast.'
      };
    }
    if (s.indexOf('github') !== -1 || s.indexOf('repo') !== -1) {
      return {
        trace: 'tool: githubTool \\u2192 repo metadata fetched \\u2192 popularity / activity / quality analysis',
        text: 'Demo reply: the GitHub agent would fetch stars, open issues, language, and description for that repository, then report on its popularity, activity, and overall quality.'
      };
    }
    if (s.indexOf('plan') !== -1 || s.indexOf('trip') !== -1 || s.indexOf('abuja') !== -1) {
      return {
        trace: 'workflow: weatherWorkflow \\u2192 forecast step \\u2192 activity step \\u2192 memory saved \\u2713',
        text: 'Demo reply: the workflow would check the forecast first, plan activities around it day by day, and save your preferences to memory for next time.'
      };
    }
    return {
      trace: 'router: no tool matched \\u2192 answered from instructions + memory',
      text: 'Demo reply: try asking about the weather, a GitHub repo, or planning a trip — those route to the tools and workflow in this codebase.'
    };
  }

  function ask(q) {
    if (!q.trim()) return;
    add('msg user', q);
    var thinking = add('trace', 'agent thinking\\u2026');
    setTimeout(function () {
      var r = reply(q);
      thinking.textContent = r.trace;
      add('msg agent', r.text);
    }, 450);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = '';
  });

  var chips = document.querySelectorAll('.chip');
  for (var i = 0; i < chips.length; i++) {
    chips[i].addEventListener('click', function () { ask(this.getAttribute('data-q')); });
  }
</script>
</body>
</html>`;
