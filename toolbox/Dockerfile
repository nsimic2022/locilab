# Toolbox: the sandbox controller and the web terminal.
# It drives the lab engine (an isolated Docker daemon) and builds a fresh
# sandbox container for every lesson or task (see sandboxes/).
FROM debian:bookworm-slim

ARG TTYD_VERSION=1.7.7

RUN apt-get update && apt-get install -y --no-install-recommends \
        ca-certificates curl gnupg git jq vim nano less tree procps iputils-ping \
        dnsutils bash-completion python3 \
    && install -m 0755 -d /etc/apt/keyrings \
    && curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc \
    && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian bookworm stable" \
        > /etc/apt/sources.list.d/docker.list \
    && apt-get update && apt-get install -y --no-install-recommends \
        docker-ce-cli docker-buildx-plugin docker-compose-plugin \
    && rm -rf /var/lib/apt/lists/*

# Web terminal
RUN arch="$(uname -m)" \
    && curl -fsSL -o /usr/local/bin/ttyd \
       "https://github.com/tsl0922/ttyd/releases/download/${TTYD_VERSION}/ttyd.${arch}" \
    && chmod +x /usr/local/bin/ttyd

COPY exec_server.py /opt/lab/exec_server.py
COPY entrypoint.sh /opt/lab/entrypoint.sh
COPY bashrc /root/.bashrc
COPY shell.sh /opt/lab/shell.sh
RUN chmod +x /opt/lab/entrypoint.sh /opt/lab/shell.sh

WORKDIR /workspace
EXPOSE 7681 7700
ENTRYPOINT ["/opt/lab/entrypoint.sh"]
