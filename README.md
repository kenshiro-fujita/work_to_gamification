# WorkQuest 🎮

仕事をゲーム化するゲーミフィケーションツール。いい行動を記録してアバターを育てよう！

## 機能

- 📝 **いい行動の記録** - タスク完了、同僚のサポート、コードレビューなどを記録
- 👤 **アバター育成** - ポイントを貯めて服やアクセサリーをアンロック
- 📅 **活動履歴** - 日々の行動履歴を一目で確認
- 🏆 **レベルアップ** - 行動を重ねてレベルを上げよう

## 技術スタック

### フロントエンド
- React + TypeScript
- Vite

### バックエンド
- Go (Echo フレームワーク)
- PostgreSQL (予定)

## セットアップ

### 必要なもの
- Node.js v18+
- Go 1.21+

### フロントエンド

```bash
cd frontend
npm install
npm run dev
```

フロントエンドは http://localhost:5173 で起動します。

### バックエンド

```bash
cd backend
go run cmd/server/main.go
```

バックエンドは http://localhost:8080 で起動します。

## API エンドポイント

### ユーザー
- `GET /api/v1/users/me` - 現在のユーザー情報を取得
- `PUT /api/v1/users/me` - ユーザー情報を更新

### アクション
- `GET /api/v1/actions` - アクションタイプ一覧を取得
- `POST /api/v1/actions` - アクションを記録
- `GET /api/v1/actions/history` - アクション履歴を取得

### アバター
- `GET /api/v1/avatar` - アバター情報を取得
- `PUT /api/v1/avatar/equip` - アイテムを装備

### アイテム
- `GET /api/v1/items` - 全アイテム一覧を取得
- `GET /api/v1/items/unlocked` - アンロック済みアイテムを取得

## 今後の予定

- [ ] Google認証の実装
- [ ] PostgreSQLへのデータ永続化
- [ ] アイテムショップ機能
- [ ] チーム機能・街の発展
- [ ] Slack/GitHub連携

## ライセンス

MIT

