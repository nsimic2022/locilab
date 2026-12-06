# Docker sandbox: a fresh, throwaway Docker host for every Loci Lab task.
# Built inside the lab engine the first time it is needed (./lab start does it ahead of time).
FROM docker:27-dind

RUN apk add --no-cache bash bash-completion curl jq git vim nano less tree procps tmux

ENV DOCKER_TLS_CERTDIR=""
COPY seed/ /workspace/
COPY seed/ /opt/seed/
COPY bashrc /root/.bashrc
COPY bashrc /root/.bash_profile
COPY bashrc /opt/bashrc
COPY tmux.conf /root/.tmux.conf
WORKDIR /workspace
# dockerd-entrypoint.sh from the base image starts the inner Docker daemon;
# extra daemon flags (registry mirror) are passed as the container command.
