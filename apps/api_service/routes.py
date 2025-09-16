from fastapi import APIRouter
# from .controllers import auth_controller, user_controller, monitor_controller, report_controller

# Create a new APIRouter instance - all routes are grouped under this
router = APIRouter()

# Default route for testing
@router.get("/backend")
def check_backend():
    return {"message": "Backend is working!!!"}

# 👤 Auth Routes
# router.post("/auth/signup")(auth_controller.signup)                     # Register a new user
# router.post("/auth/login")(auth_controller.login)                       # Log in and get a JWT token
# router.post("/auth/forgot-password")(auth_controller.forgot_password)   # Send reset email
# router.post("/auth/reset-password")(auth_controller.reset_password)     # Reset password

# # 🙍‍♂️ User Routes
# router.get("/user/me")(user_controller.get_user_info)                   # Get current user info
# router.put("/user/me")(user_controller.update_user_info)                # Update user info

# # 📦 Collection Monitoring Routes
# router.post("/monitor")(monitor_controller.run_monitoring)              # Run a Postman collection
# router.get("/collections")(monitor_controller.get_collections)          # List all collections

# # 📊 Report and Logs Routes
# router.get("/analytics")(report_controller.get_analytics)               # Return stats (total passed/failed APIs)
# router.get("/logs/{date}/{hour}")(report_controller.get_logs)           # Return logs for a given date + hour
