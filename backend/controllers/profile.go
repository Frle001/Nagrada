package controllers

import (
	"net/http"
	"natjecaj-backend/config"
	"natjecaj-backend/models"

	"github.com/gin-gonic/gin"
)

func GetProfile(c *gin.Context) {

	userID := uint(c.GetFloat64("user_id"))

	var user models.User

	if err := config.DB.First(&user, userID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	response := gin.H{
		"id": user.ID,
		"email": user.Email,
		"role": user.Role,
		"profileCompleted": user.ProfileCompleted,

		"firstName": user.Ime,
		"lastName": user.Prezime,
		"oib": user.OIB,
		"dateOfBirth": user.DatumRodenja,
		"placeOfBirth": user.MjestoRodenja,
		"applicantStatus": user.StatusPrijavitelja,

		"studyProgram": user.NazivStudija,
		"academicYear": user.NastavnaGodina,
		"enrollmentYear": user.GodinaUpisa,

		"scientificTitle": user.NastavnoZvanje,
		"department": user.Zavod,
		"chair": user.Katedra,
	}

	c.JSON(http.StatusOK, response)
}

