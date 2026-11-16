package handler

import (
	"regexp"

	"github.com/go-playground/validator/v10"
)

var validasiNIM = regexp.MustCompile(`^H[0-9]+$`)

func ValidasiNIM(fl validator.FieldLevel) bool {
	return validasiNIM.MatchString(fl.Field().String())
}
