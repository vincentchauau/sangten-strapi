import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export default {
  async generate(ctx: any) {
    const { filename, filetype } = ctx.request.query;

    const region = process.env.AWS_REGION;
    const bucket = process.env.AWS_BUCKET;

    if (!filename || !filetype || !region || !bucket) {
      return ctx.badRequest("Missing required parameters or env vars");
    }

    const s3 = new S3Client({
      region,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_ACCESS_SECRET!,
      },
    });

    const key = `uploads/${Date.now()}-${filename}`;

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: filetype,
    });

    const signedUrl = await getSignedUrl(s3, command, { expiresIn: 60 });

    ctx.send({
      url: signedUrl,
      key,
      publicUrl: `https://${bucket}.s3.${region}.amazonaws.com/${key}`,
    });
  },
};
