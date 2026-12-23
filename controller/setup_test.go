package controller

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"sync"
	"testing"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/constant"
	"github.com/QuantumNous/new-api/model"
	"github.com/QuantumNous/new-api/setting/operation_setting"
	"github.com/gin-gonic/gin"
	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/gorm"
)

func setupTestDBForSetup(t *testing.T) *gorm.DB {
	t.Helper()
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	require.NoError(t, err)
	sqlDB, err := db.DB()
	require.NoError(t, err)
	sqlDB.SetMaxOpenConns(1)
	t.Cleanup(func() { _ = sqlDB.Close() })
	require.NoError(t, db.AutoMigrate(&model.User{}, &model.Setup{}, &model.Option{}))

	prevDB := model.DB
	prevSetup := constant.Setup
	prevSelfUse := operation_setting.SelfUseModeEnabled
	prevDemo := operation_setting.DemoSiteEnabled
	prevOptionMap := common.OptionMap
	model.DB = db
	constant.Setup = false
	operation_setting.SelfUseModeEnabled = false
	operation_setting.DemoSiteEnabled = false
	common.OptionMapRWMutex.Lock()
	common.OptionMap = map[string]string{}
	common.OptionMapRWMutex.Unlock()
	t.Cleanup(func() {
		model.DB = prevDB
		constant.Setup = prevSetup
		operation_setting.SelfUseModeEnabled = prevSelfUse
		operation_setting.DemoSiteEnabled = prevDemo
		common.OptionMapRWMutex.Lock()
		common.OptionMap = prevOptionMap
		common.OptionMapRWMutex.Unlock()
	})
	return db
}

func doPostSetup(req SetupRequest, setupToken string) *httptest.ResponseRecorder {
	body, _ := json.Marshal(req)
	w := httptest.NewRecorder()
	c, _ := gin.CreateTestContext(w)
	c.Request = httptest.NewRequest(http.MethodPost, "/api/setup", bytes.NewReader(body))
	c.Request.Header.Set("Content-Type", "application/json")
	if setupToken != "" {
		c.Request.Header.Set("X-Setup-Token", setupToken)
	}
	PostSetup(c)
	return w
}

func TestPostSetupRejectsWhenDBAlreadyInitializedDespiteStaleFlag(t *testing.T) {
	gin.SetMode(gin.TestMode)
	db := setupTestDBForSetup(t)
	require.NoError(t, db.Create(&model.Setup{Version: "v1.0.0", InitializedAt: 1}).Error)

	// Simulate a peer node whose in-memory constant.Setup is still false.
	constant.Setup = false
	operation_setting.SelfUseModeEnabled = false
	operation_setting.DemoSiteEnabled = false

	w := doPostSetup(SetupRequest{
		SelfUseModeEnabled: true,
		DemoSiteEnabled:    true,
	}, "")

	assert.Contains(t, w.Body.String(), `"success":false`)
	assert.True(t, constant.Setup)
	assert.False(t, operation_setting.SelfUseModeEnabled)
	assert.False(t, operation_setting.DemoSiteEnabled)
}

func TestPostSetupConcurrentCallsCreateSingleRoot(t *testing.T) {
	gin.SetMode(gin.TestMode)
	db := setupTestDBForSetup(t)
	t.Setenv("SETUP_TOKEN", "")

	var wg sync.WaitGroup
	for _, username := range []string{"rootone", "roottwo"} {
		wg.Add(1)
		go func(u string) {
			defer wg.Done()
			doPostSetup(SetupRequest{
				Username:        u,
				Password:        "StrongPass!123",
				ConfirmPassword: "StrongPass!123",
			}, "")
		}(username)
	}
	wg.Wait()

	var rootCount int64
	require.NoError(t, db.Model(&model.User{}).Where("role = ?", common.RoleRootUser).Count(&rootCount).Error)
	assert.Equal(t, int64(1), rootCount)
	var setupCount int64
	require.NoError(t, db.Model(&model.Setup{}).Count(&setupCount).Error)
	assert.Equal(t, int64(1), setupCount)
}

func TestPostSetupEnforcesSetupTokenWhenConfigured(t *testing.T) {
	gin.SetMode(gin.TestMode)
	db := setupTestDBForSetup(t)
	t.Setenv("SETUP_TOKEN", "secret-bootstrap-token")

	wBad := doPostSetup(SetupRequest{
		Username:        "rootone",
		Password:        "StrongPass!123",
		ConfirmPassword: "StrongPass!123",
	}, "wrong-token")
	assert.Contains(t, wBad.Body.String(), `"success":false`)

	var rootCount int64
	require.NoError(t, db.Model(&model.User{}).Where("role = ?", common.RoleRootUser).Count(&rootCount).Error)
	assert.Zero(t, rootCount)

	wGood := doPostSetup(SetupRequest{
		Username:        "rootone",
		Password:        "StrongPass!123",
		ConfirmPassword: "StrongPass!123",
	}, "secret-bootstrap-token")
	assert.Contains(t, wGood.Body.String(), `"success":true`)
	require.NoError(t, db.Model(&model.User{}).Where("role = ?", common.RoleRootUser).Count(&rootCount).Error)
	assert.Equal(t, int64(1), rootCount)
}
