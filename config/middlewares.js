module.exports = [
  "strapi::logger",
  "strapi::errors",
  {
    name: "strapi::security",
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "connect-src": ["'self'", "https:"],
          "img-src": [
            "'self'",
            "data:",
            "blob:",
            "*.cloudfront.net",
            "*.amazonaws.com",
          ],
          "media-src": [
            "'self'",
            "data:",
            "blob:",
            "*.cloudfront.net",
            "*.amazonaws.com",
          ],
          upgradeInsecureRequests: null,
        },
      },
      // Set X-Frame-Options header to 'DENY' to prevent rendering in frames or iframes from any origin
      frameguard: {
        action: "deny",
      },
    },
  },
  "strapi::cors",
  "strapi::poweredBy",
  "strapi::query",
  {
    name: "strapi::body",
    config: {
      formidable: {
        maxFileSize: parseInt(process.env.MAX_UPLOAD_FILE_SIZE), // multipart data, modify here limit of uploaded file size
      },
    },
  },
    {
    name: 'strapi::session',
    config: {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    }
  },
  "strapi::favicon",
  "strapi::public",
  'global::deepPopulate',
];