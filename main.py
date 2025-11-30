from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import users, orders, products

app = FastAPI(
    title="FastAPI Shop API",
    version="1.0",
    description="Product Catalogue + Orders + Users Management using FastAPI & MongoDB"
)


origins = [
    "http://localhost:5500",  
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,  # <-- add this
    allow_methods=["*"],
    allow_headers=["*"]
)



app.include_router(users.router, prefix="/users", tags=["Users"])
app.include_router(orders.router, prefix="/orders", tags=["Orders"])
app.include_router(products.router, prefix="/products", tags=["Products"])

@app.get("/")
async def home():
    return {"message": "🚀 Welcome to FastAPI Shop API"}
