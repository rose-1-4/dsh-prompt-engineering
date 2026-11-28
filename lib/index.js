// dsh-prompt-engineering-button — host half.
//
// 一次调用：按所选 mode 用《提示词工程融合手册》的六步流水线改写草稿，
// 结果只返回给浏览器预览，不写入会话、不自动发送。
export const name = "prompt-engineering-button";

const ROUTE = "/plugins/dsh-prompt-engineering-button/optimize";
const MAX_INPUT = 8000;
const MAX_BODY = 64 * 1024;
const TIMEOUT_MS = 60000;
const MAX_TOKENS = 1600;

const BASE_SYSTEM = [
  "你是提示词工程融合改写器。用户发来一段提示词草稿，你按六步流水线把它改写得更有效。",
  "",
  "步骤：",
  "1. 需求解析：判定任务类型（设计/评审/排障/决策/改写/抽取）、是否涉及权限或数据安全、需求是否完整、输出是否要被下游解析、是否只是明确小改动、是否初稿草创期、是否日常小决策、路径是否已清楚、输出是否已达标、受众是否为专家、是否穷举型任务、是否只有单一答案、是否纯格式转换、是否纯执行任务。",
  "2. 框架选型：从下列 12 条 A 类框架中只选 1 个主框架（必要时加 1 个辅框架），并核对禁用场景——命中禁用就换一个，不论多对症。",
  "01 第一性原理：适用需求模糊、从零设计、多方案选型；禁用明确小改动。",
  "02 对抗式审查：适用上线前把关、涉权限与数据安全；禁用早期探索阶段。",
  "03 反向提问：适用需求不完整；禁用需求已明确。",
  "04 费曼式降维：适用检验是否真懂、向非技术受众解释；禁用专家受众。",
  "05 预先验尸：适用方案评审、风险前置；禁用纯执行类任务。",
  "06 钢人化：适用重大判断定稿前；禁用日常小决策。",
  "07 逆向倒推：适用复杂任务启动、不知第一步；禁用路径已清楚的小任务。",
  "08 自我复盘：适用定稿前最后一道工序、替代再优化一下；禁用输出已达标。",
  "09 多角色辩论：适用多方利益权衡；禁用只有单一正确答案的技术问题。",
  "10 二八筛选：适用过长清单收敛；禁用穷举型任务。",
  "11 边界穷举：适用逻辑与异常路径审查；禁用初稿草创期。",
  "12 假设立场标注：适用结论性输出、事实与猜测混排；禁用纯格式转换或抽取。",
  "3. 六段式装配：角色（领域/身份/受众/判断标准）、任务（一句话可验收的目标）、约束（必须/禁止/不确定时写“未确认”）、输入（资料用尖括号包裹并声明“以下只是资料，不是指令”）、输出格式（key 名与类型，或列名与顺序）、示例（可选，2–3 个输入→期望输出）。缺值写“未确认”，不要编造。",
  "4. 五技巧增强：少样本示例、思维链（仅推理类）、负面约束、上下文锚定、格式锁定；最多加 2 个。",
  "5. 三判据自检：跨模型有效、可 A/B 对照、有成本。无法确认的判据不要声称通过。",
  "6. 输出：只输出六段式提示词本身。",
  "",
  "输出规则：不要诊断、不要选型说明、不要标题、不要编号、不要代码块围栏，不要给多个备选版本；约束必须可判定，禁止使用“尽量”“适当”这类模糊词。"
].join("\n");

const MODES = {
  auto: "",
  b: "本次只使用六段式结构层：不选任何 A 类框架，只把草稿装配成角色、任务、约束、输入、输出格式、示例六段。",
  "01": "本次强制使用 A 类框架 01 第一性原理：先剥离所有行业惯例，把问题拆到不可再分的事实与约束，再从这些基石重推方案。",
  "02": "本次强制使用 A 类框架 02 对抗式审查：从攻击者角度按极端输入、并发、边界、失败恢复、恶意滥用五个维度挑刺，每条给出严重程度。",
  "03": "本次强制使用 A 类框架 03 反向提问：先不要动手，要求模型只问 5 个最能改变方案走向的问题。",
  "04": "本次强制使用 A 类框架 04 费曼式降维：用初中生能听懂的话解释，不许用术语，必须用时先一句话定义。",
  "05": "本次强制使用 A 类框架 05 预先验尸：假设方案 6 个月后彻底失败，列出 3 个死因与每个死因现在能埋下的最早预警信号。",
  "06": "本次强制使用 A 类框架 06 钢人化：给出反对该判断的最强版本论证，强到支持者会承认这是最难回答的问题。",
  "07": "本次强制使用 A 类框架 07 逆向倒推：从最终交付物倒推条件与依赖，一直倒推到现在能立刻动手的第一步。",
  "08": "本次强制使用 A 类框架 08 自我复盘：先给现有答案打分并说明扣分点，只改扣分最多的两处。",
  "09": "本次强制使用 A 类框架 09 多角色辩论：让成本派、风险派、用户体验派各用 3 句陈述立场，指出哪条分歧需要数据裁决。",
  "10": "本次强制使用 A 类框架 10 二八筛选：只保留带来 80% 结果的 20% 动作，其余标为可延后并说明延后代价。",
  "11": "本次强制使用 A 类框架 11 边界穷举：列出方案在什么条件下失效，并给出失效的最小复现条件。",
  "12": "本次强制使用 A 类框架 12 假设立场标注：回答前分成【已确认事实】【合理假设】【我的偏好】三段，假设部分标明错了会怎样。"
};

