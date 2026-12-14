cd ~/cakephp-dsn-generator
git checkout .
git pull

# Load NVM
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

nvm use 24
npm ci
npm run build
