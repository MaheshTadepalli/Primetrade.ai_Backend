def success(message: str, data: dict | None = None) -> dict:
    return {"success": True, "message": message, "data": data or {}}
