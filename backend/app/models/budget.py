from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.database import Base

class Budget(Base):
    __tablename__ = "budgets"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    category = Column(String, nullable=False)
    limit = Column(Float, nullable=False)
    period = Column(String, default="monthly")  # weekly / monthly / yearly
