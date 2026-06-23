# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — 一般常識クイズアプリ。バックエンドなし、純粋な HTML/CSS/JavaScript で構成された静的 Web アプリ。

## 技術スタック

- HTML5
- CSS3
- Vanilla JavaScript（フレームワーク・ライブラリなし）

## 開発・実行方法

ビルドステップは不要。`index.html` をブラウザで直接開くか、ローカルサーバーを起動して確認する。

```bash
# Python がある場合
python -m http.server 8080

# Node.js がある場合
npx serve .
```

## アーキテクチャ

静的ファイルのみで構成されるシングルページアプリ。主な責務の分離：

- **HTML** — 画面構造（クイズ画面、結果画面など）を定義。JavaScript から表示切り替えを行う
- **CSS** — レイアウト・スタイル。クラスの付け外しで画面遷移を表現
- **JavaScript** — クイズロジック（問題管理、スコア計算、画面制御）を担当

問題データは JavaScript 内の配列（またはインポートした JSON）として管理し、ランダム出題・正誤判定・スコア集計を行う。
