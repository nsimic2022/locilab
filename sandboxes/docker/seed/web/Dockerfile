# The recipe nailed to the Front Door.
FROM nginx:alpine
ARG VERSION=dev
LABEL version=$VERSION
COPY index.html /usr/share/nginx/html/index.html
EXPOSE 80
