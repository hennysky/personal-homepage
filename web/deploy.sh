#!/bin/bash
set -euo pipefail

# ==========================================
# 个人主页 ECS 一键部署脚本 (v3 - 零误删安全版)
# ==========================================

SERVER_IP="8.152.214.247"
SERVER_USER="root"
REMOTE_DIR="/var/www/personal-homepage"
SSH_KEY="$HOME/.ssh/ecs_homepage"
SSH_OPTS="-i $SSH_KEY -o IdentitiesOnly=yes"

export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if [ -d "$HOME/.nvm/versions/node" ]; then
  LATEST_NODE=$(ls "$HOME/.nvm/versions/node" | sort -V | tail -1)
  [ -n "${LATEST_NODE:-}" ] && export PATH="$HOME/.nvm/versions/node/$LATEST_NODE/bin:$PATH"
fi

echo "🔍 [1/4] 类型检查与生产构建..."
npm run lint
npm run build
echo "✅ 构建完成！"

echo "🛟 [2/4] 创建远程备份 (保留最近 5 份)..."
BACKUP_NAME="personal-homepage-$(date +%Y%m%d-%H%M%S).tar.gz"
ssh $SSH_OPTS ${SERVER_USER}@${SERVER_IP} "
  mkdir -p /root/backups && \
  tar -czf /root/backups/${BACKUP_NAME} -C /var/www personal-homepage && \
  ls -t /root/backups/personal-homepage-*.tar.gz | tail -n +6 | xargs -r rm -f
"
echo "✅ 已备份: /root/backups/${BACKUP_NAME}"

echo "📦 [3/4] 增量上传至 ${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR} (保留 /shelf、/pro 等线上目录)..."
rsync -avz \
  --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r \
  -e "ssh $SSH_OPTS" \
  dist/ ${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}/

rsync -avz --delete \
  --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r \
  -e "ssh $SSH_OPTS" \
  dist/faces/ ${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}/faces/

rsync -avz --delete \
  --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r \
  -e "ssh $SSH_OPTS" \
  dist/shots/ ${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}/shots/

echo "⚙️  [4/4] 校验并重载远程 Nginx..."
ssh $SSH_OPTS ${SERVER_USER}@${SERVER_IP} "nginx -t && nginx -s reload"

echo ""
echo "🎉 部署成功！"
echo "🌐 主站: https://yinqijun.com"
