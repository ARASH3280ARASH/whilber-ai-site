/**
 * PM2 — use port 3001 when IIS reverse-proxies (see C:\sites\whilber-ai\web.config).
 * Usage: npm run build && pm2 start ecosystem.config.cjs && pm2 save
 * Windows: use Task Scheduler to run `pm2 resurrect` at logon (pm2 startup is not supported on Windows).
 */
module.exports = {
  apps: [
    {
      name: "whilber-ai",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3001",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        NEXT_PUBLIC_SITE_URL: "https://whilber-ai.com",
      },
      error_file: "./logs/pm2-error.log",
      out_file: "./logs/pm2-out.log",
      merge_logs: true,
      time: true,
    },
  ],
};
