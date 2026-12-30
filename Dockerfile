FROM nginx:1.27-alpine
COPY frontend/ /usr/share/nginx/html/
EXPOSE 8080
RUN printf 'server {\n  listen 8080;\n  server_name _;\n  root /usr/share/nginx/html;\n  index index.html;\n  location / { try_files $uri $uri/ =404; }\n  location = /healthz { access_log off; default_type text/plain; return 200 "ok\\n"; }\n}\n' > /etc/nginx/conf.d/default.conf
