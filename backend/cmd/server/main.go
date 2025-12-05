package main

import (
	"log"
	"net/http"

	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"
	"github.com/work-to-gamification/backend/internal/handler"
)

func main() {
	e := echo.New()

	// Middleware
	e.Use(middleware.Logger())
	e.Use(middleware.Recover())
	e.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins: []string{"http://localhost:5173"},
		AllowMethods: []string{http.MethodGet, http.MethodPost, http.MethodPut, http.MethodDelete},
		AllowHeaders: []string{echo.HeaderOrigin, echo.HeaderContentType, echo.HeaderAccept, echo.HeaderAuthorization},
	}))

	// Health check
	e.GET("/health", func(c echo.Context) error {
		return c.JSON(http.StatusOK, map[string]string{"status": "ok"})
	})

	// API routes
	api := e.Group("/api/v1")

	// User routes
	userHandler := handler.NewUserHandler()
	api.GET("/users/me", userHandler.GetMe)
	api.PUT("/users/me", userHandler.UpdateMe)

	// Action routes
	actionHandler := handler.NewActionHandler()
	api.GET("/actions", actionHandler.List)
	api.POST("/actions", actionHandler.Create)
	api.GET("/actions/history", actionHandler.GetHistory)

	// Avatar routes
	avatarHandler := handler.NewAvatarHandler()
	api.GET("/avatar", avatarHandler.Get)
	api.PUT("/avatar/equip", avatarHandler.Equip)
	api.GET("/avatar/face-options", avatarHandler.GetFaceOptions)
	api.PUT("/avatar/face-features", avatarHandler.UpdateFaceFeatures)

	// Item routes
	itemHandler := handler.NewItemHandler()
	api.GET("/items", itemHandler.List)
	api.GET("/items/unlocked", itemHandler.GetUnlocked)

	log.Println("Server starting on :8080")
	e.Logger.Fatal(e.Start(":8080"))
}
