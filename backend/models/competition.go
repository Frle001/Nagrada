package models

import "time"

type Competition struct {
	ID        uint      `gorm:"primaryKey"`
	Year      int       `gorm:"not null"`
	StartDate time.Time `gorm:"not null"`
	EndDate   time.Time `gorm:"not null"`
	IsActive  bool      `gorm:"default:false"`
	CreatedAt time.Time
	UpdatedAt time.Time
}