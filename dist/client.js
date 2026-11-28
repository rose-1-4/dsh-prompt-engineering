// dsh-prompt-engineering-button — client bundle.
//
// ✨ 触发优化；结果只出现在输入框上方的预览卡，用户确认后才写回草稿。
window.__ModuleLoader__.load({
  id: "dsh-prompt-engineering-button",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    var inject = ["slots"];

    var ROUTE = "/plugins/dsh-prompt-engineering-button/optimize";
    var ICON_URI = "data:image/png;base64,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";
    var React = require("react");
    var h = React.createElement;

    var MODE_OPTIONS = [
      ["auto", "自动选型（推荐）"],
      ["b", "仅六段式模板"],
      ["01", "01 第一性原理"],
      ["02", "02 对抗式审查"],
      ["03", "03 反向提问"],
      ["04", "04 费曼式降维"],
      ["05", "05 预先验尸"],
      ["06", "06 钢人化"],
      ["07", "07 逆向倒推"],
      ["08", "08 自我复盘"],
      ["09", "09 多角色辩论"],
      ["10", "10 二八筛选"],
      ["11", "11 边界穷举"],
      ["12", "12 假设立场标注"]
    ];

    // 主题色从实际 DOM 计算：别名变量缺失时不会拿到透明色。
    function solid(el, prop, fallback) {
      try {
        var value = window.getComputedStyle(el)[prop];
        if (value && value !== "transparent" && value !== "rgba(0, 0, 0, 0)") return value;
      } catch (error) {}
      return fallback;
    }

    function isDark() {
      try {
        var root = document.documentElement;
        var mode = (root.getAttribute("data-theme") || root.getAttribute("data-color-scheme") || root.className || "").toLowerCase();
        if (mode.indexOf("dark") >= 0) return true;
        if (mode.indexOf("light") >= 0) return false;
        return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      } catch (error) {
        return false;
      }
    }

    function theme() {
      var dark = isDark();
      var root = document.documentElement;
      var body = document.body || root;
      var surface = solid(body, "backgroundColor", dark ? "#1f1f22" : "#ffffff");
      if (surface === "rgba(0, 0, 0, 0)") surface = solid(root, "backgroundColor", dark ? "#1f1f22" : "#ffffff");
      var ink = solid(body, "color", dark ? "#e8e8ea" : "#1a1a1a");
      return {
        surface: surface,
        ink: ink,
        border: dark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.14)",
        muted: dark ? "rgba(232,232,234,0.62)" : "rgba(26,26,26,0.55)",
        raised: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.03)",
        primary: "#4d6bfe"
      };
    }

    function createStore() {
      var state = { status: "idle", prompt: "", error: "", mode: "auto", source: "", provider: "", model: "" };
      var listeners = [];
      return {
        get: function () { return state; },
        set: function (patch) {
          for (var key in patch) {
            if (Object.prototype.hasOwnProperty.call(patch, key)) state[key] = patch[key];
          }
          for (var i = 0; i < listeners.length; i += 1) listeners[i]();
        },
        subscribe: function (fn) {
          listeners.push(fn);
          return function () {
            var at = listeners.indexOf(fn);
            if (at >= 0) listeners.splice(at, 1);
          };
        }
      };
    }

    var store = createStore();

    function selectDraft(state) {
      return state && typeof state.draft === "string" ? state.draft : "";
    }

    function useStore() {
      var pair = React.useState(0);
      var setTick = pair[1];
      React.useEffect(function () {
        return store.subscribe(function () {
          setTick(function (value) { return value + 1; });
        });
      }, []);
      return store.get();
    }

    function runOptimize(draft, mode) {
      store.set({ status: "loading", prompt: "", error: "", source: draft, mode: mode });
      fetch(ROUTE, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: draft, mode: mode })
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { status: response.status, data: data };
          });
        })
        .then(function (result) {
          var data = result && result.data;
          if (!data || data.ok !== true) throw new Error((data && data.error) || ("HTTP " + result.status));
          store.set({ status: "done", prompt: data.prompt || "", provider: data.provider || "", model: data.model || "" });
        })
        .catch(function (error) {
          store.set({ status: "error", error: error && error.message ? error.message : String(error) });
        });
    }

    function makeButton() {
      return function OptimizeButton(props) {
        var live = useStore();
        var noticePair = React.useState("");
        var notice = noticePair[0];
        var setNotice = noticePair[1];
        var useInput = props && props.useInput;
        var draft = typeof useInput === "function" ? useInput(selectDraft) : "";
        var busy = live.status === "loading";
        var t = theme();

        function onClick(event) {
          if (event && typeof event.preventDefault === "function") event.preventDefault();
          if (busy) return;
          if (!draft || draft.trim() === "") {
            setNotice("输入框是空的");
            setTimeout(function () { setNotice(""); }, 1600);
            return;
          }
          runOptimize(draft, live.mode || "auto");
        }

        return h("button", {
          type: "button",
          onClick: onClick,
          title: busy ? "提示词玩命优化中......" : notice !== "" ? notice : "一键优化提示词（结果先预览，不直接写入）",
          "aria-label": "一键优化提示词",
          "data-pe-state": busy ? "busy" : "idle",
          style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "28px",
            height: "28px",
            padding: "0",
            border: "none",
            borderRadius: "8px",
            background: "transparent",
            color: t.ink,
            fontSize: "14px",
            lineHeight: "1",
            cursor: busy ? "progress" : "pointer",
            opacity: busy ? "0.6" : "1",
            position: "relative",
            zIndex: "5"
          }
        }, busy ? "…" : h("img", {
          src: ICON_URI,
          alt: "",
          width: 22,
          height: 22,
          draggable: false,
          style: { display: "block", width: "22px", height: "22px", objectFit: "contain", pointerEvents: "none" }
        }));
      };
    }

    function makeCard() {
      return function PreviewCard(props) {
        var live = useStore();
        var actions = props && props.inputActions;
        if (live.status === "idle") return null;
        var t = theme();
        var busy = live.status === "loading";
        var failed = live.status === "error";

        function replace() {
          if (!actions || typeof actions.setDraft !== "function") return;
          actions.setDraft(live.prompt);
          store.set({ status: "idle" });
        }
        function copy() {
          try { navigator.clipboard.writeText(live.prompt); } catch (error) {}
        }
        function retry() {
          if (live.source && live.source.trim() !== "") runOptimize(live.source, live.mode);
        }
        function close() {
          store.set({ status: "idle" });
        }
        function onMode(event) {
          var mode = event.target.value;
          store.set({ mode: mode });
          if (live.source && live.source.trim() !== "" && !busy) runOptimize(live.source, mode);
        }
        function onEdit(event) {
          store.set({ prompt: event.target.value });
        }

        var baseButton = {
          appearance: "none",
          border: "1px solid " + t.border,
          borderRadius: "6px",
          background: t.raised,
          color: t.ink,
          fontSize: "12px",
          lineHeight: "20px",
          padding: "3px 10px",
          cursor: "pointer"
        };
        var primaryButton = Object.assign({}, baseButton, {
          background: t.primary,
          borderColor: t.primary,
          color: "#ffffff"
        });

        var body;
        if (busy) {
          body = h("div", { style: { fontSize: "12.5px", color: t.muted, padding: "12px 2px" } }, "提示词玩命优化中......");
        } else if (failed) {
          body = h("div", { style: { fontSize: "12.5px", color: "#e5484d", padding: "8px 2px", wordBreak: "break-word" } }, live.error || "改写失败");
        } else {
          body = h("textarea", {
            value: live.prompt,
            onChange: onEdit,
            spellCheck: false,
            style: {
              width: "100%",
              minHeight: "132px",
              maxHeight: "320px",
              resize: "vertical",
              boxSizing: "border-box",
              fontSize: "12.5px",
              lineHeight: "1.6",
              padding: "8px 10px",
              borderRadius: "8px",
              border: "1px solid " + t.border,
              background: t.surface,
              color: t.ink,
              fontFamily: "inherit",
              outline: "none"
            }
          });
        }

        var footer = h("div", { style: { display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" } },
          h("button", { type: "button", style: primaryButton, disabled: busy || failed || live.prompt.trim() === "", onClick: replace }, "替换草稿"),
          h("button", { type: "button", style: baseButton, disabled: busy || failed || live.prompt.trim() === "", onClick: copy }, "复制"),
          h("button", { type: "button", style: baseButton, disabled: busy, onClick: retry }, "重新优化"),
          h("button", { type: "button", style: baseButton, onClick: close }, "放弃"),
          h("span", { style: { marginLeft: "auto", fontSize: "11.5px", color: t.muted } }, live.provider ? live.provider + " / " + live.model : "")
        );

        var select = h("select", {
          value: live.mode,
          onChange: onMode,
          disabled: busy,
          title: "选择优化方式",
          style: {
            marginLeft: "auto",
            fontSize: "12px",
            padding: "2px 6px",
            borderRadius: "6px",
            border: "1px solid " + t.border,
            background: t.surface,
            color: t.ink
          }
        }, MODE_OPTIONS.map(function (option) {
          return h("option", { key: option[0], value: option[0] }, option[1]);
        }));

        return h("div", {
          style: {
            width: "100%",
            boxSizing: "border-box",
            margin: "0 0 8px 0",
            padding: "10px 12px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            borderRadius: "10px",
            border: "1px solid " + t.border,
            background: t.surface,
            color: t.ink,
            opacity: "1",
            isolation: "isolate",
            position: "relative",
            zIndex: "30",
            boxShadow: "0 10px 30px rgba(0,0,0,0.28)"
          }
        },
          h("div", { style: { display: "flex", alignItems: "center", gap: "8px", fontSize: "12.5px", fontWeight: "600", color: t.ink } },
            h("span", {}, "优化提示词预览"),
            select
          ),
          body,
          footer
        );
      };
    }

    function mountSlots(ctx, Button, Card) {
      var slots;
      try { slots = ctx.get("slots"); } catch (error) { slots = null; }
      if (!slots || typeof slots.inject !== "function" || typeof slots.register !== "function") return false;
      try {
        slots.inject("conversation.input.right", function () {
          return slots.register({ name: "conversation.input.right", id: "pe-optimize", order: 30 }, Button);
        });
        slots.inject("conversation.input.dock", function () {
          return slots.register({ name: "conversation.input.dock", id: "pe-preview", order: 30 }, Card);
        });
      } catch (error) {
        try { console.warn("[pe-button] 槽位注册失败", error); } catch (ignored) {}
        return false;
      }
      return true;
    }

    function apply(ctx) {
      var Button = makeButton();
      var Card = makeCard();
      var attempts = 0;
      function attempt() {
        if (mountSlots(ctx, Button, Card)) {
          try { window.__PE_BUTTON_DEBUG = "mounted"; } catch (ignored) {}
          return;
        }
        attempts += 1;
        if (attempts < 20) {
          setTimeout(attempt, 500);
          return;
        }
        try { window.__PE_BUTTON_DEBUG = "slots-missing"; } catch (ignored) {}
      }
      attempt();
    }

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  }
});
