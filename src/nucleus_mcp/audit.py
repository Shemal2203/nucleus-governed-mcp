"""Append-only query audit ledger for governed MCP and analyst queries."""

from __future__ import annotations

from dataclasses import asdict, dataclass
from datetime import datetime, timezone
import json
from pathlib import Path
from typing import Literal
import uuid


@dataclass(frozen=True)
class AuditEntry:
    audit_id: str
    timestamp_utc: str
    user_id: str
    role: str
    allowed_regions: list[str]
    tool_name: str
    sql_executed: str
    row_count: int
    latency_ms: float
    status: Literal["ALLOWED", "BLOCKED"]
    block_reason: str | None = None

    def to_dict(self) -> dict:
        return asdict(self)


class AuditLedger:
    """In-memory and optional JSONL append-only audit trail."""

    def __init__(self, jsonl_path: str | Path | None = None) -> None:
        self._entries: list[AuditEntry] = []
        self._jsonl_path = Path(jsonl_path) if jsonl_path else None
        if self._jsonl_path:
            self._jsonl_path.parent.mkdir(parents=True, exist_ok=True)

    def record(
        self,
        *,
        user_id: str,
        role: str,
        allowed_regions: tuple[str, ...] | None,
        tool_name: str,
        sql_executed: str,
        row_count: int,
        latency_ms: float,
        status: Literal["ALLOWED", "BLOCKED"],
        block_reason: str | None = None,
    ) -> AuditEntry:
        entry = AuditEntry(
            audit_id=uuid.uuid4().hex[:12],
            timestamp_utc=datetime.now(timezone.utc).isoformat(timespec="milliseconds"),
            user_id=user_id,
            role=role,
            allowed_regions=list(allowed_regions) if allowed_regions is not None else ["ALL"],
            tool_name=tool_name,
            sql_executed=" ".join(sql_executed.strip().split()),
            row_count=row_count,
            latency_ms=round(latency_ms, 3),
            status=status,
            block_reason=block_reason,
        )
        self._entries.append(entry)
        if self._jsonl_path:
            with self._jsonl_path.open("a", encoding="utf-8") as handle:
                handle.write(json.dumps(entry.to_dict()) + "\n")
        return entry

    def entries(self, limit: int | None = None) -> list[AuditEntry]:
        if limit is None:
            return list(self._entries)
        return list(self._entries[-limit:])

    def summary(self) -> dict:
        allowed = sum(1 for entry in self._entries if entry.status == "ALLOWED")
        blocked = sum(1 for entry in self._entries if entry.status == "BLOCKED")
        return {"total": len(self._entries), "allowed": allowed, "blocked": blocked}
