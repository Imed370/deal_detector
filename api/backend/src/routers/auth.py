from fastapi import HTTPException, status, APIRouter, Depends
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pwdlib import PasswordHash
import os, jwt
from dotenv import load_dotenv
from backend.src.utils import get_db
from sqlalchemy import text
from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session

router = APIRouter()
load_dotenv()

SECRET_KEY = os.getenv("JWT_SECRET_KEY")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 120

password_hash = PasswordHash.recommended()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/token")


@router.post("/token")
def get_auth_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    print("### Login Token Request called", flush=True)
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        print("### authentication failed", flush=True)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    print("### Authentication success", flush=True)
    access_token = create_access_token(subject=user["username"])
    print("### Access Token created", flush=True)
    return {
        "access_token": access_token,
        "token_type": "bearer",
    }    



def get_user_by_name(db: Session, username: str):
    result = db.execute(
        text("""
            SELECT username, password_hash
            FROM users
            WHERE username = :name
        """),
        {"name": username},
    )
    return result.mappings().first()

def authenticate_user(db: Session, username: str, password: str):
    user = get_user_by_name(db, username)
    if not user:
        print("### No user found from db", flush=True)
        return None
    if not password_hash.verify(password, user["password_hash"]):
        print("### Password hash didnt match", flush=True)
        return None
    return user

def create_access_token(subject: str) -> str:
    now = datetime.now(timezone.utc)
    expire = now + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

    payload = {
        "sub": subject,
        "iat": int(now.timestamp()),
        "exp": int(expire.timestamp()),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exc = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")

        if not username:
            raise credentials_exc
    except jwt.PyJWTError:
        raise credentials_exc

    user = get_user_by_name(db, username)
    if not user:
        raise credentials_exc

    return user