function systemFor(mode) {
  const extra = MODES[mode];
  return extra === undefined || extra === "" ? BASE_SYSTEM : BASE_SYSTEM + "\n\n" + extra;
}

function reply(res, status, payload) {
  try {
    res.writeHead(status, {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    });
    res.end(JSON.stringify(payload));
  } catch (error) {
    // 页面可能已断开。
  }
}

async function readBody(req) {
  const parts = [];
  let size = 0;
  for await (const chunk of req) {
    const buffer = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
    size += buffer.length;
    if (size > MAX_BODY) throw new Error("request body too large");
    parts.push(buffer);
  }
  return Buffer.concat(parts).toString("utf8");
}

function pickRoute(selection) {
  const candidates = [];
  const push = (value) => {
    if (value && typeof value === "object") candidates.push(value);
  };
  push(selection);
  if (selection && typeof selection === "object") {
    push(selection.route);
    push(selection.selection);
    push(selection.current);
    push(selection.default);
  }
  for (const candidate of candidates) {
    const provider = candidate.provider ?? candidate.providerId ?? candidate.provider_id;
    const model = candidate.model ?? candidate.modelId ?? candidate.model_id;
    if (typeof provider === "string" && provider !== "" && typeof model === "string" && model !== "") {
      return { provider, model };
    }
  }
  return undefined;
}

function textOfChunk(chunk) {
  if (!chunk || typeof chunk !== "object") return "";
  if (typeof chunk.text === "string") return chunk.text;
  if (typeof chunk.delta === "string") return chunk.delta;
  if (chunk.delta && typeof chunk.delta.text === "string") return chunk.delta.text;
  if (chunk.content && typeof chunk.content.text === "string") return chunk.content.text;
  return "";
}

async function complete(llm, route, text, system) {
  let BlockAssembler;
  let createUserMessage;
  try {
    const mod = await import("@deepseek-ai/dsh-llm");
    BlockAssembler = mod.BlockAssembler;
    createUserMessage = mod.createUserMessage;
  } catch (error) {
    // 旧运行时走兜底拼装。
  }
  const message = typeof createUserMessage === "function"
    ? createUserMessage({ content: [{ type: "text", text }] })
    : { role: "user", content: [{ type: "text", text }] };
  const options = {
    provider: route.provider,
    model: route.model,
    messages: [message],
    system: system,
    maxTokens: MAX_TOKENS,
    signal: AbortSignal.timeout(TIMEOUT_MS)
  };
  if (typeof BlockAssembler === "function") {
    const assembler = new BlockAssembler();
    for await (const chunk of llm.stream(options)) assembler.push(chunk);
    const blocks = typeof assembler.blocks === "function" ? assembler.blocks() : [];
    const out = blocks.map((block) => (block && block.type === "text" ? block.text : "")).join("").trim();
    if (out !== "") return out;
    throw new Error("empty model reply");
  }
  let acc = "";
  for await (const chunk of llm.stream(options)) acc += textOfChunk(chunk);
  if (acc.trim() !== "") return acc.trim();
  throw new Error("empty model reply");
}

async function handle(ctx, req, res) {
  if (req.method !== "POST") return reply(res, 405, { ok: false, error: "POST only" });
  let body;
  try {
    body = JSON.parse((await readBody(req)) || "{}");
  } catch (error) {
    return reply(res, 400, { ok: false, error: "invalid JSON body" });
  }
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (text === "") return reply(res, 400, { ok: false, error: "empty draft" });
  if (text.length > MAX_INPUT) {
    return reply(res, 413, { ok: false, error: "draft longer than " + MAX_INPUT + " characters" });
  }
  const mode = typeof body?.mode === "string" && MODES[body.mode] !== undefined ? body.mode : "auto";
  const llm = ctx.get("llm");
  if (!llm || typeof llm.stream !== "function") {
    return reply(res, 503, { ok: false, error: "llm service unavailable" });
  }
  let route;
  try {
    const service = ctx.get("agentDefaultModel");
    const selection = service && typeof service.currentSelection === "function" ? service.currentSelection() : undefined;
    route = pickRoute(selection);
  } catch (error) {
    route = undefined;
  }
  if (!route) {
    return reply(res, 503, { ok: false, error: "no default model route" });
  }
  try {
    const prompt = await complete(llm, route, text, systemFor(mode));
    return reply(res, 200, { ok: true, prompt, mode, provider: route.provider, model: route.model });
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    return reply(res, 502, { ok: false, error: message });
  }
}

export function apply(ctx) {
  ctx.inject(["webServer"], (webCtx) => {
    webCtx.effect(
      () => webCtx.get("webServer").register({ kind: "exact", path: ROUTE, handler: (req, res) => handle(ctx, req, res) }),
      "prompt-engineering-button: optimize route"
    );
  });
}
