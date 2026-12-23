package service

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"

	"github.com/QuantumNous/new-api/pkg/jsplugin"
	"github.com/QuantumNous/new-api/setting/system_setting"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestRequestPluginFetcherBlocksPrivateAllowedHostButAllowsOperatorConfigURL(t *testing.T) {
	configureSSRFTestFetchSetting(t)
	InitHttpClient()

	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"ok":true}`))
	}))
	t.Cleanup(server.Close)

	parsedServerURL, err := url.Parse(server.URL)
	require.NoError(t, err)
	system_setting.GetFetchSetting().AllowedPorts = []string{"80", "443", parsedServerURL.Port()}

	src := fmt.Sprintf(`export const meta = {
		apiVersion: 1,
		key: "test-ssrf-guard",
		name: "SSRF Guard Test",
		version: "1.0.0",
		author: { name: "Test" },
		allowedHosts: [%q, "169.254.169.254"],
		configSchema: {
			type: "object",
			properties: {
				url: { type: "string", title: "Endpoint", format: "url" }
			}
		}
	};
	export function ingress(ctx, req) { return { action: "continue" }; }`, parsedServerURL.Host)

	plugin, err := jsplugin.DefaultRegistry.Register(src, jsplugin.Options{})
	require.NoError(t, err)
	t.Cleanup(func() { _ = jsplugin.DefaultRegistry.Unregister(plugin.Meta.Key) })

	// Without operator config.url, plugin allowedHosts must be blocked by SSRF protection.
	fetcherNoConfig := RequestPluginFetcher(plugin, json.RawMessage(`{}`))
	_, err = fetcherNoConfig(context.Background(), jsplugin.FetchRequest{
		URL:    server.URL + "/secret",
		Method: http.MethodPost,
		Body:   "{}",
	})
	require.Error(t, err)
	assert.Contains(t, err.Error(), "private IP address not allowed")

	// With explicit operator config.url, the operator-configured host continues to work.
	cfg, err := json.Marshal(map[string]string{"url": server.URL + "/hook"})
	require.NoError(t, err)
	fetcherWithConfig := RequestPluginFetcher(plugin, cfg)
	resp, err := fetcherWithConfig(context.Background(), jsplugin.FetchRequest{
		URL:    server.URL + "/hook",
		Method: http.MethodPost,
		Body:   "{}",
	})
	require.NoError(t, err)
	assert.Equal(t, http.StatusOK, resp.Status)
}

func TestValidateWaffoPancakeAmountAndCurrency(t *testing.T) {
	require.NoError(t, validateWaffoPancakeAmountAndCurrency("10.00", "USD", 10.0))
	require.NoError(t, validateWaffoPancakeAmountAndCurrency("12.50", "usd", 10.0))
	require.Error(t, validateWaffoPancakeAmountAndCurrency("9.99", "USD", 10.0))
	require.Error(t, validateWaffoPancakeAmountAndCurrency("10.00", "EUR", 10.0))
	require.Error(t, validateWaffoPancakeAmountAndCurrency("", "USD", 10.0))
	require.Error(t, validateWaffoPancakeAmountAndCurrency("0", "USD", 10.0))
}
