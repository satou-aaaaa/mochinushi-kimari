# AGENTS.md

物の持ち主のきまり：物や土地を持つ・拾う・買う・共有する場面を見て、民法の占有・取得時効・無主物・落とし物・混和・加工・共有の決まりどおりの答え（だれの物になるか・何年か・いつまで言えるか・どう決めるか）を選ぶ1日5問

## 準備（最初に一度）

```bash
bash scripts/setup.sh   # Node.js（版は .nvmrc）を確かめ、検査の依存とブラウザを入れる。何度実行してもよい（Windows は Git Bash で）
```

Claude Code のクラウドセッションでは `.claude/settings.json` のフックが自動で実行する。

## push する前の確認

```bash
node qa/run.mjs   # 問題（22種類×3000問：選び肢・答えは1つ・答えが別に書いた解き直しどおり・出典）・今日の5問と上級（3年分）・とことん・通しで遊ぶ・続きから・2段目・復習・幅320px・PWA・引き継ぎ・見やすさ（CI の QA と同じ）
```

## このリポジトリの決まり

- 中身は e-Gov 法令検索の民法（第162条・第164条・第186条〜第201条・第239条〜第246条・第249条〜第256条の一部）で確かめたことだけ（2026-12-30 に読んだ、2026-06-24 の版。要点 `qa/run.mjs` の resolve() の上）。種類を足すときは `qa/run.mjs` の `resolve()`（別に書いた解き直し）にも足す。法令が変わったら問題を直す。
- 占有は物を持つこと（第180条）、時効取得は20年（はじめに知らず落ち度もなければ10年。第162条）、共有は大きく変えるなら全員・管理は持分の価格の過半数（第251条・第252条）。この条文から導ける場面だけを問題にし、判例や登記で変わる場面は出さない。
- 人の名前・品物・金額は作り話（Aさん〜Dさん）。判例・不動産の登記・相続・担保・ほかの法律・一人ずつの事情の判断は答えにしない（QA が見る）。
- 法律の助言にしない：遊び方と「このゲームについて」と README に、法律の助言・公式の情報の代わりではないこと、自分の場合は法テラスや専門家に確かめることを置く（QA が見る）。
- 問題は、やさしいが選び肢3つ、ふつう・むずかしいが4つ。2回目のヒントはまちがいを消して2つにしぼり、要点（`key`）も見せる。2段目は「これは、どの決まり？」の5つ（`grp`）。
- 今日の5問（やさしい2・ふつう2・むずかしい1、種類は重ねない）・上級（むずかしい3、今日のむずかしいと別）は日本時間の日付の種で決まり、だれでも同じ。上級は `hardPick`（種類を決まった順に回す。前の日と同じ種類は少ない。今日のむずかしいと同じ種類を外すので、まれに重なる日がある。QA が35%以下を見る）。`Math.random()` は練習・とことんの種だけ。乱数は `sort` の比較の中で引かない。`KINDS`・言い回しの並びは最後に足すだけ（QA の `PIN` が第1回の1問目を見る）。`data.js` を変える PR は自動ではマージされない（`hold_paths`）。
- ★はまちがい＋ヒントの数（0で★3・1で★2・2以上で★1）。上級はヒントなし。時間制限なし。
- 好きなだけ遊べる：チケット・ライフ・回数制限・🔒で開くモードを入れない（shared-workflows `routines/game-dev.md` F1〜F7。QA が見る）。
- 保存の読み直し（2つの写しを合わせる）は共通部品 `GameStore`（index.html の `store:begin`〜`end`。shared-workflows `template/store/store.js` の写しで、ここでは直さない）。
- 1問を深くする：`depth.js` と `qa/depth-check.mjs` は shared-workflows `template/` の写しで、ここでは直さない。自信あり・2段目「これは、どの決まり？」・復習（1→3→7日後）。記録 `mnk-v1`・文字 `mnk-fs`・復習 `mnk-depth`。
- 共有は遊ぶ人が押したときに開くリンクだけ。シェアの文に問題・答えを出さない。感想は Issue フォーム（`.github/ISSUE_TEMPLATE/feedback.yml`）を開くだけ。応援は Ko-fi へのただのリンクだけ。
- 外へ通信しない（CSP の `connect-src 'self'` を広げない）。見やすさ（`<!-- a11y:begin -->`〜`end`・`qa/a11y.mjs`）と引き継ぎ（`transfer.js`・`qa/transfer-check.mjs`）は shared-workflows `template/` の写しで、ここでは直さない。
- PWA：画面のファイルを足したら `sw.js` の `SHELL` にも足し、中身を大きく変えたら `CACHE` の版を上げる。アイコンは `node tools/make-icons.cjs`、`og.png` は `node tools/make-og.cjs`。
- 公開リポジトリなので、個人情報・鍵を入れない。

## 公開

- GitHub Pages は `main` のルート（`/`）を公開する。PR の QA と Secret scan が ✅ になると `automerge.yml` が自動でマージする。止めたいときは下書きにするか、ラベル「自動マージしない」を付ける。
- `sw.js`・`manifest.webmanifest`・`data.js` を変える PR は自動ではマージされない（`hold_paths`）。CodeRabbit のレビューを読み、手でマージする直前に今の head へのレビューを読み直す。CodeRabbit は PR に `@coderabbitai review` とコメントして頼む。

## 共通のきまり

- PR の作り方・マージの仕方は satou-aaaaa/shared-workflows の `routines/pr.md`、全体のきまりは `routines/common.md` に従う。
- CI の部品は shared-workflows の共通部品を呼ぶ。リポジトリ側の .github/workflows には呼び出しと設定値だけを書く。
- Claude 以外の AI・人が作業するときは、shared-workflows の `routines/tool-map.md` と `routines/without-claude.md` を読む。
