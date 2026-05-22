# AWS Mastery Hub

社内向けAWS学習プラットフォーム。CLF / SAA / SAP の3資格に対応した、カテゴリ別解説・クイズ・用語集を備えた単一ページアプリケーション。

## 構成

```
aws-learning/
├── index.html            # メインアプリ（React + Tailwind CDN）
├── data-categories.js    # カテゴリ別解説データ
├── data-quiz.js          # クイズ問題データ
└── data-glossary.js      # 用語集データ
```

ビルド不要。HTMLファイルを開けば即動作します。

## 機能

- **ホーム**：学習ロードマップと統計
- **学習**：CLF/SAA/SAP それぞれカテゴリ別の体系的解説
- **クイズ**：選択式問題 + 解説、結果サマリ・復習推奨リスト付き
- **用語集**：60以上のAWSサービス・概念を検索可能

## ローカルで動作確認

```bash
# 任意のHTTPサーバーで起動
cd aws-learning
python3 -m http.server 8000
# → http://localhost:8000
```

ファイルを直接ダブルクリックでも動きますが、CDN読み込みのためインターネット接続が必要です。

## GitHub Pages 公開手順

1. **リポジトリ作成**：GitHubで新規リポジトリを作成（例：`aws-learning-hub`）。公開範囲は組織内に限定したい場合は **Private** + GitHub Pages の Private Pages 機能（Enterprise plan）を利用。社員のGitHubアカウント運用がなければ **Public** で公開URLを社内のみに周知する運用でも可。

2. **ファイルをpush**：
   ```bash
   cd aws-learning
   git init
   git add .
   git commit -m "Initial commit: AWS learning app"
   git branch -M main
   git remote add origin https://github.com/<組織名>/<リポジトリ名>.git
   git push -u origin main
   ```

3. **Pages有効化**：リポジトリの `Settings` → `Pages` → **Source: Deploy from a branch** → Branch: `main` / `(root)` を選択して `Save`。

4. **公開URL確認**：数分後に `https://<組織名>.github.io/<リポジトリ名>/` でアクセス可能になります。

5. **社員共有**：SlackやConfluenceで上記URLを周知。スマホからも閲覧可能。

## カスタマイズ

### 問題・用語の追加

各データファイルは単純な配列なので、追記するだけでOKです。

**例：CLFクイズに問題を1問追加**
```javascript
// data-quiz.js の CLF: [...] 配列の末尾に追加
{
  q: 'AWSで〜〜なサービスは？',
  choices: ['選択肢A', '選択肢B', '選択肢C', '選択肢D'],
  answer: 0,  // 0始まり、正解の選択肢のインデックス
  explain: '解説文をここに記載。'
}
```

**例：用語集に追加**
```javascript
// data-glossary.js の GLOSSARY_DATA 配列に追加
{
  term: 'サービス名',
  category: 'コンピューティング',  // 既存カテゴリから選択
  short: '一言で説明',
  desc: '詳細説明文。'
}
```

### デザイン調整

`index.html` の `<style>` 内の CSS 変数を変更：
```css
:root {
  --aws-orange: #FF9900;   /* メインカラー */
  --aws-navy: #232F3E;     /* サブカラー */
  /* ... */
}
```

## 注意事項

- 本コンテンツは学習補助用であり、正式な試験ガイドではありません。最新の試験範囲は [AWS公式](https://aws.amazon.com/certification/) を確認してください。
- 進捗データは保存していません（localStorage未使用）。希望があれば追加可能です。
- AWS は Amazon.com, Inc. の商標です。

## ライセンス

社内利用に限定。外部公開・配布はしないでください。
