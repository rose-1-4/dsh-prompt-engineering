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
    var ICON_URI = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAa80lEQVR42uWceZSdd3nfP8/v995t7p2ZOyONRpK1WpIlS7LxbrMZmcWUxDi0ZiaBEFogp4Q0KaEphzQnyUiBUwq0pCeEhEApTTi4MBMHSFmMHdB4xZYXFluWLVuyds2+3PXdfr+nf7xXWPRQUsuS3Dj3nHfee86cmfm93/us3+/zDLzIL1WV3btHgv/r90cwo6Oj9sU6X/BigjM6OmpFxAGpqhbmDz5y0dz04QGICErLFtZe+rqjIjINw4yODtnh4TF3vs8oL57ljFqRYaeqyw8/+KX31xeO/nIQ2PWlYgljlCj2xGG4IKX+u5esesUnBjdsv3dkBLNzp6qI6EvagjLLGXYnnrrnX+y74z9/qq+aruzdvIWuvosJ8mWPsWgcSdI4Vq1PPnLz5P7bbn5qz9c+tuW6t/4e7DSqyvkE6byDA3Ds8e/evO+OP9aJH3xMXfhQolp3XtuqrqXqW6o+VNXIa3wwrR386/TIfR/XH9/15c+KsbyYMekcu9WIAUS1uerH3/7o4ok9H/bqHkm9n1Wfhupdot4n2d2l6tJYXdJQ1ZM+PPk30ZH7Pq7799z+LgA9TyCdVxcbG3tCEOOf+N4X/1NfpdkzsOUVqZqVgbgKiAVREMkuJAuQPod3vVJYflXQV5vyTz3z2EdV9W9EpKGqcq5dzZzPdD48POZaszNrwtqx4WJfvwbd6y3agxoLxmYgYTqXZHdjEWPx2mO6Bjfq8qof3Hv/N98G6Pj4+Dm3ovMGEJ2HmTx0/019ZclVlq7yaI9AgIgA+jMSq3YsySLkMZUl2t0baNyceDPA9PSf60vGxcYZB2BxfmJTfwGCrrJCDsF2QDkFTNoBJtf5/BREUS+ILZigVBJDe72qGhHxWUJDXzJpPmolifZaAltAMYh4wODnd+PtFLbnctB+VPdBfQ7Kb0CCEtIBTUyAxXd1EPXnupYz5xugUrlHjIJPQ8Chnc/ehSdw7ScRFkBqiB4gqT+F+rDzkx5og4vxmMVT4JxL6zmvAO3YsVMBepatfDCMIQobgkSAoijBwJsICq/Hhz3gi/j2JoL+X8Hm+0AdKin40IsTNYXex0VEd4+MvISCdPaJs3bbjvFaWGhGC5Mivqb4GNEUtRXElaHtkTBF2wGS68likHcYGlA/KYuLiRR6V34FYMfObfqSAUhEtNOcznRV1/9ltNgwNE+kaIj6BFGP5MtoeIBk5kEwQXb5GHwb0lkXL07byXrpiU0v23G7qgoM+XN9bnue2wwA89Z3/taDz+57/Jacmxzo6l3m1ZcF4xCf4MJpnFdMcRCTq4BPEOrqFh7To4fqkqte8/Yly1ce2LZtm92+fbt/SVXSIqKd6nfh8NMn//nEkS/fX+j5YaU82KMuLYp4jy2uwlrBewMuQYmR5Gm3OD0bNFnzR5e+7Mrv6uioleHh80J9nPcsJiJed+8O1m5asTfXf9nv1KZrJm3s90ZS1Dvi+lGas0+gSdg54LwLZw4Fk7Xehy55xU0f0dFRy9C5d60XDSAAueGGVEdH7ZYr3/CFmXruwebU01YkdN4rPk4gsSgBIl7jhQNybCJOq4Ov/Den+q7zSXW8KAABjA8MiPcpxd51f7owWyeuTyOBQFAmdjnUADb1UW3GLLaK963csOahkZERc75c60UHaMeOcQ+wZsOrH5pvGJcmWBvktB17nAOTK0FgtN1WgvySH6oiO3bsMP+kOGmAQk8hPnQ88oen7rb9S5fRWpzBhW3yBxcREVoTh1l60Wongu7ezT8l0n4nqtss0MgtubDW11NekiuWqcUFupeWGVyxkjhJ5YgvUu7t26e7R4K909Pn3YLMi0HWqw5ZEfEiw87kumafPjof1lyFUHrZ9+w0k3VlyarN9K24SJ86OsdM3N2UG3al24eHYwXR3SNBVii+hF... (line truncated to 2000 chars)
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
