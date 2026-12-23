package controller

import (
	"testing"

	"github.com/QuantumNous/new-api/setting"
	"github.com/stretchr/testify/assert"
)

func TestEpayAmountMatches(t *testing.T) {
	assert.True(t, epayAmountMatches("10.00", 10))
	assert.True(t, epayAmountMatches("9.99", 9.99))
	assert.False(t, epayAmountMatches("0.01", 10))
	assert.False(t, epayAmountMatches("9.98", 9.99))
	assert.False(t, epayAmountMatches("", 10))
	assert.False(t, epayAmountMatches("0", 10))
	assert.False(t, epayAmountMatches("-10", 10))
	assert.False(t, epayAmountMatches("abc", 10))
}

func TestVerifyCreemSignatureRejectsEmptySecretEvenInTestMode(t *testing.T) {
	prevTestMode := setting.CreemTestMode
	setting.CreemTestMode = true
	t.Cleanup(func() { setting.CreemTestMode = prevTestMode })

	assert.False(t, verifyCreemSignature(`{"id":"evt_1"}`, "sig", ""))
}

func TestCreemOrderAmountValid(t *testing.T) {
	assert.True(t, creemOrderAmountValid(999, 999, "USD", 9.99, "USD"))
	// Tax-inclusive payment where AmountPaid > SubTotal == expected price
	assert.True(t, creemOrderAmountValid(1100, 999, "USD", 9.99, "USD"))
	// Underpayment or 100% discount
	assert.False(t, creemOrderAmountValid(0, 0, "USD", 9.99, "USD"))
	assert.False(t, creemOrderAmountValid(500, 500, "USD", 9.99, "USD"))
	assert.False(t, creemOrderAmountValid(999, 500, "USD", 9.99, "USD"))
	// Currency mismatch
	assert.False(t, creemOrderAmountValid(999, 999, "EUR", 9.99, "USD"))
}

func TestWaffoOrderAmountMatches(t *testing.T) {
	assert.True(t, waffoOrderAmountMatches("10.00", "USD", 10.0, "USD"))
	assert.True(t, waffoOrderAmountMatches("10.00", "usd", 10.0, "USD"))
	assert.True(t, waffoOrderAmountMatches("1000", "JPY", 1000.0, "JPY"))
	assert.False(t, waffoOrderAmountMatches("9.99", "USD", 10.0, "USD"))
	assert.False(t, waffoOrderAmountMatches("10.00", "EUR", 10.0, "USD"))
	assert.False(t, waffoOrderAmountMatches("", "USD", 10.0, "USD"))
	assert.False(t, waffoOrderAmountMatches("0", "USD", 10.0, "USD"))
	assert.False(t, waffoOrderAmountMatches("invalid", "USD", 10.0, "USD"))
}
