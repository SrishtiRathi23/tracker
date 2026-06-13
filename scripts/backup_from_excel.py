import json
import sys
from datetime import date, datetime
from pathlib import Path

from openpyxl import load_workbook


META_SHEET = "__meta__"


def decode_value(value, is_json_field):
    if value is None:
        return None
    if is_json_field and isinstance(value, str):
        return json.loads(value)
    if isinstance(value, datetime):
        return value.isoformat()
    if isinstance(value, date):
        return value.isoformat()
    return value


def row_to_record(headers, row_values, json_fields):
    record = {}
    for header, raw_value in zip(headers, row_values):
        if header is None:
            continue
        value = decode_value(raw_value, header in json_fields)
        if value is None:
            continue
        record[header] = value
    return record


def main():
    input_path = Path(sys.argv[1])
    output_path = Path(sys.argv[2])

    workbook = load_workbook(input_path, data_only=True)
    meta_sheet = workbook[META_SHEET]

    snapshot = {}

    for dataset, kind, headers_json, json_fields_json in meta_sheet.iter_rows(min_row=2, values_only=True):
        if not dataset:
            continue
        headers = json.loads(headers_json or "[]")
        json_fields = set(json.loads(json_fields_json or "[]"))
        sheet = workbook[dataset]
        records = []

        if headers:
            for row in sheet.iter_rows(min_row=2, values_only=True):
                if not any(value is not None and value != "" for value in row):
                    continue
                record = row_to_record(headers, row, json_fields)
                if record:
                    records.append(record)

        snapshot[dataset] = records if kind == "array" else (records[0] if records else {})

    output_path.write_text(json.dumps(snapshot, ensure_ascii=True), encoding="utf-8")


if __name__ == "__main__":
    main()
