import { Context } from "koa";
import { nanoid } from "nanoid";
import path from "path";

export default {
  async create(ctx: Context) {
    const { url, name, size, type } = ctx.request.body;

    if (!url || !name || !type || !size) {
      return ctx.badRequest("Missing required fields: url, name, type, size");
    }

    const ext = path.extname(name) || `.${type.split("/")[1] || "bin"}`;
    const hash = nanoid();
    const fileSizeKb = size / 1024;
    const fileNameWithoutExt = name.replace(ext, "");
    const folderPath = "uploads";

    const file = await strapi.entityService.create("plugin::upload.file", {
      data: {
        name,
        alternativeText: name,
        caption: name,
        url,
        ext,
        mime: type,
        size: fileSizeKb,
        provider: "aws-s3",
        hash,
        folderPath,
      },
    });

    return ctx.send(file);
  },
};
