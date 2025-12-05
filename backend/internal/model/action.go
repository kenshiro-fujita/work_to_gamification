package model

import "time"

// ActionType represents the type of good action
// This is designed to be extensible - new action types can be added easily
type ActionType struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Description string `json:"description"`
	Points      int    `json:"points"`
	Icon        string `json:"icon"`
	Category    string `json:"category"` // e.g., "productivity", "collaboration", "learning"
}

// Action represents a recorded good action by a user
type Action struct {
	ID          string     `json:"id"`
	UserID      string     `json:"user_id"`
	ActionType  ActionType `json:"action_type"`
	Note        string     `json:"note,omitempty"`
	PointsEarned int       `json:"points_earned"`
	CreatedAt   time.Time  `json:"created_at"`
}

// ActionCreateRequest represents a request to create a new action
type ActionCreateRequest struct {
	ActionTypeID string `json:"action_type_id"`
	Note         string `json:"note,omitempty"`
}

// ActionHistory represents action history for a specific date range
type ActionHistory struct {
	Date    string   `json:"date"` // YYYY-MM-DD format
	Actions []Action `json:"actions"`
	Total   int      `json:"total_points"`
}

// DefaultActionTypes provides the initial set of action types
// These can be extended or customized later
var DefaultActionTypes = []ActionType{
	{ID: "task_complete", Name: "タスク完了", Description: "タスクを完了した", Points: 10, Icon: "✅", Category: "productivity"},
	{ID: "help_colleague", Name: "同僚をサポート", Description: "同僚を助けた", Points: 15, Icon: "🤝", Category: "collaboration"},
	{ID: "meeting_lead", Name: "ミーティングをリード", Description: "ミーティングを主導した", Points: 20, Icon: "📢", Category: "leadership"},
	{ID: "code_review", Name: "コードレビュー", Description: "コードレビューを行った", Points: 10, Icon: "👀", Category: "collaboration"},
	{ID: "documentation", Name: "ドキュメント作成", Description: "ドキュメントを作成・更新した", Points: 15, Icon: "📝", Category: "productivity"},
	{ID: "learning", Name: "学習・スキルアップ", Description: "新しいことを学んだ", Points: 10, Icon: "📚", Category: "learning"},
	{ID: "bug_fix", Name: "バグ修正", Description: "バグを修正した", Points: 15, Icon: "🔧", Category: "productivity"},
	{ID: "idea_share", Name: "アイデア共有", Description: "新しいアイデアを共有した", Points: 10, Icon: "💡", Category: "collaboration"},
}

