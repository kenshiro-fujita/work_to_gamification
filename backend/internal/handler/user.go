package handler

import (
	"net/http"
	"time"

	"github.com/labstack/echo/v4"
	"github.com/work-to-gamification/backend/internal/model"
)

type UserHandler struct{}

func NewUserHandler() *UserHandler {
	return &UserHandler{}
}

// GetMe returns the current user's information
func (h *UserHandler) GetMe(c echo.Context) error {
	// TODO: Get user from JWT token / session
	// For now, return mock data
	user := model.User{
		ID:        "user-1",
		Email:     "demo@example.com",
		Name:      "デモユーザー",
		AvatarID:  "avatar-1",
		Points:    150,
		Level:     3,
		CreatedAt: time.Now().AddDate(0, -1, 0),
		UpdatedAt: time.Now(),
	}

	return c.JSON(http.StatusOK, user)
}

// UpdateMe updates the current user's information
func (h *UserHandler) UpdateMe(c echo.Context) error {
	var req model.UserUpdateRequest
	if err := c.Bind(&req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Invalid request"})
	}

	// TODO: Update user in database
	user := model.User{
		ID:        "user-1",
		Email:     "demo@example.com",
		Name:      req.Name,
		AvatarID:  "avatar-1",
		Points:    150,
		Level:     3,
		CreatedAt: time.Now().AddDate(0, -1, 0),
		UpdatedAt: time.Now(),
	}

	return c.JSON(http.StatusOK, user)
}

