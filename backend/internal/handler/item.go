package handler

import (
	"net/http"

	"github.com/labstack/echo/v4"
	"github.com/work-to-gamification/backend/internal/model"
)

type ItemHandler struct{}

func NewItemHandler() *ItemHandler {
	return &ItemHandler{}
}

// List returns all available items
func (h *ItemHandler) List(c echo.Context) error {
	return c.JSON(http.StatusOK, model.DefaultItems)
}

// GetUnlocked returns items unlocked by the current user
func (h *ItemHandler) GetUnlocked(c echo.Context) error {
	// TODO: Get from database based on user's points
	// For now, return items that require <= 150 points (mock user has 150 points)

	userPoints := 150 // TODO: Get from user session
	unlockedItems := []model.Item{}

	for _, item := range model.DefaultItems {
		if item.PointsRequired <= userPoints {
			unlockedItems = append(unlockedItems, item)
		}
	}

	return c.JSON(http.StatusOK, unlockedItems)
}

