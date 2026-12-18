# SmileWise 公式ホームページ

北九州市を中心に活動する Web制作・デザイン・業務管理システム開発事業の公式サイトです。
React + Vite で作られており、ビルド時に全ページの静的HTMLを生成するため、どの静的ホスティングでもそのまま公開できます。

## ページ構成

| URL | ページ |
| --- | --- |
| `/` | トップページ（業務管理システムの紹介を含む） |
| `/services` | サービス紹介 |
| `/nikoniko` | ニコニコプラン（専用ページ） |
| `/system` | 業務管理システム開発・導入（専用ページ） |
| `/works` | 制作実績 |
| `/pricing` | 料金案内 |
| `/about` | 事業概要 |
| `/kitakyushu-homepage/` | 北九州市のホームページ制作（対応エリア・料金・建設業/製造業向け・FAQ）※末尾スラッシュ付きが正式URL |
| `/diagnosis` | 無料ホームページ診断・無料サンプル制作の申し込み |
| `/card-order` | 名刺注文フォーム |
| `/contact` | お問い合わせ |
| `/privacy` | プライバシーポリシー |

## 料金・プラン内容について

料金・プラン内容・修正範囲・契約条件は `src/data/pricing.js` の1か所で管理しています（表示価格はすべて税込）。
トップ・ニコニコプラン・サービス・料金・業務システムの各ページ、よくある質問、SEO用の説明文まで自動で反映されます。
ページ数ごとの月額（`monthlyFor`）と12ヶ月間の合計（`yearTotalFor`）も自動計算です。

| 項目 | 内容 |
| --- | --- |
| ニコニコプラン 初期制作費 | 0円 |
| 基本料金（月額・1ページ目を含む） | 2,525円（税込） |
| 追加1ページ | 月額1,000円（税込） |
| 計算式 | 月額 = 2,525 + (ページ数 − 1) × 1,000 |
| 料金一覧 | 1ページ 2,525円 〜 10ページ 11,525円（`priceTable`） |
| 料金シミュレーター | 1〜20ページ（`simMax`）。21ページ以上は個別相談 |
| 月額料金に含まれる費用 | 独自ドメインの取得・更新費用、サーバー管理費 |
| 軽微な文章・画像修正 | 月2回まで |
| 最低契約期間 | 12ヶ月 |
| 業務管理システム開発・導入 | 個別見積もり（`systemPrice.label`。金額は表示しません） |
| デザイン制作（名刺・チラシ・看板等） | 個別見積もり（名刺は注文フォームの料金表） |

- 月額料金に含まれるサービス（10項目・アイコン付き）：`nikonikoIncludes`
- 軽微な修正の範囲／別途お見積り：`freeFixes` / `extraWorks`
- お支払い方法（クレジットカード決済〈Stripe〉・銀行振込、毎月）と共通事項：`paymentMethods` / `paymentCommon` / `paymentProcedureNote`（表示：`src/components/PaymentMethods.jsx`）。決済リンク・振込先口座はサイトに掲載せず、ご契約時に個別に案内する運用です。
- 料金一覧：`src/components/PriceTable.jsx`／料金シミュレーター：`src/components/PriceSimulator.jsx`（「この内容で無料相談する」で `/contact?type=web&pages=N` へ。お問い合わせ内容にページ数と月額が自動で入ります）
- 無料サンプル・制作の流れ（STEP1〜6）：`src/data/sample.js`（表示：`FreeSample.jsx` / `FlowSteps.jsx`）。依頼ボタンは `/contact?type=sample`（ご相談内容「無料サンプル希望」を自動選択）
- 公式Instagram：`src/data/site.js` の `instagramUrl` にURLを入れると、フッターとお問い合わせ欄に表示されます（空欄のあいだは非表示）
- 契約条件：`contractTerms.decided` に確定した条件を追加すると、「ご契約条件」に表示されます
- よくある質問：`src/data/faq.js`

## ロゴ・電話番号・公式LINE

