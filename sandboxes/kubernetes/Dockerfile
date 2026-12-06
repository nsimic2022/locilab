# Loci Lab sandbox for the Kubernetes tower: a one-node k3s cluster in a container,
# with kubectl, helm and the usual shell tools.
FROM alpine:3.20
ARG K3S_VERSION=v1.31.4+k3s1
ARG HELM_VERSION=v3.16.3
ARG TARGETARCH
RUN apk add --no-cache bash bash-completion curl jq yq vim nano less tree procps tmux git openssl \
      iptables ip6tables ca-certificates coreutils findutils util-linux
RUN set -e; arch=${TARGETARCH:-amd64}; \
    case "$arch" in amd64) k3s=k3s ;; arm64) k3s=k3s-arm64 ;; *) echo "unsupported $arch"; exit 1 ;; esac; \
    curl -fsSL -o /usr/local/bin/k3s "https://github.com/k3s-io/k3s/releases/download/$(echo $K3S_VERSION | sed 's/+/%2B/')/$k3s"; \
    chmod +x /usr/local/bin/k3s; \
    for t in kubectl crictl ctr; do ln -s k3s /usr/local/bin/$t; done; \
    curl -fsSL "https://get.helm.sh/helm-${HELM_VERSION}-linux-${arch}.tar.gz" | tar xz -C /tmp; \
    mv /tmp/linux-${arch}/helm /usr/local/bin/helm; rm -rf /tmp/linux-*; \
    kubectl completion bash > /usr/share/bash-completion/completions/kubectl; \
    helm completion bash > /usr/share/bash-completion/completions/helm
ENV KUBECONFIG=/root/.kube/config
COPY lab-entry lab-reset /usr/local/bin/
COPY seed/ /workspace/
COPY seed/ /opt/seed/
COPY bashrc /root/.bashrc
COPY bashrc /root/.bash_profile
COPY bashrc /opt/bashrc
COPY tmux.conf /root/.tmux.conf
RUN chmod +x /usr/local/bin/lab-entry /usr/local/bin/lab-reset
WORKDIR /workspace
ENTRYPOINT ["/usr/local/bin/lab-entry"]
