(function (global) {
  "use strict";

  var STORAGE_KEY = "kabug_lang";

  var DICT = {
    en: {
      "ui.lang": "Language",
      "tab.games": "Games",
      "tab.tools": "Tools",
      "footer.built": "Built with Flask",
      "index.game.name": "Number Guess",
      "index.game.desc": "Crack a 4-digit code with unique digits in 8 tries, using A/B clues.",
      "index.tool.name": "IP Viewer",
      "index.tool.desc": "See your IP as overseas and Chinese sites see it, plus response latency.",
      "game.title": "Number Guess",
      "game.tries_left": "Tries left:",
      "game.round": "Round {n}",
      "game.over": "Game Over",
      "game.submit": "Submit",
      "game.new_game": "New Game",
      "game.guess_aria": "Enter a 4-digit guess",
      "game.your_name": "Your name",
      "game.your_name_aria": "Your name for the leaderboard",
      "game.save_score": "Save score",
      "game.history": "Guess History",
      "game.no_guesses": "No guesses yet.",
      "game.leaderboard": "Leaderboard",
      "game.no_scores": "No scores yet.",
      "game.how_to_play": "How to Play",
      "game.rules_1": "Guess the secret <strong>4-digit code</strong> made of <strong>unique digits from 0 to 9</strong> (leading zero is allowed). You have <strong>8 tries</strong>.",
      "game.rules_2": "After each guess, you get an <code>xAyB</code> clue: <strong>A</strong> = right digit in the right place, <strong>B</strong> = right digit in the wrong place. For example, <code>1A2B</code> means 1 exact match and 2 misplaced digits.",
      "game.rules_3": "Your guess is submitted automatically as soon as you type 4 digits.",
      "game.err_digits": "Enter exactly 4 digits (0-9).",
      "game.err_repeat": "Digits must not repeat.",
      "game.win": "You cracked the code in {n} of {max} tries!",
      "game.lose": "Out of tries. The secret code was {secret}.",
      "game.try_one": "{n} try",
      "game.try_many": "{n} tries",
      "game.lb_unavailable": "Leaderboard unavailable right now.",
      "game.name_required": "Enter a name to save your score.",
      "game.saving": "Saving...",
      "game.saved": "Score saved!",
      "game.save_failed": "Could not save score. Please try again.",
      "ip.title": "IP Viewer",
      "ip.refresh": "Refresh",
      "ip.sub": "Check your public IP from different network perspectives and measure response latency.",
      "ip.this_site": "This Site (pb.kabug.fun)",
      "ip.overseas": "Overseas View (Google, YouTube, ...)",
      "ip.china": "China View (Baidu, ...)",
      "ip.browser": "Browser",
      "ip.locale": "Language / Timezone",
      "ip.google": "Google",
      "ip.youtube": "YouTube",
      "ip.baidu": "Baidu",
      "ip.measuring": "Measuring...",
      "ip.unavailable": "Unavailable",
      "ip.unreachable": "Unreachable",
      "ip.unknown": "Unknown",
      "ip.echo_sources": "Echo sources: {list}",
      "ip.echo_source": "Echo source: {name}",
      "ip.note_1": "Google and YouTube do not expose a public IP echo API, so the overseas IP is measured through overseas echo services (Cloudflare / ipwho.is) on the same international route. The China IP is measured through a domestic echo service.",
      "ip.note_2": "Latency is the HTTP round-trip time measured by your browser (browsers cannot send ICMP ping). Different IPs on each side appear only when domestic and overseas traffic take different exits, such as with a proxy or split routing."
    },
    zh: {
      "ui.lang": "语言",
      "tab.games": "游戏",
      "tab.tools": "工具",
      "footer.built": "由 Flask 构建",
      "index.game.name": "猜数字",
      "index.game.desc": "根据 A/B 提示，在 8 次机会内猜出 4 位不重复数字。",
      "index.tool.name": "IP 查看工具",
      "index.tool.desc": "查看海外网站与国内网站视角下的 IP，以及响应延迟。",
      "game.title": "猜数字",
      "game.tries_left": "剩余次数：",
      "game.round": "第 {n} 轮",
      "game.over": "游戏结束",
      "game.submit": "提交",
      "game.new_game": "新游戏",
      "game.guess_aria": "输入 4 位数字进行猜测",
      "game.your_name": "你的昵称",
      "game.your_name_aria": "排行榜显示的昵称",
      "game.save_score": "保存成绩",
      "game.history": "猜测记录",
      "game.no_guesses": "还没有猜测记录。",
      "game.leaderboard": "排行榜",
      "game.no_scores": "还没有成绩。",
      "game.how_to_play": "玩法说明",
      "game.rules_1": "猜出由 <strong>0-9 中互不重复的数字</strong>组成的 <strong>4 位密码</strong>（首位可以是 0）。你有 <strong>8 次机会</strong>。",
      "game.rules_2": "每次猜测后会得到 <code>xAyB</code> 提示：<strong>A</strong> 表示数字和位置都对，<strong>B</strong> 表示数字对但位置不对。例如 <code>1A2B</code> 表示 1 个数字完全正确、2 个数字位置不对。",
      "game.rules_3": "输入满 4 位数字后会自动提交。",
      "game.err_digits": "请输入恰好 4 位数字（0-9）。",
      "game.err_repeat": "数字不能重复。",
      "game.win": "你在 {n} / {max} 次内猜中了密码！",
      "game.lose": "机会用完了，正确密码是 {secret}。",
      "game.try_one": "{n} 次",
      "game.try_many": "{n} 次",
      "game.lb_unavailable": "排行榜暂时不可用。",
      "game.name_required": "请输入昵称以保存成绩。",
      "game.saving": "保存中...",
      "game.saved": "成绩已保存！",
      "game.save_failed": "保存失败，请重试。",
      "ip.title": "IP 查看工具",
      "ip.refresh": "刷新",
      "ip.sub": "从不同网络视角查看你的公网 IP，并测量响应延迟。",
      "ip.this_site": "本站视角 (pb.kabug.fun)",
      "ip.overseas": "海外视角 (Google、YouTube 等)",
      "ip.china": "国内视角 (百度等)",
      "ip.browser": "浏览器",
      "ip.locale": "语言 / 时区",
      "ip.google": "Google",
      "ip.youtube": "YouTube",
      "ip.baidu": "百度",
      "ip.measuring": "测量中...",
      "ip.unavailable": "不可用",
      "ip.unreachable": "不可达",
      "ip.unknown": "未知",
      "ip.echo_sources": "探测来源：{list}",
      "ip.echo_source": "探测来源：{name}",
      "ip.note_1": "Google 和 YouTube 没有公开的 IP 回显接口，因此海外视角的 IP 通过同一国际线路上的海外回显服务（Cloudflare / ipwho.is）测得；国内视角的 IP 通过国内回显服务测得。",
      "ip.note_2": "延迟为浏览器测得的 HTTP 往返时间（浏览器无法发送 ICMP ping）。只有当你国内与海外流量走不同出口（例如代理或分流规则）时，两侧才会显示不同的 IP。"
    }
  };

  function detect() {
    var qs = new URLSearchParams(location.search);
    var forced = (qs.get("lang") || "").toLowerCase();
    if (forced === "zh" || forced === "zh-cn" || forced === "cn") return "zh";
    if (forced === "en" || forced === "en-us") return "en";
    try {
      var saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (saved === "zh" || saved === "en") return saved;
    } catch (e) {}
    var nav = (navigator.language || navigator.userLanguage || "").toLowerCase();
    return nav.indexOf("zh") === 0 ? "zh" : "en";
  }

  var lang = detect();

  function t(key, vars) {
    var table = DICT[lang] || DICT.en;
    var text = table[key] !== undefined ? table[key] : (DICT.en[key] !== undefined ? DICT.en[key] : key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        text = text.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return text;
  }

  function apply() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = t(key);
      } else {
        el.textContent = t(key);
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setLang(next) {
    if (next !== "zh" && next !== "en") return;
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent("kabug:langchange", { detail: { lang: lang } }));
  }

  function bindSwitch() {
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang"));
      });
    });
  }

  global.KabugI18n = {
    t: t,
    apply: apply,
    bindSwitch: bindSwitch,
    setLang: setLang,
    getLang: function () { return lang; }
  };
})(window);
