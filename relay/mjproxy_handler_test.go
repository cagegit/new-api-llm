package relay

import (
	"net/http/httptest"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestSetMidjourneyImageResponseHeaders(t *testing.T) {
	tests := []struct {
		name               string
		upstreamType       string
		expectedType       string
		expectedAttachment bool
	}{
		{
			name:         "empty defaults to jpeg",
			upstreamType: "",
			expectedType: "image/jpeg",
		},
		{
			name:         "png preserved inline",
			upstreamType: "image/png; charset=binary",
			expectedType: "image/png",
		},
		{
			name:         "webp preserved inline",
			upstreamType: "image/webp",
			expectedType: "image/webp",
		},
		{
			name:               "html downgraded to attachment",
			upstreamType:       "text/html; charset=utf-8",
			expectedType:       "application/octet-stream",
			expectedAttachment: true,
		},
		{
			name:               "svg downgraded to attachment",
			upstreamType:       "image/svg+xml",
			expectedType:       "application/octet-stream",
			expectedAttachment: true,
		},
		{
			name:               "malformed mime downgraded to attachment",
			upstreamType:       "invalid/mime; =",
			expectedType:       "application/octet-stream",
			expectedAttachment: true,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			recorder := httptest.NewRecorder()
			setMidjourneyImageResponseHeaders(recorder.Header(), tc.upstreamType)
			assert.Equal(t, tc.expectedType, recorder.Header().Get("Content-Type"))
			assert.Equal(t, "sandbox; default-src 'none'", recorder.Header().Get("Content-Security-Policy"))
			assert.Equal(t, "nosniff", recorder.Header().Get("X-Content-Type-Options"))
			assert.Equal(t, "no-referrer", recorder.Header().Get("Referrer-Policy"))
			assert.Equal(t, "private, no-store", recorder.Header().Get("Cache-Control"))
			if tc.expectedAttachment {
				assert.Equal(t, "attachment", recorder.Header().Get("Content-Disposition"))
			} else {
				assert.Empty(t, recorder.Header().Get("Content-Disposition"))
			}
		})
	}
}
