from motor.motor_asyncio import AsyncIOMotorClient

# --- MongoDB connection URL ---
MONGO_URL = "mongodb://localhost:27017"  # If MongoDB is running locally
DB_NAME = "fastapi_shop"                  # Your database name

# --- Create a client and database instance ---
client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

# --- Collections ---
user_collection = db["users"]
product_collection = db["products"]
order_collection = db["orders"]
