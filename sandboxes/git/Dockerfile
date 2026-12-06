# Loci Lab sandbox for the Git tower: a small Alpine with Git and friends.
FROM alpine:3.20
RUN apk add --no-cache bash bash-completion git git-bash-completion git-daemon openssh-client \
      curl jq vim nano less tree procps tmux coreutils diffutils
# A default identity so commits work from the start; the config task sets your own.
RUN git config --system user.name "Loci Learner" \
 && git config --system user.email "learner@loci.lab" \
 && git config --system init.defaultBranch main \
 && git config --system core.editor nano \
 && git config --system advice.detachedHead true \
 && git config --system color.ui auto
COPY mkrepo /usr/local/bin/mkrepo
COPY seed/ /workspace/
COPY seed/ /opt/seed/
COPY bashrc /root/.bashrc
COPY bashrc /root/.bash_profile
COPY bashrc /opt/bashrc
COPY tmux.conf /root/.tmux.conf
RUN chmod +x /usr/local/bin/mkrepo && mkdir -p /srv/git
WORKDIR /workspace
CMD ["sleep", "infinity"]
