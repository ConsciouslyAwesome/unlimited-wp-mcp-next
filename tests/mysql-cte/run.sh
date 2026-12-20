#!/usr/bin/env bash
# Usage: from the repository root on Linux amd64 with Docker, run bash tests/mysql-cte/run.sh.
set -euo pipefail
mysql_image=mysql@sha256:539c92df902f18a8128404ed8f13ed30a5fb12ae6b0849187aafaa0e278cf7c0
wp_image=wordpress@sha256:b7e75a20416ceefe24762ce6b007fb5fe22aaf10c4de72e5435a7f1a926c021f
docker pull "$mysql_image"
docker pull "$wp_image"
socket=$(docker volume create)
db=
cleanup() {
    if [[ -n "$db" ]]; then docker rm -fv "$db" >/dev/null; fi
    docker volume rm "$socket" >/dev/null
}
trap cleanup EXIT
db=$(docker run -d --pull=never --network none --security-opt no-new-privileges \
    -v "$socket:/var/run/mysqld" -e MYSQL_RANDOM_ROOT_PASSWORD=yes \
    -e MYSQL_DATABASE=cte_fixture -e MYSQL_USER=cte_fixture -e MYSQL_PASSWORD=synthetic-only \
    "$mysql_image" --skip-networking --mysqlx=OFF --socket=/var/run/mysqld/mysql.sock)
ready=false
for ((i=0;i<90;i++)); do
    if docker exec "$db" sh -ec 'test "$(cat /proc/1/comm)" = mysqld && mysqladmin --protocol=socket --socket=/var/run/mysqld/mysql.sock ping --silent'; then
        ready=true
        break
    fi
    sleep 1
done
[[ "$ready" == true ]]
docker run --rm --pull=never --network none --cap-drop ALL --security-opt no-new-privileges \
    --user 33:33 --tmpfs /fixture/wordpress:uid=33,gid=33,mode=0700 \
    -v "$socket:/fixture/socket:ro" -v "$PWD:/source:ro" -e UWNEXT_MYSQL_FIXTURE=1 \
    --entrypoint sh "$wp_image" -ec '
    cp -R /usr/src/wordpress/. /fixture/wordpress/
    cd /fixture/wordpress
    cp /source/tests/mysql-cte/config.php wp-config.php
    plugin=wp-content/plugins/unlimited-wp-mcp-next
    mkdir "$plugin"
    cp -R /source/unlimited-wp-mcp-next.php /source/includes /source/assets /source/languages /source/starter-themes /source/third-party "$plugin/"
    php /source/tests/mysql-cte/install.php
    exec php /source/tests/mysql-detached-cte.php'
