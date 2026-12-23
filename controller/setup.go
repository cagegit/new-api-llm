package controller

import (
	"crypto/subtle"
	"errors"
	"os"
	"sync"
	"time"

	"github.com/QuantumNous/new-api/common"
	"github.com/QuantumNous/new-api/constant"
	"github.com/QuantumNous/new-api/model"
	"github.com/QuantumNous/new-api/setting/operation_setting"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

var (
	setupMu                     sync.Mutex
	errSystemAlreadyInitialized = errors.New("system already initialized")
)

type Setup struct {
	Status       bool   `json:"status"`
	RootInit     bool   `json:"root_init"`
	DatabaseType string `json:"database_type"`
}

type SetupRequest struct {
	Username           string `json:"username"`
	Password           string `json:"password"`
	ConfirmPassword    string `json:"confirmPassword"`
	SelfUseModeEnabled bool   `json:"SelfUseModeEnabled"`
	DemoSiteEnabled    bool   `json:"DemoSiteEnabled"`
}

func GetSetup(c *gin.Context) {
	setup := Setup{
		Status: constant.Setup,
	}
	if constant.Setup {
		c.JSON(200, gin.H{
			"success": true,
			"data":    setup,
		})
		return
	}
	setup.RootInit = model.RootUserExists()
	setup.DatabaseType = string(common.MainDatabaseType())
	c.JSON(200, gin.H{
		"success": true,
		"data":    setup,
	})
}

func PostSetup(c *gin.Context) {
	if expectedToken := os.Getenv("SETUP_TOKEN"); expectedToken != "" {
		provided := c.GetHeader("X-Setup-Token")
		if subtle.ConstantTimeCompare([]byte(provided), []byte(expectedToken)) != 1 {
			common.ApiErrorT(c, "Invalid setup token")
			return
		}
	}

	setupMu.Lock()
	defer setupMu.Unlock()

	// Check if setup is already completed
	if constant.Setup {
		common.ApiErrorT(c, "The system is already initialized")
		return
	}

	var req SetupRequest
	err := c.ShouldBindJSON(&req)
	if err != nil {
		common.ApiErrorT(c, "Invalid parameters")
		return
	}

	var validationErr error
	var passwordErr error
	err = model.DB.Transaction(func(tx *gorm.DB) error {
		var setupCount int64
		if err := tx.Model(&model.Setup{}).Count(&setupCount).Error; err != nil {
			return err
		}
		if setupCount > 0 {
			constant.Setup = true
			return errSystemAlreadyInitialized
		}

		var rootCount int64
		if err := tx.Model(&model.User{}).Where("role = ?", common.RoleRootUser).Count(&rootCount).Error; err != nil {
			return err
		}

		if rootCount == 0 {
			if req.Username == "" {
				validationErr = common.NewMessage("Username cannot be empty")
				return validationErr
			}
			// Validate username length: max 12 characters to align with model.User validation
			if len(req.Username) > 12 {
				validationErr = common.NewMessage("Username must be {{max}} characters or fewer", map[string]any{"max": 12})
				return validationErr
			}
			// Validate password
			if req.Password != req.ConfirmPassword {
				validationErr = common.NewMessage("Passwords do not match")
				return validationErr
			}

			if err := common.ValidateNewAccountPassword(req.Password); err != nil {
				passwordErr = err
				return err
			}

			// Create root user
			hashedPassword, err := common.HashAccountPassword(req.Password)
			if err != nil {
				return err
			}
			rootUser := model.User{
				Username:    req.Username,
				Password:    hashedPassword,
				Role:        common.RoleRootUser,
				Status:      common.UserStatusEnabled,
				DisplayName: "Root User",
				AccessToken: nil,
				Quota:       100000000,
			}
			if err := tx.Create(&rootUser).Error; err != nil {
				return err
			}
		}

		setup := model.Setup{
			Version:       common.Version,
			InitializedAt: time.Now().Unix(),
		}
		return tx.Create(&setup).Error
	})
	if err != nil {
		if errors.Is(err, errSystemAlreadyInitialized) {
			common.ApiErrorT(c, "The system is already initialized")
			return
		}
		if passwordErr != nil {
			c.JSON(200, gin.H{
				"success": false,
				"message": passwordErr.Error(),
			})
			return
		}
		if validationErr != nil {
			common.ApiError(c, validationErr)
			return
		}
		common.ApiErrorT(c, "Failed to initialize the system: {{error}}", map[string]any{"error": err.Error()})
		return
	}

	// Set operation modes
	operation_setting.SelfUseModeEnabled = req.SelfUseModeEnabled
	operation_setting.DemoSiteEnabled = req.DemoSiteEnabled

	// Save operation modes to database for persistence
	err = model.UpdateOption("SelfUseModeEnabled", boolToString(req.SelfUseModeEnabled))
	if err != nil {
		common.ApiErrorT(c, "Failed to save the self-use mode setting: {{error}}", map[string]any{"error": err.Error()})
		return
	}

	err = model.UpdateOption("DemoSiteEnabled", boolToString(req.DemoSiteEnabled))
	if err != nil {
		common.ApiErrorT(c, "Failed to save the demo site mode setting: {{error}}", map[string]any{"error": err.Error()})
		return
	}

	// Update setup status
	constant.Setup = true

	common.ApiSuccessT(c, "System initialized successfully", nil)
}

func boolToString(b bool) string {
	if b {
		return "true"
	}
	return "false"
}