- ロゴ画像：`src/assets/logo.png`（いただいたロゴの白背景を透明化し、余白を切り詰めたもの）
- 公式LINEのQRコード：`src/assets/line-qr.jpg`
- 電話番号・LINEの友だち追加URL：`src/data/site.js` の `tel` / `lineUrl`
  - `lineUrl` を空にすると「友だち追加」ボタンは非表示になり、QRコードのみ表示されます
  - 現在の `lineUrl` は、QRコードを読み取って得たURL（https://line.me/ti/p/9kEKeXYgSw）です

## プレビュー方法

Node.js（v20 以上）が必要です。

```bash
npm install        # 初回のみ
npm run dev        # 開発用プレビュー → http://localhost:5173 をブラウザで開く
```

公開時と同じ状態で確認したいとき:

```bash
npm run build      # dist/ フォルダに公開用ファイルを生成
npm run preview    # → http://localhost:4173 をブラウザで開く
```

1ファイル版の確認用プレビュー（スマホだけで確認する用）は `npm run build:preview` で `dist-single/smilewise-preview.html` に作成されます。

スマートフォンでの表示は、ブラウザの開発者ツール（Chrome なら F12 → 端末アイコン）で確認できます。
同じWi-Fiの実機で見る場合は `npm run dev -- --host` を実行し、表示された `Network:` のURLをスマホで開いてください。

## 公開前に編集する場所

| ファイル | 内容 |
| --- | --- |
| `src/data/site.js` | 屋号・代表者・所在地・電話番号・メール・公開URL など（空欄の項目は非表示） |
| `src/data/pricing.js` | **料金（全ページ共通）**：ニコニコプラン（初期制作費0円・月額の基本料金・追加ページ料金）、業務管理システムの参考価格、月額料金に含まれるサービス・契約条件 |
| `src/data/services.js` | サービス内容 |
| `src/data/system.js` | 業務管理システムページの掲載内容（機能・比較表・流れ・FAQ） |
| `src/data/works.js` | 制作実績（下記参照） |
| `src/data/seo.js` | 各ページのタイトル・説明文（SEO） |

### 制作実績の追加

`src/data/works.js` の `works` 配列に項目を追加します（書き方はファイル内のコメント参照）。
画像は `public/works/` に置き、`image: '/works/ファイル名.jpg'` のように指定します。
配列が空の間は「準備中」と表示されます。**実際に制作し、掲載許可を得たものだけ**を掲載してください。

## お問い合わせフォームの設定

フォームは送信先が未設定の状態では **テストモード** で動きます。
入力チェック → 送信 → 完了画面までの動作を確認できますが、メールは届きません（送信内容はブラウザのコンソールに表示されます）。

