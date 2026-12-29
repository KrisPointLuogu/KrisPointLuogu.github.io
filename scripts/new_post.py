#!/usr/bin/env python3
"""Create a new Retypeset post interactively.

Usage: ./scripts/new_post.py "标题"
"""

import json
import sys
from datetime import datetime
from pathlib import Path

POSTS_DIR = Path(__file__).resolve().parent.parent / "src" / "content" / "posts"


def ask(prompt: str, default: str = "") -> str:
    suffix = f" [{default}]" if default else ""
    value = input(f"{prompt}{suffix}: ").strip()
    return value if value else default


def ask_bool(prompt: str, default: bool) -> bool:
    default_text = "Y/n" if default else "y/N"
    value = input(f"{prompt} ({default_text}): ").strip().lower()
    if not value:
        return default
    return value in ("y", "yes", "1", "true")


def ask_int(prompt: str, default: int) -> int:
    value = input(f"{prompt} [{default}]: ").strip()
    if not value:
        return default
    try:
        return int(value)
    except ValueError:
        print("Invalid number, use default.")
        return default


def main() -> int:
    if len(sys.argv) < 2 or not sys.argv[1].strip():
        print('Usage: ./scripts/new_post.py "标题"')
        return 1

    title = sys.argv[1].strip()
    default_slug = datetime.now().strftime("%Y%m%d-%H%M")

    slug = ask("slug", default_slug).strip("/").lower().replace(" ", "-")
    if slug.endswith(".md"):
        slug = slug[:-3]

    target = POSTS_DIR / f"{slug}.md"
    if target.exists():
        print(f"File already exists: {target}")
        return 1

    description = ask("description", "")
    raw_tags = ask("tags (逗号分隔)", "")
    tags = [tag.strip() for tag in raw_tags.replace("，", ",").split(",") if tag.strip()]
    draft = ask_bool("draft", True)
    lang = ask("lang", "zh")
    toc = ask_bool("toc", True)
    pin = ask_int("pin", 0)

    if tags:
        tags_block = "tags:\n" + "".join(f"  - {json.dumps(tag, ensure_ascii=False)}\n" for tag in tags)
    else:
        tags_block = "tags: []\n"

    frontmatter = [
        "---",
        f"title: {json.dumps(title, ensure_ascii=False)}",
        f"published: {datetime.now().strftime('%Y-%m-%d')}",
        f"description: {json.dumps(description, ensure_ascii=False)}",
        "updated: ''",
        tags_block.rstrip("\n"),
        f"draft: {'true' if draft else 'false'}",
        f"pin: {pin}",
        f"toc: {'true' if toc else 'false'}",
        f"lang: {json.dumps(lang, ensure_ascii=False)}",
        f"abbrlink: {json.dumps(Path(slug).name, ensure_ascii=False)}",
        "---",
        "",
        "",
    ]
    content = "\n".join(frontmatter)

    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")
    print(f"Post created: {target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
