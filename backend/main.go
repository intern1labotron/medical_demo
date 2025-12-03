package main

import (
	"net/http"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type Equipment struct {
	ID     uint   `json:"id" gorm:"primaryKey"`
	Name   string `json:"name"`
	Status string `json:"status"`
}

func main() {
	dsn := "host=db user=postgres password=password dbname=medical port=5432 sslmode=disable"
	var db *gorm.DB
	var err error

	for i := 0; i < 10; i++ {
		db, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
		if err == nil {
			break
		}
		time.Sleep(2 * time.Second)
	}

	db.AutoMigrate(&Equipment{})

	r := gin.Default()
	r.Use(cors.Default())

	r.GET("/equipments", func(c *gin.Context) {
		var items []Equipment
		db.Find(&items)
		c.JSON(http.StatusOK, items)
	})

	r.POST("/equipments", func(c *gin.Context) {
		var item Equipment
		if err := c.ShouldBindJSON(&item); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}
		item.Status = "Available"
		db.Create(&item)
		c.JSON(http.StatusOK, item)
	})
	r.Run(":8080")
}
