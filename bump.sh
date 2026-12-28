#!/bin/sh
# 更新するときに実行: sh bump.sh  (版番号を+1して、各ファイルに反映)
cd "$(dirname "$0")"
node tools/build.js || exit 1
V=$(tr -d '\n ' <version.txt); N=$((V+1)); echo $N >version.txt
sed -i "s/name=\"bbs-version\" content=\"$V\"/name=\"bbs-version\" content=\"$N\"/; s/bbs.js?v=[0-9]*/bbs.js?v=$N/; s/update.js?v=[0-9]*/update.js?v=$N/; s/emo.js?v=[0-9]*/emo.js?v=$N/" index.html
sed -i "s/bonch-v[0-9]*/bonch-v$N/; s/bbs.js?v=[0-9]*/bbs.js?v=$N/; s/emo.js?v=[0-9]*/emo.js?v=$N/; s/update.js?v=[0-9]*/update.js?v=$N/" sw.js
S=$(grep -o "style.css?v=[0-9]*" index.html | head -1)
sed -i "s/style.css?v=[0-9]*/$S/" sw.js
echo "v$N"
