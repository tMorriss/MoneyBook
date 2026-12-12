# MoneyBook

自分用家計簿 Web アプリケーション

## デプロイ

このアプリケーションはPodmanコンテナで実行されます。nginxとgunicornは同じPod内の別々のコンテナで実行されるサイドカーパターンを採用しています。

Podおよびコンテナの管理には **Podman Quadlet**（systemd 連携）を使用しています。`build/quadlet/` 配下のテンプレートを元に生成された Quadlet ユニットファイルがユーザーの `~/.config/containers/systemd/moneybook/` に配置され、systemd ユーザーサービス（`moneybook-pod.service`）として起動・管理されます。

ホスト再起動時や障害発生時も `loginctl enable-linger` および systemd / Quadlet の `Restart=always` 設定により自動的に再起動します。

### 環境変数の設定

デプロイ時（`build/jenkins.sh` 実行時）に以下の環境変数を指定します。データベース接続情報や Django シークレットキーなどの機密情報は **Podman Secrets** に安全に登録され、コンテナへ渡されます。

- `PODMAN_USER`: Podmanを実行するユーザー名（必須）
- `DB_NAME`: データベース名
- `DB_USER`: データベースユーザー
- `DB_PASS`: データベースパスワード
- `DB_HOST`: データベースホスト
- `HOST_NAME`: ホスト名（nginxのserver_nameとDjangoのALLOWED_HOSTSで使用）
- `SECRET_KEY`: Djangoのシークレットキー

### サービスの操作コマンド（ユーザー権限）

```bash
# サービスの状態確認
systemctl --user status moneybook-pod.service

# サービスの起動・再起動
systemctl --user restart moneybook-pod.service

# サービスの停止
systemctl --user stop moneybook-pod.service

# ログの確認
journalctl --user -u moneybook-pod.service
journalctl --user -u moneybook-gunicorn.service
journalctl --user -u moneybook-nginx.service
```

## 開発環境

uv をインストールして、リポジトリのルートで実行します。uv は Python 3.15 の仮想環境を使い、`uv.lock` に従って依存関係を同期します。Linux で mysqlclient をビルドする場合は、C コンパイラ、MySQL クライアントの開発ヘッダー、`pkg-config` が必要です。

```bash
uv sync --locked
uv run --locked python manage.py migrate
uv run --locked python manage.py runserver
```

ローカルと GitHub Actions は同じ tox コマンドを使います。`tox.ini` に実行手順をまとめ、各環境の依存関係は tox-uv が `uv.lock` から同期します。

## lint 確認

```bash
uv run --locked --only-group tox tox -e lint
```

## 単体テスト

[![codecov](https://codecov.io/gh/tMorriss/MoneyBook/branch/master/graph/badge.svg?token=E522OPRLRM)](https://codecov.io/gh/tMorriss/MoneyBook)

```bash
uv run --locked --only-group tox tox -e unittest
```

## e2e テスト

PostgreSQL を起動してから実行してください。tox が Playwright 用の Chromium をインストールします。Linux でブラウザ用のシステムライブラリも必要な場合は、実行時に `PLAYWRIGHT_INSTALL_ARGS=--with-deps` を指定します。CI ではこの設定を有効にしています。

```bash
docker run --rm -d -p 5432:5432 -e POSTGRES_DB=moneybook_e2e -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres --name moneybook-postgres-e2e postgres:15
uv run --locked --only-group tox tox -e e2e
```

特定のモジュールをブラウザ表示モードで実行する例です。`-v 2` を追加すると詳細ログを表示します。

```bash
HEADLESS=0 TEST_MODULE=moneybook.e2e.index uv run --locked --only-group tox tox -e e2e -- -v 2
```

```powershell
$env:HEADLESS="0"
$env:TEST_MODULE="moneybook.e2e.index"
uv run --locked --only-group tox tox -e e2e -- -v 2
```

## メモ

### git worktree

```
# 作成
git worktree add -b new-branch ../MoneyBook_new-branch master

# 既存ブランチの追加
git worktree add ../MoneyBook_new-branch new-branch


# 一覧表示
git worktree list

# 削除
git worktree remove ../MoneyBook_new-branch
```
