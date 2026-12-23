FROM nginx:alpine

COPY index.html mastery-series.html one-implant.html isid-9.html /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80
