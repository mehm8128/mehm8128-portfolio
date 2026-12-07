---
title: "WSGに実在するガイドラインかどうかクイズ！"
publishedDate: "Dec 6 2026"
---

> [!info]
> この記事は、[ウェブサステナビリティ Advent Calendar 2026](https://adventar.org/calendars/12785)の6日目の記事です。

こんにちは、mehm8128です。
今回は、WSG (Web Sustainability Guidelines)に実際に存在するガイドラインかどうかというクイズを全8問出していきます。
なお公式の日本語訳がないので、原文の英語とともに僕が勝手に訳した日本語か、もしくは有志の方が訳している[ウェブ持続可能性ガイドライン（WSG）](https://jp.htmlspecs.com/web-sustainability-guidelines/)にある表現を載せていきます。
もちろん、実在しないガイドラインは英語も日本語も僕が勝手に生み出したものです。

WSGの全てのガイドラインを知らなくても、特徴を捉えていればある程度分かるようになっているので、是非WSGの雰囲気を知るきっかけにしてもらえればと思います。

## 1問目

英語: Use sustainable hosting
日本語訳: サステナブルなホスティングを使用する

<details>
<summary>答えを見る</summary>

[4.1 Use sustainable hosting](https://www.w3.org/TR/web-sustainability-guidelines/#x4-1-use-sustainable-hosting)として**実在する**ガイドラインです。

「4. Hosting, Infrastructure, and Systems」にあるガイドラインで、以下のように説明されています。

> サステナビリティ指標を用いてインフラを選択・管理し、選択時には低炭素のエネルギー使用と低影響のホスティングおよびドメイン選択を優先し、管理時にはハードウェア寿命を延ばし、排出量を最小化します。

ホスティングサービスといえば例えばAWSやCloudflare、Google Cloudなどが挙げられますが、その中でも環境への影響などを開示していたり、効率よく運用されていたりするサービスを選ぶといいよ、ということが書かれています。

WSGを読む会だと、以下のレポートで紹介されていました。

https://zenn.dev/wsgj/articles/6ecbed7d6e13b1#%E3%82%AF%E3%83%A9%E3%82%A6%E3%83%89%E3%83%BB%E3%82%A4%E3%83%B3%E3%83%95%E3%83%A9%E3%81%AE%E7%92%B0%E5%A2%83%E8%B2%A0%E8%8D%B7%E3%81%A8%E9%80%8F%E6%98%8E%E6%80%A7

別のガイドラインですが、[Web Sustainability Guidelinesを読む会 #2](https://zenn.dev/wsgj/articles/web-sustainability-guidelines-2#4.9-assess-the-impact-and-requirements-of-data-processing)ではGoogle Cloudの例を紹介していました。マシンのリージョンを選択するときに、二酸化炭素排出量の少ない地域が強調されて表示されるというものです。ホスティングサービスを選択する基準の一例として挙げられます。

WSGで3つの軸とされているPlanet, People, Prosperityの3つのPで言うと、Planetに近いガイドラインと言えます。

</details>

## 2問目

英語: Cap the transfer size of every page at 1 MB
日本語訳: すべてのページで、転送量の上限を1MBにする

<details>
<summary>答えを見る</summary>

**実在しない**ガイドラインです。

近いガイドラインとして、[4.3 Reduce data transfer with compression（圧縮によってデータ転送を削減する）](https://www.w3.org/TR/web-sustainability-guidelines/#x4-3-reduce-data-transfer-with-compression)があります。しかし、「1MB以下」のような具体的な数値の上限を決めているガイドラインは、WSGにはありません。

その代わりに、[5.24 Define performance, environmental, and human budgets（パフォーマンス、環境、人間の予算を定義する）](https://www.w3.org/TR/web-sustainability-guidelines/#x5-24-define-performance-environmental-and-human-budgets)では、予算を組織がそれぞれで定めることが求められています。

> ライフサイクルのサステナビリティ予算とパフォーマンス予算を定義して適用し、証拠に基づくKPIを設定し、長期にわたる測定可能な改善を追跡します。

上限を設けること自体はWSGも勧めています。具体的な値までガイドラインで定義しているという点が、実在しないことを見分けるポイントでした。実は、問題文の"Cap"はこのガイドラインの原文から取ってきていました。

参考

- [パフォーマンス バジェット入門ガイド  |  Articles  |  web.dev](https://web.dev/articles/performance-budgets-101?hl=ja)

</details>

## 3問目

英語: Use media queries that support sustainability goals
日本語訳: サステナビリティの目標を支援するメディアクエリを使用する

<details>
<summary>答えを見る</summary>

[3.9 Use media queries that support sustainability goals](https://www.w3.org/TR/web-sustainability-guidelines/#x3-9-use-media-queries-that-support-sustainability-goals)として**実在する**ガイドラインです。

> 色、動き、コントラスト、データ使用量、および関連設定について、メディアクエリでユーザー設定を支援し、アクセシビリティと効率を改善します。

と説明されていますが、普段Webアクセシビリティに関わっている人は`prefers-reduced-motion`などで馴染みがあるものだと思います。

例えば以下のようなCSSで、メディアクエリを使ってユーザーの好みに合った表示方法を設定できます。

```css
/**
 * 動きを減らしたいユーザーには、装飾のためのアニメーションを止める
 * 描画し続ける処理がなくなるので、端末の負荷も下がる
 * ref: https://developer.mozilla.org/ja/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
 */
.decoration {
  animation: float 3s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .decoration {
    animation: none;
  }
}

/**
 * ダークモードを好むユーザーには、暗い配色で表示する
 * 有機ELディスプレイなどでは、暗い色を表示するほうが消費電力を抑えられる
 * ref: https://developer.mozilla.org/ja/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme
 */
:root {
  --color-bg: #ffffff;
  --color-text: #111827;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #0f0f0f;
    --color-text: #e5e5e5;
  }
}
```

参考

- [メディアクエリーの基本 - ウェブ開発の学習 | MDN](https://developer.mozilla.org/ja/docs/Learn_web_development/Core/CSS_layout/Media_queries)

WSGでは、こういった普段のWeb開発やアクセシビリティに直接関連する事項も挙げられています。3つのPで言うと、このガイドラインは特にPeopleに関係していますが、コードコメントで書いたようにPlanetへのメリットもあります。

</details>

## 4問目

英語: Avoid being manipulative or deceptive
日本語訳: ユーザーを操ったり欺いたりしない

<details>
<summary>答えを見る</summary>

[2.6 Avoid being manipulative or deceptive](https://www.w3.org/TR/web-sustainability-guidelines/#x2-6-avoid-being-manipulative-or-deceptive)として**実在する**ガイドラインです。

> 欺瞞的なパターンを避け、広告を明確にラベル付けし、トラッキングへの同意を尊重し、検索、共有、発見可能性に関する実践が、最適化や操作よりもユーザーのニーズを優先するよう確保します。

いわゆる「ダークパターン（ディセプティブパターン）」などを避けるためのガイドラインです。
ユーザーに圧力をかける、誤解させるといった代表的なもの以外にも、広告についてや、Cookieなどを用いたトラッキング、検索エンジン最適化なども挙げられています。

日本におけるダークパターン規制強化の話が、8月に出ていました。これについては、12/19の記事でまた紹介する予定です。

</details>

## 5問目

英語: Unpublish pages whose CO₂ emissions exceed the threshold
日本語訳: CO₂排出量が基準値を超えたページは公開停止にする

<details>
<summary>答えを見る</summary>

**実在しない**ガイドラインです。

「閾値を超えたら何かを止める」という発想自体はWSGにもあります。「Carbon-aware design（カーボンアウェアデザイン）」という達成基準です。[3.10 Ensure layouts work for different devices and requirements（レイアウトがさまざまなデバイスと要件で機能するようにする）](https://www.w3.org/TR/web-sustainability-guidelines/#x3-10-ensure-layouts-work-for-different-devices-and-requirements)の中にあり、以下のように書かれています。

> 変更が透明性を保つ限り、自動しきい値によって必須ではない機能を調整または無効化することもできます。何が変更されたのか、なぜ変更されたのかを明確に伝え、可能な場合はユーザーが完全な機能を復元できるようにします。

自動で止めてよい対象として挙げられているのは、必須ではない機能です。さらに、何をなぜ止めたのかを伝え、可能な場合はユーザーが機能を戻せるようにすることもセットで求められています。

ページを丸ごと止めると、その情報を必要としている人がアクセスできなくなってしまいます。[1.3.1 Challenges in measurement（測定における課題）](https://www.w3.org/TR/web-sustainability-guidelines/#x1-3-1-challenges-in-measurement)にもあるように、白黒つけて制限をかけるより、できることから負の影響を減らしていくのがWSGの考え方です。

</details>

## 6問目

英語: Establish responsible practices around AI and emerging or disruptive technologies
日本語訳: AIなどの新興技術や破壊的技術について、責任ある取り組みを確立する

<details>
<summary>答えを見る</summary>

[5.19 Establish responsible practices around AI and emerging or disruptive technologies](https://www.w3.org/TR/web-sustainability-guidelines/#x5-19-establish-responsible-practices-around-ai-and-emerging-or-disruptive-technologies)として**実在する**ガイドラインです。

> 倫理的に調達され適切なサイズのデータとモデルのみを使用し、環境影響を管理し、労働力の適応を支援し、ユーザーエージェント制御を尊重し、正当化される場合にのみ耐量子暗号を使用することで、自動化システムの責任ある利用を確保します。

AIについて直接言及しているガイドラインです。
AIの使用自体は否定していません。その代わりに、導入前にAIの必要性を評価し、環境への悪影響を最小限に抑える手法を優先することを求める達成基準があります。他にも、扱うデータをタスクに必要最低限かつ倫理的な方法で調達・使用されるように要求する達成基準などがあります。WSG自体が比較的最近作られ始めて、現在も作業中のものなので、こういった最近の話題も盛り込まれています。

読む会では[Web Sustainability Guidelinesを読む会 #8](https://zenn.dev/wsgj/articles/4152bdf48b2f72)で読んでいました。別ページで管理されている[Resources](https://w3c.github.io/sustainableweb-ig/docs/resources.html)に、面白い記事がいくつかあった記憶があります。

</details>

## 7問目

英語: Share economic benefits
日本語訳: 経済的な利益を分かち合う

<details>
<summary>答えを見る</summary>

[5.15 Share economic benefits](https://www.w3.org/TR/web-sustainability-guidelines/#x5-15-share-economic-benefits)として**実在する**ガイドラインです。

> 公正な賃金を約束し、労働者と請負業者を共有されたインパクト目標に合わせ、利用可能なリソース内で従業員福利厚生を提供します。

抽象的なガイドライン名で判断が難しかったかもしれませんが、達成基準を見てみると面白いです。

「Living wage（生活賃金）」、「Incentivization（インセンティブの付与）」、「Employee benefits（従業員福利厚生）」といった、一見Webと直接関係ないようなものが並んでいます。
5章が全体として「Business Strategy and Product Management（事業戦略と製品管理）」という題です。そのため、従業員や事業戦略など、WebサイトやWebアプリケーションの裏側に注目したガイドラインも含まれています。

</details>

## 8問目

英語: Purchase carbon offsets and display them to users in a banner
日本語訳: カーボンオフセットを購入し、バナーでユーザーに表示する

補足: カーボンオフセットとは、どうしても減らしきれない温室効果ガスの排出量を、他の場所での削減・吸収活動（再生可能エネルギー設備の導入や森林管理など）に投資して埋め合わせる考え方です。その削減・吸収量は「クレジット」として売買されています。
参考: [J-クレジット制度及びカーボン・オフセットについて | 地球環境・国際環境協力 | 環境省](https://www.env.go.jp/earth/ondanka/mechanism/carbon_offset.html)

<details>
<summary>答えを見る</summary>

**実在しない**ガイドラインです。

WSGには、カーボンオフセットについての記述がありません。

オフセットを買ったことをバナーで見せると、自分たちのサイトの排出は減っていないのに、環境に配慮しているように見せることになりかねず、グリーンウォッシングの懸念が生じます。グリーンウォッシングについては、1章の[1.4.3 Greenwashing](https://www.w3.org/TR/web-sustainability-guidelines/#x1-4-3-greenwashing)で以下のように書かれています。

> 部分的な改善を、持続可能性の達成を示す証拠として提示することを避けてください。持続可能性への取り組みを透明に伝え、検証可能な主張のみを補足証拠とともに行ってください。

</details>

## まとめ

WSGの雰囲気を感じてもらえたでしょうか。
WSGを読む会では、これらのガイドラインを読んだり、読んだ結果を踏まえて今後も様々な活動をしていく予定なので、興味のある方は是非以下のリンクからご参加ください。

https://discord.gg/QXemS58mwV
