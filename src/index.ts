import path from "node:path";
import { Context, Schema, Service } from "koishi";
// noinspection ES6UnusedImports
import {} from "koishi-plugin-to-image-service";

const serviceName = "toImageServiceFontHarmonyOsSansSc";

class ToImageServiceFontHarmonyOsSansSc extends Service {
  private _ctx: Context;
  constructor(ctx: Context, config: ToImageServiceFontHarmonyOsSansSc.Config) {
    super(ctx, serviceName);
    this._ctx = ctx;
  }

  async start(): Promise<void> {
    const fonts = await this._ctx.toImageService.fontManagement.loadFontDir([
      path.resolve(__dirname, "../fonts"),
    ]);
    this._ctx.on("dispose", () => {
      this._ctx.toImageService.fontManagement.removeFont(fonts);
    });
  }
}

namespace ToImageServiceFontHarmonyOsSansSc {
  export const inject = ["toImageService"];

  export const usage =
    '<a target="_blank" href="https://developer.huawei.com/consumer/cn/design/resource/">HarmonyOS Sans</a>';
  export interface Config {}
  export const Config: Schema<Config> = Schema.object({});
}
export default ToImageServiceFontHarmonyOsSansSc;
