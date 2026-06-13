import json
import sys
from pathlib import Path

from openpyxl import Workbook


META_SHEET = "__meta__"


def ordered_headers(records):
    headers = []
    for record in records:
      for key in record.keys():
        if key not in headers:
          headers.append(key)
    return headers


def encode_cell(value):
    if isinstance(value, (list, dict)):
        return json.dumps(value, ensure_ascii=True)
    return value


def collect_json_fields(records, headers):
    json_fields = []
    for header in headers:
        for record in records:
            value = record.get(header)
            if isinstance(value, (list, dict)):
                json_fields.append(header)
                break
    return json_fields


def write_sheet(workbook, name, value):
    sheet = workbook.create_sheet(title=name)
    is_list = isinstance(value, list)
    records = value if is_list else [value]
    records = [record for record in records if isinstance(record, dict)]
    headers = ordered_headers(records)

    meta = {
        "dataset": name,
        "kind": "array" if is_list else "object",
        "headers": headers,
        "json_fields": collect_json_fields(records, headers),
    }

    if headers:
        sheet.append(headers)
        for record in records:
            sheet.append([encode_cell(record.get(header)) for header in headers])

    return meta


def main():
    input_path = Path(sys.argv[1])
    output_path = Path(sys.argv[2])

    snapshot = json.loads(input_path.read_text(encoding="utf-8"))

    workbook = Workbook()
    meta_sheet = workbook.active
    meta_sheet.title = META_SHEET
    meta_sheet.append(["dataset", "kind", "headers_json", "json_fields_json"])

    for key, value in snapshot.items():
        meta = write_sheet(workbook, key, value)
        meta_sheet.append([
            meta["dataset"],
            meta["kind"],
            json.dumps(meta["headers"], ensure_ascii=True),
            json.dumps(meta["json_fields"], ensure_ascii=True),
        ])

    workbook.save(output_path)


if __name__ == "__main__":
    main()
