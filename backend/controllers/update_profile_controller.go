package controllers

import (
	"net/http"
	"time"
	"natjecaj-backend/config"
	"natjecaj-backend/models"

	"github.com/gin-gonic/gin"
)

type UpdateProfileInput struct {
	FirstName        string `json:"firstName" binding:"required"`
	LastName         string `json:"lastName" binding:"required"`
	OIB              string `json:"oib" binding:"required,len=11"`
	DateOfBirth      string `json:"dateOfBirth" binding:"required"`
	PlaceOfBirth     string `json:"placeOfBirth" binding:"required"`
	ApplicantStatus  string `json:"applicantStatus" binding:"required,oneof=student nastavnik suradnik"`

	// Student
	StudyProgram   string `json:"studyProgram"`
	AcademicYear   string `json:"academicYear"`
	EnrollmentYear string `json:"enrollmentYear"`

	// Nastavnik/Suradnik
	ScientificTitle string `json:"scientificTitle"`
	Department      string `json:"department"`
	Chair           string `json:"chair"`
}

func UpdateProfile(c *gin.Context) {

	userID := uint(c.GetFloat64("user_id"))

	var input UpdateProfileInput

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Extra validation
	if input.ApplicantStatus == "nastavnik" || input.ApplicantStatus == "suradnik" {
		if input.ScientificTitle == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Scientific title is required"})
			return
		}
	}


	var user models.User
	if err := config.DB.First(&user, userID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	datum, err := time.Parse("2006-01-02", input.DateOfBirth)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid date format"})
		return
	}

	user.Ime = input.FirstName
	user.Prezime = input.LastName
	user.OIB = input.OIB
	user.DatumRodenja = &datum
	user.MjestoRodenja = input.PlaceOfBirth
	user.StatusPrijavitelja = input.ApplicantStatus

	user.NazivStudija = input.StudyProgram
	user.NastavnaGodina = input.AcademicYear
	user.GodinaUpisa = input.EnrollmentYear

	user.NastavnoZvanje = input.ScientificTitle
	user.Zavod = input.Department
	user.Katedra = input.Chair

	user.ProfileCompleted = true


	config.DB.Save(&user)

	c.JSON(http.StatusOK, gin.H{"message": "Profile updated"})
}
