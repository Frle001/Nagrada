package controllers

import (
	"net/http"
	"natjecaj-backend/config"
	"natjecaj-backend/models"

	"github.com/gin-gonic/gin"
)

func GetActiveCompetition(c *gin.Context) {
	var competition models.Competition

	err := config.DB.
		Where("is_active = ?", true).
		First(&competition).Error

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"message": "No active competition",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"id":        competition.ID,
		"year":      competition.Year,
		"startDate": competition.StartDate,
		"endDate":   competition.EndDate,
	})
}