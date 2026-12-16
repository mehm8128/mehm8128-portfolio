---
title: "2026年アクセシビリティ活動まとめ"
publishedDate: "Dec 20 2026"
---

> [!note]
> この記事は[アクセシビリティ - Qiita Advent Calendar 2026 - Qiita](https://qiita.com/advent-calendar/2026/accessibility)の21日目の記事です。

こんにちは、mehm8128です。

[過去の記事](https://portfolio.hm8128.me/adv2026-as/day1/)でも書いたように、この1年間はアクセシビリティの中でもAccessibility Suportedの分野に特に注力してきました。
10月のアドベントカレンダーでは周辺動向や基礎知識をメインに紹介しましたが、今回の記事では実際に自分が行ってきたコントリビューション活動を紹介します。

まだ読んでいない方は是非以下のリンクから10月のアドベントカレンダーの方もお読みください。

https://portfolio.hm8128.me/adv2026-as/

## WAIC

去年の12月から作業協力者としてWG2に参加させていただきました。
よって、ちょうど1年間活動してきたことになります。4月時点での活動内容は以下の記事に書いていました。

https://blog.cybozu.io/entry/2026/04/28/170000

上記の記事を書いた時点では、簡単なテストケース追加やAS情報のレビュー、AS情報サイトの改善などを行っていました。
しかし最近は、スクリーンリーダーの自動操作をしてより簡単に機械的にテストしてAS情報を収集できないか模索しています。そして現在開発しているのが以下のPC-Talker自動操作ツールです。

https://github.com/mehm8128/pctalker-automation

まだ実用には至っていないので簡単な紹介に留めますが、ASテスト側でこのツール用のテストシナリオを作成し、このツールでPC-Talkerを自動操作して読み上げ結果を出力できるようになっています。そしてその読み上げ結果を人間が確認し、判定を下します。

これはW3CのARIA-ATを参考にしています。ARIA-ATでは、CI上でNVDAやVoiceOverの自動操作をして結果を出力し、それを人間が確認するような基盤を構築しています。PC-TalkerはCI上で動かすところまでやろうとすると一筋縄ではいかなさそうなので一旦手元で動かす形にしていますが、それでも全て人間の手で操作するよりは遥かに楽になると見込んでいます。

もちろん読み上げ結果のテキストから、「○○というテキストが含まれている」というように機械的に判定を下すこともできるのですが、それだけで判定できないパターンがあるのと、やはり人間が理解可能かどうかが最も大事なので、最終的には人間が判断を下すような仕組みにしています。

ちなみにARIA-ATではNVDAやVoiceOverなのにWAICではPC-Talkerを扱っている理由は、やはり日本ではPC-Talkerの利用率が高いことが理由です。
[イントロダクション - Adv2026 Accessibility Supported](https://portfolio.hm8128.me/adv2026-as/day1/)に載せた表からも分かるように、日本では日本独自のPC-Talkerの利用率が高く、これは当然ARIA-ATのような海外の方が主導しているプロジェクトでは考慮されていません。そこで、ARIA-ATでカバーしておらず、日本のWeb開発において重視するべきと考えられるPC-Talkerから進めてみようという結論になりました。

来年は実用化するところまで進め、全テストケースに対してPC-Talkerのテスト結果を自動で収集できるようにしたいです。

なお、NVDAについても最近はWG2主査のにしもつさんが自動操作を進めています。

https://x.com/24motz/status/2132699683944599668?a=PIx51TkcvnLIEJfO4kU&s=20

## ACD

[Accessibility Compat Data (ACD) Project - Adv2026 Accessibility Supported](https://portfolio.hm8128.me/adv2026-as/day5/)で書いたプロジェクトです。

僕はこのプロジェクトにMonthlyで寄付しているのですが、上記の記事を公開した後に日本人から追加で数人、Monthlyの寄付をしてくれた方々がいたようです。
まだまだ募集中だと思うので、以下のページから寄付できます。

https://opencollective.com/lolas-lab/projects/acd

しかも、記事を公開した直後にACDのホームページが公開されました。

https://acd.lolaslab.co/

サイトには概要や貢献方法、プロポーザルなどが記載されています。
今までは寄付だけで貢献していたのですが、ARIA-ATへのテストケース追加で貢献できると明示されていたので、やってみることにしました。

早速Blueskyでlolaに連絡し、W3CのSlackの`#aria-at`チャンネルでやり取りしてPRを出すところまで進めることができました。

https://github.com/w3c-cg/aria-at/pull/1419

上記記事の「ARIA-ATとの関係」のセクションで書いたように、ARAI-ATは今までAPGを基にしてテストケースを作成していたのですが、最近はよりアトミックなテストケースを増やしています。lolaが`<button>`や`<button disabled>`というテストケースを作成していたので、それを参考にして僕は`<a href>`のテストケースを作成しました。

wikiに書かれているテストケースの作成方法も参考にしながら、AIにいい感じに書いてもらったものを手直しするという方法で進めました。
ちょうどTPAC直前期だったのでレビューしてもらうまでに時間がかかりましたが、なんとかマージしてもらうことができました。

アトミックなテストケース作成はまだ始まったばかりなので、ディレクトリ構造やファイル名の規則、進め方など決まっていない部分が多いとのことですが、興味がある方は[ARIA-ATのCG](https://www.w3.org/community/aria-at/)と[W3CのSlack](https://www.w3.org/wiki/Slack)に入り、`#aria-at`チャンネルで連絡を取ってみるといいと思います。CGなので、会員企業でなくても参加することができます。

ちなみに、ACDはこのARIA-ATとWPTの結果を組み合わせてASに関する情報をMDNなどに組み込みたいというプロジェクトなので、WPTも足りないテストケースがあれば加えていきたいと考えています。

## NVDA

僕はWindowsユーザーなので、普段の動作確認などはNVDAを使っています。
よって、[GitHubのプロフィール](https://github.com/mehm8128)からも分かるように、NVDAにもMonthlyの寄付を行っています。
公式サイトから寄付もできるのですが、GitHubのプロフィールに表示したかったのでGitHub Sponsorsを使って寄付しています。

また、[ASのためにできること - Adv2026 Accessibility Supported](https://portfolio.hm8128.me/adv2026-as/day4/)にも書きましたが、5月には実際にNVDAの機能改善PRを出し、数ヶ月前にリリースもされました。

https://github.com/nvaccess/nvda/pull/20056

ASの問題はブラウザ起因のこともありますが、支援技術側起因のこともあるので、必要に応じてどちらにも貢献できるようにしておきたいです。

ちなみにブラウザにはまだPRを出す形での貢献はできていないのですが、ASに関するBugは先日報告しました。

https://issues.chromium.org/issues/574552035

## a11ysupport.io

[ASに関するデータベース - Adv2026 Accessibility Supported](https://portfolio.hm8128.me/adv2026-as/day2/)で以下のように書きました。

> ただ、a11ysupport.ioは日本固有のスクリーンリーダーであるPC Talkerなどのデータがないので、別で動作確認をする必要があることに注意が必要です。

しかし、[a11ysupport.io](https://a11ysupport.io/)はOSSなので、追加してもらえばいいのではないか？ということで、提案してみました。

https://github.com/accessibilitysupported/a11ysupport.io/issues/402

そしたら意外とすんなり許可が下りたので、PRも作成しちゃいました。
PC-Talker自体を追加するPRと、テスト結果を試しにいくつか入れるPRで分けました。

https://github.com/accessibilitysupported/a11ysupport.io/pull/419

https://github.com/accessibilitysupported/a11ysupport.io/pull/420

どちらも無事マージされ、以下のように実際のサイトで確認できます。

![a11ysupport.ioのPC-TalkerのLearnのページ。インストール方法やバージョンの確認のしかた、参考リンク、モードやコマンドについての話が書かれている。](images/accessibility2026/pc-talker-learn.png)
[pc_talker | Learn | Accessibility Support](https://a11ysupport.io/learn/at/pc_talker)

![a11ysupport.ioのaria-labelのテスト結果ページ。「Extended Support for: aria-label attribute: contribute to the accessible name」の表に、PC-Talker NeoとChromeの組み合わせでSupportedであることが記載されている。](images/accessibility2026/pc-talker-aria-label.png)
[Test: aria-label test | Accessibility Support](https://a11ysupport.io/tests/tech__aria__aria-label)

今後はテスト結果を増やしていき、定期的に結果を更新する必要があります。僕以外の人からもテスト結果を追加してもらえると、とても助かります。

また、将来的にはa11ysupport.ioのテストケース用のテストシナリオを作成した後に、前述のPC-Talker自動操作ツールを用いてテスト結果の作成を効率化することもできるのではないかなと考えています。

## 24 Accessibility

今年、7年ぶりに復活したらしい24 Accessibilityというアドベントカレンダーに参加させてもらいました。去年参加させてもらった（そして実は今年も参加させてもらった）HTMHell Advent Calendarのように、著者を24人以上集めて毎日投稿させてもらう形式のものです。

3月に応募フォームから応募して、5月から9月末までが執筆期間でした。僕はASに関する記事を書かせてもらいました。

https://www.24a11y.com/2026/what-is-accessibility-supported-in-wcag-and-what-is-its-future/

前半は10月のアドベントカレンダーでも書いたような内容をざっくりと紹介しているのですが、"But..."のセクション以降は初めて公開する内容です。
[アウトロダクション - Adv2026 Accessibility Supported](https://portfolio.hm8128.me/adv2026-as/day8/)で以下のように書いていた「プラス」の内容です。

> そちらで今回のシリーズと似たような内容でのASの紹介と、プラスでいくつか今回書ききれていない話題を執筆している

複雑な話で色々意見がありそうなのですが、簡単に言うと「どの層がどのような役割を持つべきか」という話です。
スクリーンリーダーにおける読み上げに対するクレームをブラウザが対処するべきか？ブラウザは仕様に従ってHTMLを解釈し、それをAccessibility APIとして露出することで、スクリーンリーダーや点字ディスプレイなどの支援技術側やそれを使うユーザーが好みに従ってHTMLの内容を知覚できるようにするべきではないのか？ブラウザ側での対処がしかたなかったとして、そもそもそのHTMLのセマンティクス定義は本当に正しいのか？仕様から見直す必要があるのではないか？
というような話を書きたかったのですが、英語での執筆というのと、期限から公開まで時間差があったので、もうちょっと上手くまとめる余地があったのではないかと後悔しています。

とはいえ、英語の記事なのに思ったよりも読んでもらえたっぽいので良かったです。

https://x.com/mehm8128/status/2128271229736149361?a=pHmutEepWjspMCIkN74&s=20

## まとめ

アクセシビリティの分野はまだ色々とやることがあってこれからという感じがしていますが、「ガイドラインの話」「初心者向けコンテンツ」「デザインの話」「Webではなく物理世界の話」など、それぞれが得意とする分野に紐づけて役割分担して世の中がよくなっているイメージがあります。そこで、僕は実装の知識だったり、たまたま普段Windowsを使っているので日本でよく使われているPC-Talkerを使える環境という利点などを活かしたりして、今のところ日本人でやっている人がまだ少ないAccessibility Supportedという分野で貢献していきたいと考えています。

今年は情報収集やデータベースの構築系の作業がメインでしたが、来年はもう少しブラウザへの直接貢献だったり、WPTやAAM周りにも力を注いでいきたいと思います。
