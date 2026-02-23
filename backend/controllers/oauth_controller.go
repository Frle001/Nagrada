package controllers

import (
	"context"
	"os"
	"net/http"
	"strings"

	"natjecaj-backend/config"
	"natjecaj-backend/models"
	"natjecaj-backend/utils"

	"golang.org/x/oauth2"

	"github.com/gin-gonic/gin"
)

func AAILogin(c *gin.Context) {

	url := config.OAuthConfig.AuthCodeURL("state-token", oauth2.AccessTypeOffline)
	c.Redirect(http.StatusTemporaryRedirect, url)
}

func AAICallback(c *gin.Context) {

	code := c.Query("code")
	ctx := context.Background()

	token, err := config.OAuthConfig.Exchange(ctx, code)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Token exchange failed"})
		return
	}

	rawIDToken, ok := token.Extra("id_token").(string)
	if !ok {
		c.JSON(http.StatusBadRequest, gin.H{"error": "No id_token found"})
		return
	}

	idToken, err := config.OIDCVerifier.Verify(ctx, rawIDToken)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID token"})
		return
	}

	var claims struct {
		Email string `json:"email"`
	}

	if err := idToken.Claims(&claims); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Failed to parse claims"})
		return
	}

	// 🔒 Restrict to @ptfos.hr
	if !strings.HasSuffix(claims.Email, "@ptfos.hr") {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized domain"})
		return
	}

	// Find or create user
	var user models.User
	result := config.DB.Where("email = ?", claims.Email).First(&user)

	if result.Error != nil {
		user = models.User{
			Email: claims.Email,
			Role:  "student", // default role
		}
		config.DB.Create(&user)
	}

	jwtToken, _ := utils.GenerateJWT(int(user.ID), user.Role, user.ProfileCompleted)

	// Redirect back to frontend with token
	redirectURL := os.Getenv("FRONTEND_URL") + "/oauth-success?token=" + jwtToken
	c.Redirect(http.StatusTemporaryRedirect, redirectURL)
}

