package models

import (
	"time"

	"gorm.io/gorm"
)

type User struct {
	ID        uint           `gorm:"primaryKey"`
	Email     string         `gorm:"uniqueIndex;not null"`

	// password should be nullable (AAI users won't have it)
	Password  *string        

	Role      string         `gorm:"type:varchar(20);not null"`

	// Profile fields
	Ime               string
	Prezime           string
	OIB               string
	DatumRodenja      *time.Time
	MjestoRodenja     string
	StatusPrijavitelja string  `gorm:"type:varchar(20)"` // student, nastavnik, suradnik

	// Student fields
	NazivStudija      string
	NastavnaGodina    string
	GodinaUpisa       string

	// Nastavnik / Suradnik
	NastavnoZvanje    string
	Zavod             string
	Katedra           string

	ProfileCompleted  bool `gorm:"default:false"`

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}
