package handler

import (
	"net/http"
	"time"

	"github.com/labstack/echo/v4"
	"github.com/work-to-gamification/backend/internal/model"
)

type ActionHandler struct{}

func NewActionHandler() *ActionHandler {
	return &ActionHandler{}
}

// List returns all available action types
func (h *ActionHandler) List(c echo.Context) error {
	return c.JSON(http.StatusOK, model.DefaultActionTypes)
}

// Create records a new action
func (h *ActionHandler) Create(c echo.Context) error {
	var req model.ActionCreateRequest
	if err := c.Bind(&req); err != nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Invalid request"})
	}

	// Find the action type
	var actionType *model.ActionType
	for _, at := range model.DefaultActionTypes {
		if at.ID == req.ActionTypeID {
			actionType = &at
			break
		}
	}

	if actionType == nil {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "Invalid action type"})
	}

	// TODO: Save to database
	action := model.Action{
		ID:           "action-" + time.Now().Format("20060102150405"),
		UserID:       "user-1", // TODO: Get from auth
		ActionType:   *actionType,
		Note:         req.Note,
		PointsEarned: actionType.Points,
		CreatedAt:    time.Now(),
	}

	return c.JSON(http.StatusCreated, action)
}

// GetHistory returns action history for the user
func (h *ActionHandler) GetHistory(c echo.Context) error {
	// TODO: Get from database with date filtering
	// For now, return mock data

	today := time.Now().Format("2006-01-02")
	yesterday := time.Now().AddDate(0, 0, -1).Format("2006-01-02")

	history := []model.ActionHistory{
		{
			Date: today,
			Actions: []model.Action{
				{
					ID:           "action-1",
					UserID:       "user-1",
					ActionType:   model.DefaultActionTypes[0], // task_complete
					PointsEarned: 10,
					CreatedAt:    time.Now().Add(-2 * time.Hour),
				},
				{
					ID:           "action-2",
					UserID:       "user-1",
					ActionType:   model.DefaultActionTypes[3], // code_review
					PointsEarned: 10,
					CreatedAt:    time.Now().Add(-1 * time.Hour),
				},
			},
			Total: 20,
		},
		{
			Date: yesterday,
			Actions: []model.Action{
				{
					ID:           "action-3",
					UserID:       "user-1",
					ActionType:   model.DefaultActionTypes[1], // help_colleague
					PointsEarned: 15,
					CreatedAt:    time.Now().AddDate(0, 0, -1),
				},
			},
			Total: 15,
		},
	}

	return c.JSON(http.StatusOK, history)
}

