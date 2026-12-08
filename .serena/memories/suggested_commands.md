# よく使うコマンド（Windows想定）
## 環境構築
- `uv sync --locked`

## 実行
- `uv run --locked python manage.py migrate`
- `uv run --locked python manage.py runserver`

## 品質チェック
- `uv run --locked --only-group lint flake8 . --count --show-source --statistics`
- `uv run --locked --only-group lint python check_filenames.py`
- `uv run --locked --group test coverage run manage.py test moneybook.tests --settings config.settings.test`
- `uv run --locked --group test coverage report -m`
- `uv run --locked --group test coverage xml`
- `uv run --locked --group e2e playwright install chromium`
- `uv run --locked --group e2e python manage.py test moneybook.e2e --settings config.settings.e2e`

## e2e補助
- `uv run --locked --group e2e python manage.py test moneybook.e2e.index --settings config.settings.e2e`
- `$env:HEADLESS="0"` を設定するとブラウザを表示

## Git/シェル基本（PowerShell）
- `Get-ChildItem` / `Set-Location` / `Select-String`
- `git status` / `git fetch` / `git merge origin/master`