実際にメールを受け取るには、外部のフォーム送信サービスを使います。例として [Formspree](https://formspree.io/)（無料プランあり）の場合:

1. Formspree に smilewise1111@gmail.com でアカウント登録し、「New Form」でフォームを作成（通知先は smilewise1111@gmail.com）
2. 表示されるエンドポイントURL（`https://formspree.io/f/xxxxxxx`）をコピー
3. プロジェクト直下に `.env` を作成し、以下を記入（`.env.example` を参考に）
   ```
   VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
   SITE_URL=https://（公開するドメイン）
   ```
   Cloudflare Pages で公開する場合は、プロジェクトの環境変数に同じ値を設定します。
4. 再ビルドすると、テストモードの表示が消えて実際に送信されるようになります

迷惑送信対策：画面に見えない入力欄（ボットだけが入力）と、表示から3秒未満の送信を機械的な送信とみなして破棄します。Formspree 側の迷惑メール判定も併用されます。

本番ビルドの安全装置：Cloudflare Pages の main ブランチのビルドで `SITE_URL` または `VITE_FORM_ENDPOINT` が未設定の場合、ビルドを中止します（`scripts/preflight.mjs`）。

JSON の POST を受け付けるサービスであれば、Formspree 以外（Getform、自前のAPIなど）でも同じ設定で使えます。

## 公開（Cloudflare Pages）

| 項目 | 設定値 |
| --- | --- |
| 本番ブランチ | `main` |
| フレームワーク プリセット | なし（None） |
| ビルドコマンド | `npm run build` |
| ビルド出力ディレクトリ | `dist` |
| ルートディレクトリ | 空欄（リポジトリ直下） |

環境変数（本番：Production）

| 変数名 | 値の例 | 内容 |
| --- | --- | --- |
| `SITE_URL` | `https://smilewise-website.pages.dev` | 公開URL（末尾スラッシュなし）。独自ドメインにしたら変更 |
| `VITE_FORM_ENDPOINT` | `https://formspree.io/f/mbgdpdvq` | お問い合わせフォームの送信先（Formspree。通知先 smilewise1111@gmail.com） |
| `VITE_DIAGNOSIS_FORM_ENDPOINT` | （任意）`https://formspree.io/f/xxxxxxx` | 無料サンプル制作申し込みの送信先。未設定なら `VITE_FORM_ENDPOINT` に送信 |
| `VITE_GA_MEASUREMENT_ID` | （任意）`G-XXXXXXXXXX` | Googleアナリティクス（GA4）の測定ID。設定すると計測を開始し、プライバシーポリシーのCookieの説明も自動で切り替わります。未設定なら計測用スクリプトは読み込みません |
| `NODE_VERSION` | `22` | ビルドに使う Node.js（`.node-version` でも指定済み） |

- ページは `about.html` のように出力され、Cloudflare Pages では `/about`（末尾スラッシュなし）で表示されます。`/about/` や `/about.html` は自動で `/about` に転送されます。
- `public/_headers` でセキュリティ用ヘッダーと画像・JSのキャッシュを設定しています。
- 環境変数を変更したときは、再デプロイ（Deployments → 最新 → Retry deployment）で反映されます。
- 本番ブランチ以外のブランチを自動で公開しないよう、Settings → Builds → Branch control で「Preview branch」を None にすることをおすすめします。

### 公開前チェック

```bash
npm run build && npm run check
```

全ページのタイトル・説明文・canonical・h1、リンク切れ、料金表示、電話・LINEリンク、sitemap.xml、未設定項目（公開URL・フォーム送信先・事業者情報）を確認します。

## 実装済みのSEO設定

- 北九州市向けページの内容（対応エリア・チェックリスト・建設業/製造業向け・FAQ）：`src/data/kitakyushu.js`
  - 事実として確認できない実績・成果・数値は掲載しないでください。検索順位を保証する表現も使いません。
- 末尾スラッシュ付きのページ（`/kitakyushu-homepage/`）は `kitakyushu-homepage/index.html` として出力されます。Cloudflare Pages では `/kitakyushu-homepage` にアクセスすると `/kitakyushu-homepage/` へ転送されます。
- 構造化データ：トップと北九州市向けページに事業者情報（ProfessionalService＝LocalBusinessの一種）。北九州市向けページには Service・パンくず・FAQ も出力。`npm run check` で事業者情報との一致・JSON形式・FAQの表示を確認します。

- 全ページを静的HTMLとして事前生成（JavaScriptなしでも本文・タイトルが読める）
- ページごとの `<title>`・`meta description`・canonical・OGP（SNS共有画像 `public/og-image.png`）
- `sitemap.xml`・`robots.txt` の自動生成
- 構造化データ（JSON-LD / ProfessionalService、対応エリア：北九州市・福岡県）
- 見出し構造・パンくずリスト・`lang="ja"`・画像の代替テキスト

## Google Search Console の所有権確認

- 確認ファイル：`public/google4371407aef7b8b7f.html`（公開URL：`/google4371407aef7b8b7f.html`）
- Cloudflare Pages は「〜.html」へのアクセスを拡張子なしのURLへ転送するため、確認ファイルのURLだけは
  `functions/google4371407aef7b8b7f.html.js`（Pages Functions）で転送せずに同じ内容を返しています。
- `public/_routes.json` で、Functions が動くのをこのURLだけに限定しています（他のページは通常の静的配信）。
- 確認ファイルは、所有権の確認後も削除しないでください（削除すると確認が外れます）。

## 名刺注文フォーム（/card-order）

- 料金・選択肢：`src/data/businessCards.js`（紙質×枚数の料金表。表示金額は税込・概算）
- フォーム本体：`src/components/CardOrderForm.jsx`（入力 → 確認 → 送信完了）
- 送信先：環境変数 `VITE_ORDER_FORM_ENDPOINT`（名刺注文専用の Formspree フォーム）。未設定の場合は `VITE_FORM_ENDPOINT`（お問い合わせと同じフォーム、通知先 smilewise1111@gmail.com）に送信します。
- メールの件名は「【名刺注文】会社名 様（人数・合計）注文番号」。注文明細は人ごとに改行して届きます。
- 対策：入力漏れの一覧表示と該当欄への移動、二重送信の防止、送信エラー時は入力を残して再送信可能（同じ注文番号）、隠し項目と5秒未満の送信を機械送信として破棄、入力途中の内容をブラウザに一時保存。
- 決済はフォームでは行いません。注文確認後に Stripe の決済リンクを LINE またはメールで個別に送る運用です。
- 注文者への受付完了メール（自動返信）は Formspree の「Autoresponse」機能で設定します（利用できるプランは Formspree の料金ページで確認してください）。

## 無料ホームページ診断・無料サンプル制作（/diagnosis）

- 質問・選択肢・診断結果の内容：`src/data/diagnosis.js`（料金は `src/data/pricing.js` から自動表示。金額を直接書かない）
- 画面本体：`src/components/DiagnosisTool.jsx`（4問 → 診断結果 → 申し込み入力 → 確認 → 送信完了）
- 標準料金（初期制作費0円・月額2,525円〜、追加1ページ月額1,000円。構成例のページ数での月額の目安も表示）を表示するのは「会社・店舗HP」「リニューアル」「未定」の結果のみ。LPと特殊デザイン・機能・予約/決済機能などは「個別見積もり」と表示します。
- 「診断だけで終了する」を選んだ場合、回答はどこにも送信されません。
- 送信先：`VITE_DIAGNOSIS_FORM_ENDPOINT`（専用の Formspree フォーム、任意）→ 未設定なら `VITE_FORM_ENDPOINT`。診断の回答とフォーム入力をまとめて1通で送信し、件名は「【無料サンプル制作】会社名 様（ニコニコプラン／個別見積もり）受付番号」です。
- Formspree のフォームURLは公開されても問題ない値です。APIキーなどの秘密情報はフロントエンドに入れていません。
- 対策：隠し項目と4秒未満の送信を機械送信として破棄、二重送信防止、送信失敗時は入力を残して再送信可能（同じ受付番号）、回答途中の内容をブラウザに一時保存。
- 入口：トップのメイン画面下のリンク、トップ・ニコニコプラン・お問い合わせページの案内枠、フッターのメニュー。

## Googleアナリティクス（GA4）

- Cloudflare Pages の「設定 → 環境変数」に `VITE_GA_MEASUREMENT_ID`（GA4 の「データストリーム」に表示される `G-` から始まる測定ID）を登録して再デプロイするだけで有効になります。
- 処理：`src/lib/analytics.js`。ページ表示（画面遷移ごと）と次のイベントを送信します。

| イベント名 | 内容 | 主なパラメータ |
| --- | --- | --- |
| `phone_click` | 電話リンクのタップ | `link_area`（header / footer / floating_bar / hero / セクションID） |
| `line_click` | 公式LINEリンクのタップ | `link_area` |
| `instagram_click` | Instagramリンクのタップ | `link_area` |
| `sample_request_click` | 「無料サンプルを依頼する」等のボタン、診断結果の「無料サンプル制作を申し込む」 | `link_area` |
| `simulator_change` | 料金シミュレーターのページ数変更（操作が止まってから1回） | `pages` / `value`（月額） |
| `simulator_consult_click` | シミュレーターの「この内容で無料相談する」 | `pages` |
| `contact_submit_success` | フォーム送信成功（テストモード・迷惑送信判定時は送信しない） | `form_name`（contact / diagnosis_sample / card_order）、`inquiry_type` |

- 個人情報は送信しません（フォームの入力内容・電話番号・URLのクエリ等は送らない。Googleシグナル・広告のパーソナライズは無効）。
- GA4 の管理画面で `contact_submit_success` などを「キーイベント」に設定すると、お問い合わせ数として集計できます。
