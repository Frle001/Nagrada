package utils

import (
	"os"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

func GenerateJWT(userID int, role string, profileCompleted bool) (string, error) {

	claims := jwt.MapClaims{
		"user_id": userID,
		"role":    role,
		"profile_completed": profileCompleted,
		"exp":     time.Now().Add(time.Hour * 24).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	return token.SignedString([]byte(os.Getenv("JWT_SECRET")))
}
