FROM node:22-alpine

WORKDIR /app

COPY package.json server.js index.html styles.css script.js nav.js agent-state.json scott_capital.jpg favicon.svg brand-logo.svg robots.txt sitemap.xml ./
COPY data ./data
COPY about ./about
COPY approach ./approach
COPY positions ./positions
COPY research ./research
COPY eveningstar-ai ./eveningstar-ai
COPY methodology ./methodology
COPY contact ./contact
COPY legal ./legal

EXPOSE 3000

CMD ["node", "server.js"]
