# コーディング規約・設計慣習
- Python/Djangoプロジェクト。ビューは機能単位のモジュール分割。
- 文字列はシングルクオート基調。複数行文字列と docstring はダブルクオート。
- リント設定は `ruff.toml` に記載。最大行長は表示幅140列で、bare except（E722）は許容。
- インポート順序は `ruff.toml` の isort 設定に従う。
- `views/__init__.py` で各ビューをワイルドカード再エクスポートする構成。
- 変更は最小範囲で、関連テスト（unit/e2e）を優先実行する運用。
- 新しいPythonパッケージディレクトリには `__init__.py` 必須。
- `moneybook/e2e` に新規テスト追加時は GitHub Actions の e2e matrix 更新が必要。
