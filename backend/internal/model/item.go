package model

// ItemSlot represents the slot type for an item
type ItemSlot string

const (
	SlotHair       ItemSlot = "hair"
	SlotFace       ItemSlot = "face"
	SlotTop        ItemSlot = "top"
	SlotBottom     ItemSlot = "bottom"
	SlotShoes      ItemSlot = "shoes"
	SlotAccessory  ItemSlot = "accessory"
	SlotBackground ItemSlot = "background"
)

// ItemRarity represents how rare an item is
type ItemRarity string

const (
	RarityCommon    ItemRarity = "common"
	RarityUncommon  ItemRarity = "uncommon"
	RarityRare      ItemRarity = "rare"
	RarityEpic      ItemRarity = "epic"
	RarityLegendary ItemRarity = "legendary"
)

// Item represents an avatar item (clothing, accessory, etc.)
type Item struct {
	ID              string     `json:"id"`
	Name            string     `json:"name"`
	Description     string     `json:"description"`
	Slot            ItemSlot   `json:"slot"`
	Rarity          ItemRarity `json:"rarity"`
	PointsRequired  int        `json:"points_required"`
	ImageURL        string     `json:"image_url"`
}

// UserItem represents an item owned by a user
type UserItem struct {
	UserID     string `json:"user_id"`
	ItemID     string `json:"item_id"`
	UnlockedAt string `json:"unlocked_at"`
}

// DefaultItems provides the initial set of items available
var DefaultItems = []Item{
	// Hair styles
	{ID: "hair_default", Name: "デフォルトヘア", Slot: SlotHair, Rarity: RarityCommon, PointsRequired: 0, ImageURL: "/items/hair/default.svg"},
	{ID: "hair_short", Name: "ショートヘア", Slot: SlotHair, Rarity: RarityCommon, PointsRequired: 50, ImageURL: "/items/hair/short.svg"},
	{ID: "hair_long", Name: "ロングヘア", Slot: SlotHair, Rarity: RarityUncommon, PointsRequired: 100, ImageURL: "/items/hair/long.svg"},
	{ID: "hair_punk", Name: "パンクヘア", Slot: SlotHair, Rarity: RarityRare, PointsRequired: 200, ImageURL: "/items/hair/punk.svg"},

	// Tops
	{ID: "top_tshirt", Name: "Tシャツ", Slot: SlotTop, Rarity: RarityCommon, PointsRequired: 0, ImageURL: "/items/top/tshirt.svg"},
	{ID: "top_hoodie", Name: "パーカー", Slot: SlotTop, Rarity: RarityCommon, PointsRequired: 50, ImageURL: "/items/top/hoodie.svg"},
	{ID: "top_suit", Name: "スーツ", Slot: SlotTop, Rarity: RarityUncommon, PointsRequired: 150, ImageURL: "/items/top/suit.svg"},
	{ID: "top_kimono", Name: "着物", Slot: SlotTop, Rarity: RarityRare, PointsRequired: 300, ImageURL: "/items/top/kimono.svg"},

	// Bottoms
	{ID: "bottom_jeans", Name: "ジーンズ", Slot: SlotBottom, Rarity: RarityCommon, PointsRequired: 0, ImageURL: "/items/bottom/jeans.svg"},
	{ID: "bottom_shorts", Name: "ショートパンツ", Slot: SlotBottom, Rarity: RarityCommon, PointsRequired: 50, ImageURL: "/items/bottom/shorts.svg"},
	{ID: "bottom_skirt", Name: "スカート", Slot: SlotBottom, Rarity: RarityUncommon, PointsRequired: 100, ImageURL: "/items/bottom/skirt.svg"},

	// Accessories
	{ID: "acc_glasses", Name: "メガネ", Slot: SlotAccessory, Rarity: RarityCommon, PointsRequired: 30, ImageURL: "/items/accessory/glasses.svg"},
	{ID: "acc_headphones", Name: "ヘッドフォン", Slot: SlotAccessory, Rarity: RarityUncommon, PointsRequired: 80, ImageURL: "/items/accessory/headphones.svg"},
	{ID: "acc_crown", Name: "王冠", Slot: SlotAccessory, Rarity: RarityLegendary, PointsRequired: 500, ImageURL: "/items/accessory/crown.svg"},

	// Backgrounds
	{ID: "bg_office", Name: "オフィス", Slot: SlotBackground, Rarity: RarityCommon, PointsRequired: 0, ImageURL: "/items/background/office.svg"},
	{ID: "bg_nature", Name: "自然", Slot: SlotBackground, Rarity: RarityUncommon, PointsRequired: 100, ImageURL: "/items/background/nature.svg"},
	{ID: "bg_space", Name: "宇宙", Slot: SlotBackground, Rarity: RarityRare, PointsRequired: 250, ImageURL: "/items/background/space.svg"},
	{ID: "bg_castle", Name: "城", Slot: SlotBackground, Rarity: RarityEpic, PointsRequired: 400, ImageURL: "/items/background/castle.svg"},
}

