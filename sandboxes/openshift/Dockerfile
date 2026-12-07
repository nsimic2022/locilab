# Loci Lab sandbox for the OpenShift tower. It holds no cluster: it is a client (oc, kubectl, helm)
# that talks to YOUR OpenShift Local (CRC) through the bridge `./lab connect-openshift` starts.
FROM debian:bookworm-slim
ARG HELM_VERSION=v3.16.3
ARG OC_CHANNEL=stable
RUN apt-get update && apt-get install -y --no-install-recommends bash bash-completion ca-certificates curl \
      dnsmasq git jq less nano procps python3 socat tar tmux tree vim-tiny \
    && rm -rf /var/lib/apt/lists/*
RUN set -e; case "$(uname -m)" in \
      x86_64) oc=openshift-client-linux.tar.gz; helm=amd64 ;; \
      aarch64) oc=openshift-client-linux-arm64.tar.gz; helm=arm64 ;; \
      *) echo "unsupported $(uname -m)"; exit 1 ;; esac; \
    curl -fsSL "https://mirror.openshift.com/pub/openshift-v4/clients/ocp/${OC_CHANNEL}/${oc}" | tar xz -C /usr/local/bin oc kubectl; \
    curl -fsSL "https://get.helm.sh/helm-${HELM_VERSION}-linux-${helm}.tar.gz" | tar xz -C /tmp; \
    mv /tmp/linux-${helm}/helm /usr/local/bin/helm; rm -rf /tmp/linux-*; \
    oc completion bash > /usr/share/bash-completion/completions/oc; \
    kubectl completion bash > /usr/share/bash-completion/completions/kubectl; \
    helm completion bash > /usr/share/bash-completion/completions/helm; \
    oc version --client
# ./lab connect-openshift copies the oc that came with your crc into bin/: same version as the cluster
COPY bin/ /opt/oc-local/
RUN if [ -x /opt/oc-local/oc ]; then cp /opt/oc-local/oc /usr/local/bin/oc && ln -sf oc /usr/local/bin/kubectl \
      && oc completion bash > /usr/share/bash-completion/completions/oc && oc version --client; fi; rm -rf /opt/oc-local
ENV KUBECONFIG=/root/.kube/config
COPY lab-entry lab-reset lab-login /usr/local/bin/
COPY seed/ /workspace/
COPY seed/ /opt/seed/
COPY bashrc /root/.bashrc
COPY bashrc /root/.bash_profile
COPY bashrc /opt/bashrc
COPY tmux.conf /root/.tmux.conf
RUN chmod +x /usr/local/bin/lab-entry /usr/local/bin/lab-reset /usr/local/bin/lab-login
WORKDIR /workspace
ENTRYPOINT ["/usr/local/bin/lab-entry"]
