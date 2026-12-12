# よく使うコマンド（Windows想定）
## 環境構築
- `uv sync --locked`

## 実行
- `uv run --locked python manage.py migrate`
- `uv run --locked python manage.py runserver`

## 品質チェック
- `uv run --locked --only-group tox tox -e lint`
- `uv run --locked --only-group tox tox -e unittest`
- `uv run --locked --only-group tox tox -e e2e`

## e2e補助
- `$env:TEST_MODULE="moneybook.e2e.index"` を設定すると実行対象を限定
- `$env:HEADLESS="0"` を設定するとブラウザを表示
- `uv run --locked --only-group tox tox -e e2e -- -v 2` で詳細ログを表示

## Git/シェル基本（PowerShell）
- `Get-ChildItem` / `Set-Location` / `Select-String`
- `git status` / `git fetch` / `git merge origin/master`
