package main

import (
	"log"
	"os"

	"natjecaj-backend/config"
	"natjecaj-backend/models"
	"natjecaj-backend/routes"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {

	err := godotenv.Load()
	if err != nil {
		log.Fatal("Error loading .env file")
	}

	config.ConnectDatabase()

	// Auto migrate
	config.DB.AutoMigrate(&models.User{})

	r := gin.Default()

	routes.SetupRoutes(r)

	port := os.Getenv("PORT")
	r.Run(":" + port)
}
