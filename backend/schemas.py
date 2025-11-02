from pydantic import BaseModel

class UserCreate(BaseModel):
    username: str
    password: str
    is_admin: bool = False

class UserOut(BaseModel):
    id: int
    username: str
    is_admin: bool
    class Config:
        orm_mode = True

class Sweet(BaseModel):
    id: int
    name: str
    category: str
    price: float
    quantity: int
    class Config:
        orm_mode = True

class SweetCreate(BaseModel):
    name: str
    category: str
    price: float
    quantity: int
