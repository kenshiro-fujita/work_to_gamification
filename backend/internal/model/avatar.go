package model

// Avatar represents a user's avatar
type Avatar struct {
	ID            string        `json:"id"`
	UserID        string        `json:"user_id"`
	EquippedItems EquippedItems `json:"equipped_items"`
	FaceFeatures  FaceFeatures  `json:"face_features"`
}

// FaceFeatures represents customizable face parts (selected at creation, can be changed)
type FaceFeatures struct {
	FaceShape string `json:"face_shape"` // 輪郭
	Eyes      string `json:"eyes"`       // 目
	Ears      string `json:"ears"`       // 耳
	Nose      string `json:"nose"`       // 鼻
	Lips      string `json:"lips"`       // 唇
	Chin      string `json:"chin"`       // 顎の形
	Beard     string `json:"beard"`      // 顎髭
}

// EquippedItems represents items currently equipped on the avatar
type EquippedItems struct {
	Hair       string `json:"hair,omitempty"`
	Top        string `json:"top,omitempty"`
	Bottom     string `json:"bottom,omitempty"`
	Shoes      string `json:"shoes,omitempty"`
	Accessory  string `json:"accessory,omitempty"`
	Background string `json:"background,omitempty"`
}

// EquipRequest represents a request to equip an item
type EquipRequest struct {
	ItemID string `json:"item_id"`
	Slot   string `json:"slot"`
}

// UpdateFaceFeaturesRequest represents a request to update face features
type UpdateFaceFeaturesRequest struct {
	FaceFeatures FaceFeatures `json:"face_features"`
}

// FaceFeatureOption represents an option for a face feature
type FaceFeatureOption struct {
	ID   string `json:"id"`
	Name string `json:"name"`
}

// DefaultFaceFeatureOptions provides available options for each face feature
var DefaultFaceFeatureOptions = map[string][]FaceFeatureOption{
	"face_shape": {
		{ID: "face_oval", Name: "卵型"},
		{ID: "face_round", Name: "丸顔"},
		{ID: "face_square", Name: "四角"},
		{ID: "face_heart", Name: "ハート型"},
		{ID: "face_long", Name: "面長"},
	},
	"eyes": {
		{ID: "eyes_normal", Name: "ノーマル"},
		{ID: "eyes_big", Name: "大きい目"},
		{ID: "eyes_small", Name: "小さい目"},
		{ID: "eyes_cat", Name: "猫目"},
		{ID: "eyes_droopy", Name: "たれ目"},
		{ID: "eyes_sharp", Name: "切れ長"},
	},
	"ears": {
		{ID: "ears_normal", Name: "ノーマル"},
		{ID: "ears_small", Name: "小さい"},
		{ID: "ears_big", Name: "大きい"},
		{ID: "ears_pointed", Name: "エルフ耳"},
	},
	"nose": {
		{ID: "nose_normal", Name: "ノーマル"},
		{ID: "nose_small", Name: "小さい"},
		{ID: "nose_big", Name: "大きい"},
		{ID: "nose_pointed", Name: "高い鼻"},
		{ID: "nose_flat", Name: "低い鼻"},
	},
	"lips": {
		{ID: "lips_normal", Name: "ノーマル"},
		{ID: "lips_thin", Name: "薄い"},
		{ID: "lips_thick", Name: "厚い"},
		{ID: "lips_smile", Name: "笑顔"},
		{ID: "lips_serious", Name: "真顔"},
	},
	"chin": {
		{ID: "chin_normal", Name: "ノーマル"},
		{ID: "chin_pointed", Name: "尖った顎"},
		{ID: "chin_round", Name: "丸い顎"},
		{ID: "chin_square", Name: "四角い顎"},
	},
	"beard": {
		{ID: "beard_none", Name: "なし"},
		{ID: "beard_stubble", Name: "無精髭"},
		{ID: "beard_goatee", Name: "ヤギ髭"},
		{ID: "beard_full", Name: "フル髭"},
		{ID: "beard_mustache", Name: "口髭"},
	},
	"hair": {
		{ID: "hair_default", Name: "デフォルト"},
		{ID: "hair_short", Name: "ショート"},
		{ID: "hair_long", Name: "ロング"},
		{ID: "hair_punk", Name: "パンク"},
		{ID: "hair_bald", Name: "スキンヘッド"},
		{ID: "hair_curly", Name: "カーリー"},
		{ID: "hair_ponytail", Name: "ポニーテール"},
	},
}
