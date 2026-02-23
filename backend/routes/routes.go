package routes

import (
	"natjecaj-backend/controllers"
	"natjecaj-backend/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {

	r.POST("/register", controllers.Register)
	r.POST("/login", controllers.Login)

	r.GET("/auth/aai/login", controllers.AAILogin)
	r.GET("/auth/aai/callback", controllers.AAICallback)

	// Public competition info
	r.GET("/competition/active", controllers.GetActiveCompetition)


	protected := r.Group("/")
	protected.Use(middleware.AuthMiddleware())
	{
		protected.GET("/profile", controllers.GetProfile)
		protected.PUT("/profile", controllers.UpdateProfile)
		protected.PUT("/change-password", controllers.ChangePassword)
	}
}


