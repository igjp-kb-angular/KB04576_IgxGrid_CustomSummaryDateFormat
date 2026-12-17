# [Ignite UI for Angular 10.2 新機能] igxGrid(IgxTreeGrid,IgxHierarchicalGrid)のカスタム集計で表示形式をカスタマイズする

IgxGrid の日付列の集計 (最も早い日、最も遅い日) を、「yyyy年MM月dd日」の形式で表示するサンプルです。

旧版では、`IgxDateSummaryOperand` の `operate()` が受け取る `locale` と `pipeArgs` を使って、集計値の表示形式を変えていました。
最新版の `operate()` はこれらの引数を受け取らないため、このサンプルでは、列の `summaryFormatter` で、`count` 以外の集計値を `DatePipe` で整形しています。
集計の項目名 (「カウント」「最も早い日」など) は、`igniteui-angular-i18n` の日本語リソースを `changei18n` で適用して日本語にしています。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] igxGrid(IgxTreeGrid,IgxHierarchicalGrid)のカスタム集計で表示形式をカスタマイズする](https://kb.jp.infragistics.com/?p=4576)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `summaryFormatter` で集計値の日付を整形し、`changei18n` で日本語のリソース文字列を適用しています。
- [src/app/home/home.html](src/app/home/home.html): 日付列 `OrderDate` に、`hasSummary` と `summaryFormatter` を指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
