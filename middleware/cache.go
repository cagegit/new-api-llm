package middleware

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func Cache() func(c *gin.Context) {
	return func(c *gin.Context) {
		p := c.Request.URL.Path
		switch {
		case p == "/" || strings.HasSuffix(p, "/index.html"):
			c.Header("Cache-Control", "no-cache")
		case strings.HasPrefix(p, "/static/"):
			c.Header("Cache-Control", "public, max-age=31536000, immutable")
		case strings.HasPrefix(p, "/visuals/") || p == "/hardcore-mark.svg" || p == "/hardcore-mark.png" || p == "/favicon.ico":
			c.Header("Cache-Control", "public, max-age=604800, stale-while-revalidate=86400")
		default:
			c.Header("Cache-Control", "max-age=604800") // one week
		}
		c.Header("Cache-Version", "b688f2fb5be447c25e5aa3bd063087a83db32a288bf6a4f35f2d8db310e40b14")
		c.Next()
	}
}
