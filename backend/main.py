from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from . import models, schemas, auth
from .database import Base, engine, get_db

Base.metadata.create_all(bind=engine)
app = FastAPI()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    payload = auth.decode_token(token)
    user = db.query(models.User).filter(models.User.username == payload.get("sub")).first()
    if not user:
        raise HTTPException(status_code=401)
    return user

@app.post("/register", response_model=schemas.UserOut)
def register(u: schemas.UserCreate, db: Session = Depends(get_db)):
    if db.query(models.User).filter_by(username=u.username).first():
        raise HTTPException(status_code=400, detail="User exists")
    user = models.User(username=u.username, password=auth.hash_password(u.password), is_admin=u.is_admin)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@app.post("/login")
def login(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter_by(username=form.username).first()
    if not user or not auth.verify_password(form.password, user.password):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    token = auth.create_token({"sub": user.username})
    return {"access_token": token, "token_type": "bearer"}

@app.get("/sweets")
def list_sweets(db: Session = Depends(get_db)):
    return db.query(models.Sweet).all()

@app.post("/sweets")
def add_sweet(s: schemas.SweetCreate, db: Session = Depends(get_db), u: models.User = Depends(get_current_user)):
    if not u.is_admin:
        raise HTTPException(status_code=403)
    sweet = models.Sweet(**s.dict())
    db.add(sweet)
    db.commit()
    db.refresh(sweet)
    return sweet

@app.post("/sweets/{id}/purchase")
def purchase(id: int, db: Session = Depends(get_db)):
    sweet = db.query(models.Sweet).get(id)
    if not sweet or sweet.quantity <= 0:
        raise HTTPException(status_code=400, detail="Out of stock")
    sweet.quantity -= 1
    db.commit()
    return sweet
