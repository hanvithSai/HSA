#!/usr/bin/env python3
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RAW = ROOT / "calendar-import-raw.txt"
OUT = ROOT / "calendar-import-events.ts.txt"

RECORD_START = re.compile(
    r'^([^\t\n]+)\t(\{"dateTime":"[^"]+","timeZone":"[^"]+"\})\t(\{"dateTime":"[^"]+","timeZone":"[^"]+"\})\t(\w+)\t(\d+)\t'
)


def escape(s: str) -> str:
    return (
        s.replace("\\", "\\\\")
        .replace('"', '\\"')
        .replace("\r", "")
        .replace("\n", "\\n")
    )


def split_records(raw: str) -> list[str]:
    lines = raw.splitlines()
    records: list[str] = []
    current: list[str] = []

    for line in lines:
        if RECORD_START.match(line) and current:
            records.append("\n".join(current))
            current = [line]
        else:
            current.append(line)

    if current:
        records.append("\n".join(current))
    return records


def parse_record(record: str):
    m = RECORD_START.match(record)
    if not m:
        return None

    title, start_json, end_json, event_type, _ = m.groups()
    rest = record[m.end() :].strip()

    start = json.loads(start_json)
    end = json.loads(end_json)

    description = rest
    location = ""

    if rest.startswith('"') and rest.count('"') >= 2:
        end_quote = rest.rfind('"')
        if end_quote > 0:
            description = rest[1:end_quote]
            tail = rest[end_quote + 1 :].strip("\t")
            if tail:
                parts = [p.strip() for p in tail.split("\t") if p.strip()]
                if parts:
                    location = parts[-1]
    else:
        parts = [p.strip() for p in rest.split("\t") if p.strip()]
        if parts:
            last = parts[-1]
            is_loc = (
                last.startswith("http")
                or last.startswith("Webex")
                or last.startswith("MoveInSync")
                or last.startswith("T-Hub")
                or last.startswith("Draper")
                or last.startswith("AIAT")
                or last.startswith("SLN")
                or last.startswith("Vallurupalli")
                or last == "US"
                or last == "Webex Meeting"
                or (", " in last and len(last) > 25)
            )
            if is_loc and len(parts) >= 2:
                location = last
                description = "\t".join(parts[:-1]).strip()
            else:
                description = "\t".join(parts).strip()

    if description == location and location.startswith("http"):
        description = ""

    return {
        "title": title,
        "start": start,
        "end": end,
        "eventType": event_type,
        "description": description.strip(),
        "location": location.strip(),
    }


def format_event(e: dict) -> str:
    return f'''    {{
        "title": "{escape(e["title"])}",
        "start": {{
            "dateTime": "{e["start"]["dateTime"]}",
            "timeZone": "{e["start"]["timeZone"]}"
        }},
        "end": {{
            "dateTime": "{e["end"]["dateTime"]}",
            "timeZone": "{e["end"]["timeZone"]}"
        }},
        "eventType": "{e["eventType"]}",
        "description": "{escape(e["description"])}",
        "location": "{escape(e["location"])}"
    }}'''


def main():
    raw = RAW.read_text(encoding="utf-8")
    records = split_records(raw)
    events = [e for r in records if (e := parse_record(r))]
    failed = len(records) - len(events)
    OUT.write_text(",\n".join(format_event(e) for e in events) + "\n", encoding="utf-8")
    print(f"Records: {len(records)}, parsed: {len(events)}, failed: {failed}")


if __name__ == "__main__":
    main()
