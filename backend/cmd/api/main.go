package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"localloop/backend/internal/config"
	"localloop/backend/internal/db"

	_ "localloop/backend/docs"

	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/joho/godotenv"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
)

type healthResponse struct {
	Status   string `json:"status" example:"ok"`
	Database string `json:"database" example:"up"`
}

// healthHandler godoc
// @Summary      Check API and database health
// @Description  Returns the status of the API server and PostgreSQL connection.
// @Tags         health
// @Produce      json
// @Success      200  {object}  healthResponse
// @Failure      503  {object}  healthResponse
// @Router       /health [get]
func healthHandler(pool *pgxpool.Pool, timeout time.Duration) gin.HandlerFunc {
	return func(c *gin.Context) {
		pingCtx, pingCancel := context.WithTimeout(c.Request.Context(), timeout)
		defer pingCancel()

		if err := pool.Ping(pingCtx); err != nil {
			c.JSON(http.StatusServiceUnavailable, healthResponse{
				Status:   "error",
				Database: "down",
			})
			return
		}

		c.JSON(http.StatusOK, healthResponse{
			Status:   "ok",
			Database: "up",
		})
	}
}

//go:generate swag init -g main.go -d .,../../internal -o ../../docs

// @title        LocalLoop API
// @version      1.0
// @description  REST API for LocalLoop — local event discovery and free RSVP platform.
// @BasePath     /
// @schemes      http https
func main() {
	// Load whichever local env file exists. Existing process variables take precedence.
	_ = godotenv.Load(".env", "backend/.env")

	cfg, err := config.Load()
	if err != nil {
		log.Fatal(err)
	}

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	pool, err := db.ConnectWithConfig(ctx, cfg.DatabaseURL, db.PoolConfig{
		MaxConns:        cfg.DatabaseMaxConns,
		MinConns:        cfg.DatabaseMinConns,
		MaxConnLifetime: cfg.DatabaseMaxConnLife,
		MaxConnIdleTime: cfg.DatabaseMaxConnIdle,
	})
	cancel()
	if err != nil {
		log.Fatalf("database: %v", err)
	}
	defer pool.Close()

	r := gin.Default()
	r.GET("/health", healthHandler(pool, cfg.DatabaseHealthTimeout))
	r.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))

	srv := &http.Server{
		Addr:    ":" + cfg.Port,
		Handler: r,
	}

	go func() {
		log.Printf("listening on %s", srv.Addr)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("server: %v", err)
		}
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	shutdownCtx, shutdownCancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer shutdownCancel()
	if err := srv.Shutdown(shutdownCtx); err != nil {
		log.Fatalf("shutdown: %v", err)
	}
}
