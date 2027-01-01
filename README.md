<p align="center"><img src="docs/cover.png" alt="Feature Flags: Turn features on and off per environment and roll them out by percentage." width="100%"></p>

# Feature Flags

**Turn features on and off per environment and roll them out by percentage.** Open-source, self-hosted alternative to LaunchDarkly.

機能のオン・オフを環境ごとに切り替え、割合を決めて公開するアプリです。LaunchDarklyの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/feature-flags/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/feature-flags/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Flags** — create and edit feature flags
- **Flag controls** — toggle flags by environment
- **Rollout** — change the percentage of users who get a flag
- **Kill switch** — turn off a flag across environments
- **Environments** — create and manage environments
- **Projects** — create projects

### Not built yet

- **Stale flag detection and notifications** — not implemented

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/feature-flags.git
   cd feature-flags
   npm install
   ```

2. Run the migrations in the Supabase SQL editor, in this order.

   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

   # optional / 任意
   FF_SDK_KEY=
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_FF_SDK_KEY=
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Ffeature-flags&env=NEXT_PUBLIC_SUPABASE_ANON_KEY,NEXT_PUBLIC_SUPABASE_URL&project-name=feature-flags)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · Zod 4 · Vitest 4

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **フラグ**: 機能フラグを作成・編集
- **切替**: 環境ごとにフラグを切替
- **段階公開**: 機能を出す割合を変更
- **緊急停止**: 全環境でフラグを停止
- **環境**: 環境の作成・管理
- **プロジェクト**: プロジェクトを作成

### まだできないこと

- **古いフラグの検出と通知**: 未実装です

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/feature-flags.git
   cd feature-flags
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを上から順に実行します。

   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
