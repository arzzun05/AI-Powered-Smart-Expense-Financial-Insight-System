from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from pydantic import BaseModel
from app.database import get_db
from app.dependencies import get_current_user
from app.models.budget import Budget
from app.models.expense import Expense
import datetime

router = APIRouter(prefix="/api/budget", tags=["Budget"])


class BudgetCreate(BaseModel):
    category: str
    limit: float
    period: str = "monthly"


def _spent_for_budget(db: Session, user_id: int, category: str, period: str) -> float:
    """Calculate how much has been spent in the current period for a category."""
    today = datetime.date.today()

    if period == "weekly":
        start = today - datetime.timedelta(days=today.weekday())
    elif period == "yearly":
        start = today.replace(month=1, day=1)
    else:  # monthly (default)
        start = today.replace(day=1)

    result = db.query(func.sum(Expense.amount)).filter(
        Expense.user_id == user_id,
        Expense.category == category,
        Expense.date >= start,
    ).scalar()

    return float(result or 0)


@router.get("/")
def get_budgets(db: Session = Depends(get_db), user=Depends(get_current_user)):
    budgets = db.query(Budget).filter(Budget.user_id == user.id).all()
    result = []
    for b in budgets:
        spent = _spent_for_budget(db, user.id, b.category, b.period)
        result.append({
            "id": b.id,
            "category": b.category,
            "limit": b.limit,
            "period": b.period,
            "spent": spent,
        })
    return result


@router.post("/")
def create_budget(data: BudgetCreate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    budget = Budget(
        user_id=user.id,
        category=data.category,
        limit=data.limit,
        period=data.period,
    )
    db.add(budget)
    db.commit()
    db.refresh(budget)

    spent = _spent_for_budget(db, user.id, budget.category, budget.period)
    return {
        "id": budget.id,
        "category": budget.category,
        "limit": budget.limit,
        "period": budget.period,
        "spent": spent,
    }


@router.delete("/{budget_id}")
def delete_budget(budget_id: int, db: Session = Depends(get_db), user=Depends(get_current_user)):
    budget = db.query(Budget).filter(Budget.id == budget_id, Budget.user_id == user.id).first()
    if not budget:
        raise HTTPException(status_code=404, detail="Budget not found")
    db.delete(budget)
    db.commit()
    return {"message": "Deleted"}
