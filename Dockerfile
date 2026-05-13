FROM node:22-alpine

WORKDIR /app

COPY package.json server.js index.html styles.css script.js agent-state.json scott_capital.jpg favicon.svg brand-logo.svg ./

EXPOSE 3000

CMD ["node", "server.js"]
