import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "外食选择";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "eat_out",
    description: "外食选择：按参数精确计算，返回详细结果。",
    parameters: {"type":{"type":"string","description":"外食类型：中餐/火锅/西餐/快餐/日料，默认中餐"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "中餐";
  const t = { "中餐": "选清蒸/白灼/炖，少油炸红烧，米饭半碗", "火锅": "清汤锅底，多蔬菜瘦肉，少蘸料麻酱", "西餐": "沙拉酱另放，主菜选烤/煎非炸", "快餐": "汉堡去酱，选沙拉配餐，别点套餐超大份", "日料": "刺身/寿司（白米控量），避免天妇罗" }[type] || "选清淡做法";
  return { output: { type, tips: t, note: "外食减脂：蛋白质优先+蔬菜管够+主食减半+酱料单放。先吃菜肉后吃主食。" } };
})(args),
  }));
}

export { apply, inject, name };
