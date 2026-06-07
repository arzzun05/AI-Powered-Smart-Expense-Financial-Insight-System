from pydantic import BaseModel

class ChatRequest(BaseModel):
    message:str


def predict_category(description: str) -> str:
    text = (description or "").lower()

    rules = {
        "Food": ["restaurant", "grocer", "grocery", "cafe", "coffee", "dinner", "lunch", "breakfast", "food"],
        "Transport": ["uber", "lyft", "taxi", "metro", "bus", "train", "fuel", "petrol", "diesel"],
        "Bills": ["bill", "electric", "utility", "internet", "phone", "rent", "water"],
        "Shopping": ["shopping", "amazon", "store", "mall", "clothes", "apparel", "electronics"],
        "Entertainment": ["movie", "cinema", "game", "concert", "netflix", "spotify"],
        "Travel": ["flight", "hotel", "trip", "travel", "booking", "airbnb"],
        "Healthcare": ["doctor", "hospital", "pharmacy", "medicine", "health", "clinic"],
        "Fitness": ["gym", "fitness", "yoga", "trainer", "workout"],
    }

    for category, keywords in rules.items():
        if any(keyword in text for keyword in keywords):
            return category

    return "Miscellaneous"