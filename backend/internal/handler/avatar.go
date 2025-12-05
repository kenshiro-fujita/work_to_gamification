package handler

import (
	"net/http"
	"sync"

	"github.com/labstack/echo/v4"
	"github.com/work-to-gamification/backend/internal/model"
)

// In-memory storage for avatar (temporary until database is implemented)
var (
	avatarStore = model.Avatar{
		ID:     "avatar-1",
		UserID: "user-1",
		EquippedItems: model.EquippedItems{
			Hair:       "hair_default",
			Top:        "top_tshirt",
			Bottom:     "bottom_jeans",
			Background: "bg_office",
		},
		FaceFeatures: model.FaceFeatures{
			FaceShape: "face_oval",
			Eyes:      "eyes_normal",
			Ears:      "ears_normal",
			Nose:      "nose_normal",
			Lips:      "lips_smile",
			Chin:      "chin_normal",
			Beard:     "beard_none",
		},
	}
	avatarMutex sync.RWMutex
)

type AvatarHandler struct{}

func NewAvatarHandler() *AvatarHandler {
	return &AvatarHandler{}
}

// Get returns the current user's avatar
func (h *AvatarHandler) Get(c echo.Context) error {
	avatarMutex.RLock()
	defer avatarMutex.RUnlock()
	return c.JSON(http.StatusOK, avatarStore)
}

// Equip equips an item to the avatar
func (h *AvatarHandler) Equip(c echo.Context) error {
	var req model.EquipRequest
	if err := c.Bind(&req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Invalid request"})
	}

	avatarMutex.Lock()
	defer avatarMutex.Unlock()

	// Apply the equipped item based on slot
	switch req.Slot {
	case "hair":
		avatarStore.EquippedItems.Hair = req.ItemID
	case "top":
		avatarStore.EquippedItems.Top = req.ItemID
	case "bottom":
		avatarStore.EquippedItems.Bottom = req.ItemID
	case "shoes":
		avatarStore.EquippedItems.Shoes = req.ItemID
	case "accessory":
		avatarStore.EquippedItems.Accessory = req.ItemID
	case "background":
		avatarStore.EquippedItems.Background = req.ItemID
	default:
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Invalid slot"})
	}

	return c.JSON(http.StatusOK, avatarStore)
}

// GetFaceOptions returns all available face feature options
func (h *AvatarHandler) GetFaceOptions(c echo.Context) error {
	return c.JSON(http.StatusOK, model.DefaultFaceFeatureOptions)
}

// UpdateFaceFeaturesRequest with hair
type UpdateAvatarRequest struct {
	FaceFeatures model.FaceFeatures `json:"face_features"`
	Hair         string             `json:"hair,omitempty"`
}

// UpdateFaceFeatures updates the avatar's face features
func (h *AvatarHandler) UpdateFaceFeatures(c echo.Context) error {
	var req UpdateAvatarRequest
	if err := c.Bind(&req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Invalid request"})
	}

	avatarMutex.Lock()
	defer avatarMutex.Unlock()

	// Update face features
	avatarStore.FaceFeatures = req.FaceFeatures

	// Update hair if provided
	if req.Hair != "" {
		avatarStore.EquippedItems.Hair = req.Hair
	}

	return c.JSON(http.StatusOK, avatarStore)
}
