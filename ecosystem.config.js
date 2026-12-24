module.exports = {
  apps: [
    {
      name: "machibare",
      script: "node_modules/.bin/next",
      // 外部から :3000 へ直接アクセスさせない（nginx 経由のみ）。
      // X-Forwarded-For 偽装による admin IP 制限の迂回を防ぐ。
      // 環境変数 HOSTNAME は next start では読まれない（CLI 定義で port にだけ
      // .env('PORT') があり hostname には無い）ため、-H で渡すこと
      args: "start -H 127.0.0.1",
      cwd: "/home/ec2-user/machibare",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        NEXT_TELEMETRY_DISABLED: "1",
      },
      exec_mode: "fork",
      instances: 1,
      restart_delay: 3000,
      error_file: "~/.pm2/logs/error.log",
      out_file: "~/.pm2/logs/out.log",
      merge_logs: true,
      // 各行の先頭に日時を付ける（無いといつのエラーか分からない）。
      // Z でタイムゾーンのオフセットも出す（サーバーは UTC のことが多い）
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
    },
  ],
};