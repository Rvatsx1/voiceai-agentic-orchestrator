from bson import ObjectId


def serialize_doc(doc: dict) -> dict:
    if doc is None:
        return doc
    out = dict(doc)
    if "_id" in out:
        out["_id"] = str(out["_id"])
    if "company_id" in out and isinstance(out["company_id"], ObjectId):
        out["company_id"] = str(out["company_id"])
    return out


def serialize_many(docs: list[dict]) -> list[dict]:
    return [serialize_doc(d) for d in docs]
