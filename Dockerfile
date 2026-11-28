FROM nginx:alpine

COPY html/ /usr/share/nginx/html/
COPY style/ /usr/share/nginx/html/style/
COPY img/ /usr/share/nginx/html/img/
COPY script/ /usr/share/nginx/html/script/

EXPOSE 80
