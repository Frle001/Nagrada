package main

import (
	"log"
	"os"

	"natjecaj-backend/config"
	"natjecaj-backend/models"
	"natjecaj-backend/routes"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"github.com/gin-contrib/cors"

)

func main() {

	err := godotenv.Load()
	if err != nil {
		log.Fatal("Error loading .env file")
	}

	config.ConnectDatabase()
	config.SetupOAuth()


	// Auto migrate
	config.DB.AutoMigrate(
		&models.User{},
		&models.Competition{},
	)


	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))


	routes.SetupRoutes(r)

	port := os.Getenv("PORT")
	r.Run(":" + port)
}
