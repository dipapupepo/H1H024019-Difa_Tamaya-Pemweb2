
package model

import "time"

type TokenBlacklist struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Jti       string    `gorm:"size:100;uniqueIndex;not null" json:"jti"`
	ExpiresAt time.Time `gorm:"not null" json:"kedaluwarsa_pada"`
	CreatedAt time.Time `json:"dibuat_pada"`
}
