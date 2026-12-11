## 必要なもの
- Discordのbotトークン
- YouTubeにログイン状態のcookie（捨てアカウント推奨）

## 以下は直接実行する場合のみ必要（実行できるようにPATHを通しておく）
- NodeJS
- yt-dlp
- ffmpeg

## Dockerでの実行
```bash
$ docker compose build

$ docker compose up -d
```

## NodeJSでそのまま実行
```bash
$ pnpm i

$ pnpm start
or
$ node ./src/main.ts
```

## プロキシ経由でダウンロードする
`.env` に `PROXY_URL` を設定すると、yt-dlpによる検索・音声ダウンロードがプロキシ経由になります。

```dotenv
PROXY_URL=http://user:pass@proxy.example.com:8080
```

- `http://`、`https://`、`socks5://` が指定できます。
- ユーザー名やパスワードに記号が含まれる場合はURLエンコードしてください。
- `PROXY_URL` が未設定の場合は `HTTPS_PROXY`、`HTTP_PROXY` の順に使用されます。
- Dockerで実行する場合も `.env` がマウントされるため、同じ設定が反映されます。
