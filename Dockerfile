from node:20-alpine
workdir /app
copy calc.js /app
cmd ["node", "calc.js"]