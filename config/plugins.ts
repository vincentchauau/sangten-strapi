export default ({ env }) => ({
  upload: {
    config: {
      provider: "aws-s3",
      providerOptions: {
        rootPath: env("AWS_ROOT_PATH", "uploads"),
        s3Options: {
          credentials: {
            accessKeyId: env("AWS_ACCESS_KEY_ID"),
            secretAccessKey: env("AWS_ACCESS_SECRET"),
          },
          region: env("AWS_REGION", "ap-southeast-1"),
        },
        params: {
          signedUrlExpires: env.int("AWS_SIGNED_URL_EXPIRES", 900),
          Bucket: env("AWS_BUCKET", "sangtay"),
          // set a folder to uploads
        },
        prefix: env("AWS_PREFIX", "uploads/"),
      },
      actionOptions: {
        upload: {
          ACL: undefined,
        },
        uploadStream: {
          ACL: undefined,
        },
        delete: {},
      },
    },
  },
  email: {
    config: {
      provider: "nodemailer",
      providerOptions: {
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: env("SMTP_USERNAME"), // your Gmail address
          pass: env("SMTP_PASSWORD"), // App password
        },
      },
      settings: {
        defaultFrom: env("SMTP_USERNAME"),
        defaultReplyTo: env("SMTP_USERNAME"),
        testAddress: env("SMTP_USERNAME"),
      },
    },
  },
});
