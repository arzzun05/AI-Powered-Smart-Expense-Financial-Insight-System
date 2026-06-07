from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.expense import ExpenseCreate
from app.dependencies import get_current_user
from app.models.expense import Expense
from app.services.expense_service import create_expense

router = APIRouter(prefix="/api/expenses", tags=["Expenses"])


@router.post("/")
def add_expense(
    data: ExpenseCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    return create_expense(db, data, user.id)


@router.get("/")
def get_expenses(
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    return db.query(Expense).filter(Expense.user_id == user.id).all()


@router.put("/{expense_id}")
def update_expense(
    expense_id: int,
    data: ExpenseCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    expense = db.query(Expense).filter(Expense.id == expense_id, Expense.user_id == user.id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    for field, value in data.dict().items():
        setattr(expense, field, value)
    db.commit()
    db.refresh(expense)
    return expense


@router.delete("/{expense_id}")
def delete_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    expense = db.query(Expense).filter(Expense.id == expense_id, Expense.user_id == user.id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    db.delete(expense)
    db.commit()
    return {"message": "Deleted"}