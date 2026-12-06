# Docker CLI reference (generated)

Generated from `docker --help` (client 29.9.3) by `tools/docker_cli_inventory.py`. 276 commands. Official pages: https://docs.docker.com/reference/cli/docker/

| Command | What it does |
|---|---|
| `docker run` | Create and run a new container from an image |
| `docker exec` | Execute a command in a running container |
| `docker ps` | List containers |
| `docker build` | Start a build |
| `docker bake` | Build from a file |
| `docker pull` | Download an image from a registry |
| `docker push` | Upload an image to a registry |
| `docker images` | List images |
| `docker login` | Authenticate to a registry. |
| `docker logout` | Log out from a registry. |
| `docker search` | Search Docker Hub for images |
| `docker version` | Show the Docker version information |
| `docker info` | Display system-wide information |
| `docker builder` | Extended build capabilities with BuildKit |
| `docker builder dap` | Start debug adapter protocol compatible debugger |
| `docker builder dap build` | Start a build |
| `docker builder history` | Commands to work on build records |
| `docker builder history inspect` | Inspect a build record |
| `docker builder history export` | Export build records into Docker Desktop bundle |
| `docker builder history import` | Import build records into Docker Desktop |
| `docker builder history logs` | Print the logs of a build record |
| `docker builder history ls` | List build records |
| `docker builder history open` | Open a build record in Docker Desktop |
| `docker builder history rm` | Remove build records |
| `docker builder history trace` | Show the OpenTelemetry trace of a build record |
| `docker builder imagetools` | Commands to work on images in registry |
| `docker builder imagetools create` | Create a new image based on source images |
| `docker builder imagetools inspect` | Show details of an image in the registry |
| `docker builder policy` | Commands for working with build policies |
| `docker builder policy eval` | Evaluate policy for a source |
| `docker builder policy test` | Run policy tests |
| `docker builder replay` | Replay a build from its provenance (EXPERIMENTAL) |
| `docker builder replay build` | Rebuild an image from provenance and pinned materials |
| `docker builder bake` | Build from a file |
| `docker builder build` | Start a build |
| `docker builder create` | Create a new builder instance |
| `docker builder dial-stdio` | Proxy current stdio streams to builder instance |
| `docker builder du` | Disk usage |
| `docker builder inspect` | Inspect current builder instance |
| `docker builder ls` | List builder instances |
| `docker builder prune` | Remove build cache |
| `docker builder rm` | Remove one or more builder instances |
| `docker builder stop` | Stop builder instance |
| `docker builder use` | Set the current builder instance |
| `docker builder version` | Show buildx version information |
| `docker buildx` | Extended build capabilities with BuildKit |
| `docker buildx dap` | Start debug adapter protocol compatible debugger |
| `docker buildx dap build` | Start a build |
| `docker buildx history` | Commands to work on build records |
| `docker buildx history inspect` | Inspect a build record |
| `docker buildx history export` | Export build records into Docker Desktop bundle |
| `docker buildx history import` | Import build records into Docker Desktop |
| `docker buildx history logs` | Print the logs of a build record |
| `docker buildx history ls` | List build records |
| `docker buildx history open` | Open a build record in Docker Desktop |
| `docker buildx history rm` | Remove build records |
| `docker buildx history trace` | Show the OpenTelemetry trace of a build record |
| `docker buildx imagetools` | Commands to work on images in registry |
| `docker buildx imagetools create` | Create a new image based on source images |
| `docker buildx imagetools inspect` | Show details of an image in the registry |
| `docker buildx policy` | Commands for working with build policies |
| `docker buildx policy eval` | Evaluate policy for a source |
| `docker buildx policy test` | Run policy tests |
| `docker buildx replay` | Replay a build from its provenance (EXPERIMENTAL) |
| `docker buildx replay build` | Rebuild an image from provenance and pinned materials |
| `docker buildx bake` | Build from a file |
| `docker buildx build` | Start a build |
| `docker buildx create` | Create a new builder instance |
| `docker buildx dial-stdio` | Proxy current stdio streams to builder instance |
| `docker buildx du` | Disk usage |
| `docker buildx inspect` | Inspect current builder instance |
| `docker buildx ls` | List builder instances |
| `docker buildx prune` | Remove build cache |
| `docker buildx rm` | Remove one or more builder instances |
| `docker buildx stop` | Stop builder instance |
| `docker buildx use` | Set the current builder instance |
| `docker buildx version` | Show buildx version information |
| `docker checkpoint` | Manage checkpoints |
| `docker checkpoint create` | Create a checkpoint from a running container |
| `docker checkpoint ls` | List checkpoints for a container |
| `docker checkpoint rm` | Remove a checkpoint |
| `docker compose` | Define and run multi-container applications with Docker |
| `docker compose bridge` | Convert compose files into another model |
| `docker compose bridge convert` | Convert compose files to Kubernetes manifests, Helm charts, or another model |
| `docker compose attach` | Attach local standard input, output, and error streams to a service's running container |
| `docker compose build` | Build or rebuild services |
| `docker compose commit` | Create a new image from a service container's changes |
| `docker compose config` | Parse, resolve and render compose file in canonical format |
| `docker compose cp` | docker compose cp [OPTIONS] SRC_PATH/- SERVICE:DEST_PATH |
| `docker compose create` | Creates containers for a service |
| `docker compose down` | Stop and remove containers, networks |
| `docker compose events` | Receive real time events from containers |
| `docker compose exec` | Execute a command in a running container |
| `docker compose export` | Export a service container's filesystem as a tar archive |
| `docker compose images` | List images used by the created containers |
| `docker compose kill` | Force stop service containers |
| `docker compose logs` | View output from containers |
| `docker compose ls` | List running compose projects |
| `docker compose pause` | Pause services |
| `docker compose port` | List port mappings or print the public port for a specific mapping for the service |
| `docker compose ps` | List containers |
| `docker compose publish` | Publish compose application |
| `docker compose pull` | Pull service images |
| `docker compose push` | Push service images |
| `docker compose restart` | Restart service containers |
| `docker compose rm` | Removes stopped service containers |
| `docker compose run` | Run a one-off command on a service |
| `docker compose scale` | Scale services |
| `docker compose start` | Start services |
| `docker compose stats` | Display a live stream of container(s) resource usage statistics |
| `docker compose stop` | Stop services |
| `docker compose top` | Display the running processes |
| `docker compose unpause` | Unpause services |
| `docker compose up` | Create and start containers |
| `docker compose version` | Show the Docker Compose version information |
| `docker compose volumes` | List volumes |
| `docker compose wait` | Block until containers of all (or specified) services stop. |
| `docker compose watch` | Watch build context for service and rebuild/refresh containers when files are updated |
| `docker container` | Manage containers |
| `docker container attach` | Attach local standard input, output, and error streams to a running container |
| `docker container commit` | Create a new image from a container's changes |
| `docker container cp` | docker cp [OPTIONS] SRC_PATH/- CONTAINER:DEST_PATH |
| `docker container create` | Create a new container |
| `docker container diff` | Inspect changes to files or directories on a container's filesystem |
| `docker container exec` | Execute a command in a running container |
| `docker container export` | Export a container's filesystem as a tar archive |
| `docker container inspect` | Display detailed information on one or more containers |
| `docker container kill` | Kill one or more running containers |
| `docker container logs` | Fetch the logs of a container |
| `docker container ls` | List containers |
| `docker container pause` | Pause all processes within one or more containers |
| `docker container port` | List port mappings or a specific mapping for the container |
| `docker container prune` | Remove all stopped containers |
| `docker container rename` | Rename a container |
| `docker container restart` | Restart one or more containers |
| `docker container rm` | Remove one or more containers |
| `docker container run` | Create and run a new container from an image |
| `docker container start` | Start one or more stopped containers |
| `docker container stats` | Display a live stream of container(s) resource usage statistics |
| `docker container stop` | Stop one or more running containers |
| `docker container top` | Display the running processes of a container |
| `docker container unpause` | Unpause all processes within one or more containers |
| `docker container update` | Update configuration of one or more containers |
| `docker container wait` | Block until one or more containers stop, then print their exit codes |
| `docker context` | Manage contexts |
| `docker context create` | Create a context |
| `docker context export` | Export a context to a tar archive FILE or a tar stream on STDOUT. |
| `docker context import` | Import a context from a tar or zip file |
| `docker context inspect` | Display detailed information on one or more contexts |
| `docker context ls` | List contexts |
| `docker context rm` | Remove one or more contexts |
| `docker context show` | Print the name of the current context |
| `docker context update` | Update a context |
| `docker context use` | Set the default docker context |
| `docker image` | Manage images |
| `docker image build` | Start a build |
| `docker image history` | Show the history of an image |
| `docker image import` | Import the contents from a tarball to create a filesystem image |
| `docker image inspect` | Display detailed information on one or more images |
| `docker image load` | Load an image from a tar archive or STDIN |
| `docker image ls` | List images |
| `docker image prune` | Remove unused images |
| `docker image pull` | Download an image from a registry |
| `docker image push` | Upload an image to a registry |
| `docker image rm` | Remove one or more images |
| `docker image save` | Save one or more images to a tar archive (streamed to STDOUT by default) |
| `docker image tag` | Create a tag TARGET_IMAGE that refers to SOURCE_IMAGE |
| `docker manifest` | The **docker manifest** command has subcommands for managing image manifests and |
| `docker manifest annotate` | Add additional information to a local image manifest |
| `docker manifest create` | Create a local manifest list for annotating and pushing to a registry |
| `docker manifest inspect` | Display an image manifest, or manifest list |
| `docker manifest push` | Push a manifest list to a repository |
| `docker manifest rm` | Delete one or more manifest lists from local storage |
| `docker network` | Manage networks |
| `docker network connect` | Connect a container to a network |
| `docker network create` | Create a network |
| `docker network disconnect` | Disconnect a container from a network |
| `docker network inspect` | Display detailed information on one or more networks |
| `docker network ls` | List networks |
| `docker network prune` | Remove all unused networks |
| `docker network rm` | Remove one or more networks |
| `docker plugin` | Manage plugins |
| `docker plugin create` | Create a plugin from a rootfs and configuration. Plugin data directory must contain config.json and rootfs directory. |
| `docker plugin disable` | Disable a plugin |
| `docker plugin enable` | Enable a plugin |
| `docker plugin inspect` | Display detailed information on one or more plugins |
| `docker plugin install` | Install a plugin |
| `docker plugin ls` | List plugins |
| `docker plugin push` | Push a plugin to a registry |
| `docker plugin rm` | Remove one or more plugins |
| `docker plugin set` | Change settings for a plugin |
| `docker plugin upgrade` | Upgrade an existing plugin |
| `docker system` | Manage Docker |
| `docker system df` | Show docker disk usage |
| `docker system events` | Get real time events from the server |
| `docker system info` | Display system-wide information |
| `docker system prune` | Remove unused data |
| `docker volume` | Manage volumes |
| `docker volume create` | Create a volume |
| `docker volume inspect` | Display detailed information on one or more volumes |
| `docker volume ls` | List volumes |
| `docker volume prune` | Remove unused local volumes |
| `docker volume rm` | Remove one or more volumes. You cannot remove a volume that is in use by a container. |
| `docker volume update` | Update a volume (cluster volumes only) |
| `docker config` | Manage Swarm configs |
| `docker config create` | Create a config from a file or STDIN |
| `docker config inspect` | Display detailed information on one or more configs |
| `docker config ls` | List configs |
| `docker config rm` | Remove one or more configs |
| `docker node` | Manage Swarm nodes |
| `docker node demote` | Demote one or more nodes from manager in the swarm |
| `docker node inspect` | Display detailed information on one or more nodes |
| `docker node ls` | List nodes in the swarm |
| `docker node promote` | Promote one or more nodes to manager in the swarm |
| `docker node ps` | List tasks running on one or more nodes, defaults to current node |
| `docker node rm` | Remove one or more nodes from the swarm |
| `docker node update` | Update a node |
| `docker secret` | Manage Swarm secrets |
| `docker secret create` | Create a secret from a file or STDIN as content |
| `docker secret inspect` | Display detailed information on one or more secrets |
| `docker secret ls` | List secrets |
| `docker secret rm` | Remove one or more secrets |
| `docker service` | Manage Swarm services |
| `docker service create` | Create a new service |
| `docker service inspect` | Display detailed information on one or more services |
| `docker service logs` | Fetch the logs of a service or task |
| `docker service ls` | List services |
| `docker service ps` | List the tasks of one or more services |
| `docker service rm` | Remove one or more services |
| `docker service rollback` | Revert changes to a service's configuration |
| `docker service scale` | Scale one or multiple replicated services |
| `docker service update` | Update a service |
| `docker stack` | Manage Swarm stacks |
| `docker stack config` | Outputs the final config file, after doing merges and interpolations |
| `docker stack deploy` | Deploy a new stack or update an existing stack |
| `docker stack ls` | List stacks |
| `docker stack ps` | List the tasks in the stack |
| `docker stack rm` | Remove one or more stacks |
| `docker stack services` | List the services in the stack |
| `docker swarm` | Manage Swarm |
| `docker swarm ca` | Display and rotate the root CA |
| `docker swarm init` | Initialize a swarm |
| `docker swarm join` | Join a swarm as a node and/or manager |
| `docker swarm join-token` | Manage join tokens |
| `docker swarm leave` | Leave the swarm |
| `docker swarm unlock` | Unlock swarm |
| `docker swarm unlock-key` | Manage the unlock key |
| `docker swarm update` | Update the swarm |
| `docker attach` | Attach local standard input, output, and error streams to a running container |
| `docker commit` | Create a new image from a container's changes |
| `docker cp` | docker cp [OPTIONS] SRC_PATH/- CONTAINER:DEST_PATH |
| `docker create` | Create a new container |
| `docker diff` | Inspect changes to files or directories on a container's filesystem |
| `docker events` | Get real time events from the server |
| `docker export` | Export a container's filesystem as a tar archive |
| `docker history` | Show the history of an image |
| `docker import` | Import the contents from a tarball to create a filesystem image |
| `docker inspect` | Return low-level information on Docker objects |
| `docker kill` | Kill one or more running containers |
| `docker load` | Load an image from a tar archive or STDIN |
| `docker logs` | Fetch the logs of a container |
| `docker pause` | Pause all processes within one or more containers |
| `docker port` | List port mappings or a specific mapping for the container |
| `docker rename` | Rename a container |
| `docker restart` | Restart one or more containers |
| `docker rm` | Remove one or more containers |
| `docker rmi` | Remove one or more images |
| `docker save` | Save one or more images to a tar archive (streamed to STDOUT by default) |
| `docker start` | Start one or more stopped containers |
| `docker stats` | Display a live stream of container(s) resource usage statistics |
| `docker stop` | Stop one or more running containers |
| `docker tag` | Create a tag TARGET_IMAGE that refers to SOURCE_IMAGE |
| `docker top` | Display the running processes of a container |
| `docker unpause` | Unpause all processes within one or more containers |
| `docker update` | Update configuration of one or more containers |
| `docker wait` | Block until one or more containers stop, then print their exit codes |

## docker run

Create and run a new container from an image

```
docker run [OPTIONS] IMAGE [COMMAND] [ARG...]
```
Aliases: `docker container run`, `docker run`

| Option | Type | Description |
|---|---|---|
| `--add-host` | list | Add a custom host-to-IP mapping (host:ip) |
| `--annotation` | map | Add an annotation to the container (passed through to the OCI runtime) (default map[]) |
| `-a, --attach` | list | Attach to STDIN, STDOUT or STDERR between 10 and 1000, or 0 to disable (default 0) |
| `--blkio-weight-device` | list | Block IO weight (relative device weight) (default []) |
| `--cap-add` | list | Add Linux capabilities |
| `--cap-drop` | list | Drop Linux capabilities |
| `--cgroup-parent` | string | Optional parent cgroup for the container |
| `--cgroupns` | string | Cgroup namespace to use (host/private) 'host':    Run the container in the Docker host's cgroup namespace 'private': Run the container in its own private cgroup namespace '':        Use the cgroup namespace as configured by the default-cgroupns-mode option on the daemon (default) |
| `--cidfile` | string | Write the container ID to the file |
| `--cpu-count` | int | CPU count (Windows only) |
| `--cpu-percent` | int | CPU percent (Windows only) |
| `--cpu-period` | int | Limit CPU CFS (Completely Fair Scheduler) period |
| `--cpu-quota` | int | Limit CPU CFS (Completely Fair Scheduler) quota |
| `--cpu-rt-period` | int | Limit CPU real-time period in microseconds |
| `--cpu-rt-runtime` | int | Limit CPU real-time runtime in microseconds |
| `-c, --cpu-shares` | int | CPU shares (relative weight) |
| `--cpus` | decimal | Number of CPUs |
| `--cpuset-cpus` | string | CPUs in which to allow execution (0-3, 0,1) |
| `--cpuset-mems` | string | MEMs in which to allow execution (0-3, 0,1) |
| `-d, --detach` |  | Run container in background and print container ID |
| `--detach-keys` | string | Override the key sequence for detaching a container |
| `--device` | list | Add a host device to the container |
| `--device-cgroup-rule` | list | Add a rule to the cgroup allowed devices list |
| `--device-read-bps` | list | Limit read rate (bytes per second) from a device (default []) |
| `--device-read-iops` | list | Limit read rate (IO per second) from a device (default []) |
| `--device-write-bps` | list | Limit write rate (bytes per second) to a device (default []) |
| `--device-write-iops` | list | Limit write rate (IO per second) to a device (default []) |
| `--dns` | list | Set custom DNS servers |
| `--dns-option` | list | Set DNS options |
| `--dns-search` | list | Set custom DNS search domains |
| `--domainname` | string | Container NIS domain name |
| `--entrypoint` | string | Overwrite the default ENTRYPOINT of the image |
| `-e, --env` | list | Set environment variables |
| `--env-file` | list | Read in a file of environment variables |
| `--expose` | list | Expose a port or a range of ports container ('all' to pass all GPUs) |
| `--group-add` | list | Add additional groups to join |
| `--health-cmd` | string | Command to run to check health |
| `--health-interval` | duration | Time between running the check (ms/s/m/h) (default 0s) |
| `--health-retries` | int | Consecutive failures needed to report unhealthy |
| `--health-start-interval` | duration | Time between running the check during the start period (ms/s/m/h) (default 0s) |
| `--health-start-period` | duration | Start period for the container to initialize before starting health-retries countdown (ms/s/m/h) (default 0s) |
| `--health-timeout` | duration | Maximum time to allow one check to run (ms/s/m/h) (default 0s) |
| `--help` |  | Print usage |
| `-h, --hostname` | string | Container host name |
| `--init` |  | Run an init inside the container that forwards signals and reaps processes |
| `-i, --interactive` |  | Keep STDIN open even if not attached |
| `--io-maxbandwidth` | bytes | Maximum IO bandwidth limit for the system drive (Windows only) |
| `--io-maxiops` | uint | Maximum IOps limit for the system drive (Windows only) |
| `--ip` | ip | IPv4 address (e.g., 172.30.100.104) |
| `--ip6` | ip | IPv6 address (e.g., 2001:db8::33) |
| `--ipc` | string | IPC mode to use |
| `--isolation` | string | Container isolation technology |
| `-l, --label` | list | Set meta data on a container |
| `--label-file` | list | Read in a line delimited file of labels |
| `--link` | list | Add link to another container |
| `--link-local-ip` | list | Container IPv4/IPv6 link-local addresses |
| `--log-driver` | string | Logging driver for the container |
| `--log-opt` | list | Log driver options |
| `--mac-address` | string | Container MAC address (e.g., 92:d0:c6:0a:29:33) |
| `-m, --memory` | bytes | Memory limit |
| `--memory-reservation` | bytes | Memory soft limit |
| `--memory-swap` | bytes | Swap limit equal to memory plus swap: '-1' to enable unlimited swap |
| `--memory-swappiness` | int | Tune container memory swappiness (0 to 100) (default -1) |
| `--mount` | mount | Attach a filesystem mount to the container |
| `--name` | string | Assign a name to the container |
| `--network` | network | Connect a container to a network |
| `--network-alias` | list | Add network-scoped alias for the container |
| `--no-healthcheck` |  | Disable any container-specified HEALTHCHECK |
| `--oom-kill-disable` |  | Disable OOM Killer |
| `--oom-score-adj` | int | Tune host's OOM preferences (-1000 to 1000) |
| `--pid` | string | PID namespace to use |
| `--pids-limit` | int | Tune container pids limit (set -1 for unlimited) |
| `--platform` | string | Set platform if server is multi-platform capable |
| `--privileged` |  | Give extended privileges to this container |
| `-p, --publish` | list | Publish a container's port(s) to the host |
| `-P, --publish-all` |  | Publish all exposed ports to random ports |
| `--pull` | string | Pull image before running ("always", "missing", "never") (default "missing") |
| `-q, --quiet` |  | Suppress the pull output |
| `--read-only` |  | Mount the container's root filesystem as read only |
| `--restart` | string | Restart policy to apply when a container exits (default "no") |
| `--rm` |  | Automatically remove the container and its associated anonymous volumes when it exits |
| `--runtime` | string | Runtime to use for this container |
| `--security-opt` | list | Security Options |
| `--shm-size` | bytes | Size of /dev/shm |
| `--sig-proxy` |  | Proxy received signals to the process (default true) |
| `--stop-signal` | string | Signal to stop the container |
| `--stop-timeout` | int | Timeout (in seconds) to stop a container |
| `--storage-opt` | list | Storage driver options for the container |
| `--sysctl` | map | Sysctl options (default map[]) |
| `--tmpfs` | list | Mount a tmpfs directory |
| `-t, --tty` |  | Allocate a pseudo-TTY |
| `--ulimit` | ulimit | Ulimit options (default []) |
| `--umask` | umask | Set umask for the container |
| `--use-api-socket` |  | Bind mount Docker API socket and required auth |
| `-u, --user` | string | Username or UID (format: <name/uid>[:<group/gid>]) |
| `--userns` | string | User namespace to use |
| `--uts` | string | UTS namespace to use |
| `-v, --volume` | list | Bind mount a volume |
| `--volume-driver` | string | Optional volume driver for the container |
| `--volumes-from` | list | Mount volumes from the specified container(s) |
| `-w, --workdir` | string | Working directory inside the container |

## docker exec

Execute a command in a running container

```
docker exec [OPTIONS] CONTAINER COMMAND [ARG...]
```
Aliases: `docker container exec`, `docker exec`

| Option | Type | Description |
|---|---|---|
| `-d, --detach` |  | Detached mode: run command in the background |
| `--detach-keys` | string | Override the key sequence for detaching a container |
| `-e, --env` | list | Set environment variables |
| `--env-file` | list | Read in a file of environment variables |
| `-i, --interactive` |  | Keep STDIN open even if not attached |
| `--privileged` |  | Give extended privileges to the command |
| `-t, --tty` |  | Allocate a pseudo-TTY |
| `-u, --user` | string | Username or UID (format: "<name/uid>[:<group/gid>]") |
| `-w, --workdir` | string | Working directory inside the container |

## docker ps

List containers

```
docker ps [OPTIONS]
```
Aliases: `docker container ls`, `docker container list`, `docker container ps`, `docker ps`

| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Show all containers (default shows just running) |
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-n, --last` | int | Show n last created containers (includes all states) (default -1) |
| `-l, --latest` |  | Show the latest created container (includes all states) |
| `--no-trunc` |  | Don't truncate output |
| `-q, --quiet` |  | Only display container IDs |
| `-s, --size` |  | Display total file sizes |

## docker build

Start a build

```
docker buildx build [OPTIONS] PATH | URL | -
```
Aliases: `docker build`, `docker builder build`, `docker image build`, `docker buildx b`

| Option | Type | Description |
|---|---|---|
| `--add-host` | strings | Add a custom host-to-IP mapping (format: "host:ip") |
| `--allow` | stringArray | Allow extra privileged entitlement (e.g., "network.host", "security.insecure", "device", "buildx.local.delete") |
| `--annotation` | stringArray | Add annotation to the image |
| `--attest` | stringArray | Attestation parameters (format: "type=sbom,generator=image") |
| `--build-arg` | stringArray | Set build-time variables |
| `--build-context` | stringArray | Additional build contexts (e.g., name=path) |
| `--builder` | string | Override the configured builder instance (default "default") |
| `--cache-from` | stringArray | External cache sources (e.g., "user/app:cache", "type=local,src=path/to/dir") |
| `--cache-to` | stringArray | Cache export destinations (e.g., "user/app:cache", "type=local,dest=path/to/dir") |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--cgroup-parent` | string | Set the parent cgroup for the "RUN" instructions during build |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | string | Name of the Dockerfile (default: "PATH/Dockerfile") |
| `--iidfile` | string | Write the image ID to a file |
| `--label` | stringArray | Set metadata for an image |
| `--load` |  | Shorthand for "--output=type=docker" |
| `--metadata-file` | string | Write build result metadata to a file |
| `--network` | string | Set the networking mode for the "RUN" instructions during build (default "default") |
| `--no-cache` |  | Do not use cache when building the image |
| `--no-cache-filter` | stringArray | Do not cache specified stages |
| `-o, --output` | stringArray | Output destination (format: "type=local,dest=path") |
| `--platform` | stringArray | Set target platform for build |
| `--policy` | stringArray | Policy configuration (format: "filename=path[,filename=path][,reset=true/false][,disabled=true/false][,strict=true/false][,log-level=level]") |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--output=type=registry,unpack=false" |
| `-q, --quiet` |  | Suppress the build output and print image ID on success |
| `--resource` | stringArray | Resource limits for build containers (format: "memory=2g", "cpu-quota=50000") |
| `--sbom` | string | Shorthand for "--attest=type=sbom" |
| `--secret` | stringArray | Secret to expose to the build (format: "id=mysecret[,src=/local/secret]") |
| `--shm-size` | bytes | Shared memory size for build containers |
| `--ssh` | stringArray | SSH agent socket or keys to expose to the build (format: "default/<id>[=<socket>/<key>[,<key>]]") |
| `-t, --tag` | stringArray | Image identifier (format: "[registry/]repository[:tag]") |
| `--target` | string | Set the target build stage to build |
| `--ulimit` | ulimit | Ulimit options (default []) |

## docker bake

Build from a file

```
docker buildx bake [OPTIONS] [TARGET...]
```
Aliases: `docker buildx bake`, `docker buildx f`

| Option | Type | Description |
|---|---|---|
| `--allow` | stringArray | Allow build to access specified resources |
| `--builder` | string | Override the configured builder instance (default "default") |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | stringArray | Build definition file |
| `-j, --jobs` | string | Set target execution behavior (format: "N" or "mode[,parallel=N]") (default "fail-fast") |
| `--list` | string | List targets or variables |
| `--load` |  | Shorthand for "--set=*.output=type=docker". Conditional. |
| `--metadata-file` | string | Write build result metadata to a file |
| `--no-cache` |  | Do not use cache when building the image |
| `--policy` | stringArray | Global policy evaluation options (format: "[disabled=true/false][,strict=true/false][,log-level=level]") |
| `--print` |  | Print the options without building |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--set=*.attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--set=*.output=type=registry". Conditional. |
| `--sbom` | string | Shorthand for "--set=*.attest=type=sbom" |
| `--set` | stringArray | Override target value (e.g., "targetpattern.key=value") |
| `--var` | stringArray | Set a variable value (e.g., "name=value") |

## docker pull

Download an image from a registry

```
docker pull [OPTIONS] NAME[:TAG|@DIGEST]
```
Aliases: `docker image pull`, `docker pull`

| Option | Type | Description |
|---|---|---|
| `-a, --all-tags` |  | Download all tagged images in the repository |
| `--platform` | string | Set platform if server is multi-platform capable |
| `-q, --quiet` |  | Suppress verbose output |

## docker push

Upload an image to a registry

```
docker push [OPTIONS] NAME[:TAG]
```
Aliases: `docker image push`, `docker push`

| Option | Type | Description |
|---|---|---|
| `-a, --all-tags` |  | Push all tags of an image to the repository |
| `--platform` | string | Push a platform-specific manifest as a single-platform image to the registry. Image index won't be pushed, meaning that other manifests, including attestations won't be preserved. 'os[/arch[/variant]]': Explicit platform (eg. linux/amd64) |
| `-q, --quiet` |  | Suppress verbose output |

## docker images

List images

```
docker images [OPTIONS] [REPOSITORY[:TAG]]
```
Aliases: `docker image ls`, `docker image list`, `docker images`

| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Show all images (default hides intermediate and dangling images) |
| `--digests` |  | Show digests |
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--no-trunc` |  | Don't truncate output |
| `-q, --quiet` |  | Only show image IDs |
| `--tree` |  | List multi-platform images as a tree (EXPERIMENTAL) |

## docker login

Authenticate to a registry.

```
docker login [OPTIONS] [SERVER]
```
| Option | Type | Description |
|---|---|---|
| `-p, --password` | string | Password or Personal Access Token (PAT), or "-" to read from stdin |
| `--password-stdin` |  | Take the Password or Personal Access Token (PAT) from stdin |
| `-u, --username` | string | Username |

## docker logout

Log out from a registry.

```
docker logout [SERVER]
```
## docker search

Search Docker Hub for images

```
docker search [OPTIONS] TERM
```
| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Pretty-print search using a Go template |
| `--limit` | int | Max number of search results |
| `--no-trunc` |  | Don't truncate output |

## docker version

Show the Docker version information

```
docker version [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |

## docker info

Display system-wide information

```
docker info [OPTIONS]
```
Aliases: `docker system info`, `docker info`

| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |

## docker builder

Extended build capabilities with BuildKit

```
docker buildx [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder dap

Start debug adapter protocol compatible debugger

```
docker buildx dap [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder dap build

Start a build

```
docker buildx dap build [OPTIONS] PATH | URL | -
```
| Option | Type | Description |
|---|---|---|
| `--add-host` | strings | Add a custom host-to-IP mapping (format: "host:ip") |
| `--allow` | stringArray | Allow extra privileged entitlement (e.g., "network.host", "security.insecure", "device", "buildx.local.delete") |
| `--annotation` | stringArray | Add annotation to the image |
| `--attest` | stringArray | Attestation parameters (format: "type=sbom,generator=image") |
| `--build-arg` | stringArray | Set build-time variables |
| `--build-context` | stringArray | Additional build contexts (e.g., name=path) |
| `--builder` | string | Override the configured builder instance (default "default") |
| `--cache-from` | stringArray | External cache sources (e.g., "user/app:cache", "type=local,src=path/to/dir") |
| `--cache-to` | stringArray | Cache export destinations (e.g., "user/app:cache", "type=local,dest=path/to/dir") |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--cgroup-parent` | string | Set the parent cgroup for the "RUN" instructions during build |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | string | Name of the Dockerfile (default: "PATH/Dockerfile") |
| `--iidfile` | string | Write the image ID to a file |
| `--label` | stringArray | Set metadata for an image |
| `--load` |  | Shorthand for "--output=type=docker" |
| `--metadata-file` | string | Write build result metadata to a file |
| `--network` | string | Set the networking mode for the "RUN" instructions during build (default "default") |
| `--no-cache` |  | Do not use cache when building the image |
| `--no-cache-filter` | stringArray | Do not cache specified stages |
| `-o, --output` | stringArray | Output destination (format: "type=local,dest=path") |
| `--platform` | stringArray | Set target platform for build |
| `--policy` | stringArray | Policy configuration (format: "filename=path[,filename=path][,reset=true/false][,disabled=true/false][,strict=true/false][,log-level=level]") |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--output=type=registry,unpack=false" |
| `-q, --quiet` |  | Suppress the build output and print image ID on success |
| `--resource` | stringArray | Resource limits for build containers (format: "memory=2g", "cpu-quota=50000") |
| `--sbom` | string | Shorthand for "--attest=type=sbom" |
| `--secret` | stringArray | Secret to expose to the build (format: "id=mysecret[,src=/local/secret]") |
| `--shm-size` | bytes | Shared memory size for build containers |
| `--ssh` | stringArray | SSH agent socket or keys to expose to the build (format: "default/<id>[=<socket>/<key>[,<key>]]") |
| `-t, --tag` | stringArray | Image identifier (format: "[registry/]repository[:tag]") |
| `--target` | string | Set the target build stage to build |
| `--ulimit` | ulimit | Ulimit options (default []) |

## docker builder history

Commands to work on build records

```
docker buildx history [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder history inspect

Inspect a build record

```
docker buildx history inspect [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--format` | string | Format the output (default "pretty") |

## docker builder history export

Export build records into Docker Desktop bundle

```
docker buildx history export [OPTIONS] [REF...]
```
| Option | Type | Description |
|---|---|---|
| `--all` |  | Export all build records for the builder |
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--finalize` |  | Ensure build records are finalized before exporting |
| `-o, --output` | string | Output file path |

## docker builder history import

Import build records into Docker Desktop

```
docker buildx history import [OPTIONS] -
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | stringArray | Import from a file path |

## docker builder history logs

Print the logs of a build record

```
docker buildx history logs [OPTIONS] [REF]
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--progress` | string | Set type of progress output (plain, rawjson, tty) (default "plain") |

## docker builder history ls

List build records

```
docker buildx history ls [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--filter` | stringArray | Provide filter values (e.g., "status=error") |
| `--format` | string | Format the output (default "table") |
| `--local` |  | List records for current repository only |
| `--no-trunc` |  | Don't truncate output |

## docker builder history open

Open a build record in Docker Desktop

```
docker buildx history open [OPTIONS] [REF]
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder history rm

Remove build records

```
docker buildx history rm [OPTIONS] [REF...]
```
| Option | Type | Description |
|---|---|---|
| `--all` |  | Remove all build records |
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder history trace

Show the OpenTelemetry trace of a build record

```
docker buildx history trace [OPTIONS] [REF]
```
| Option | Type | Description |
|---|---|---|
| `--addr` | string | Address to bind the UI server (default "127.0.0.1:0") |
| `--builder` | string | Override the configured builder instance (default "default") |
| `--compare` | string | Compare with another build record |
| `-D, --debug` |  | Enable debug logging |

## docker builder imagetools

Commands to work on images in registry

```
docker buildx imagetools [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder imagetools create

Create a new image based on source images

```
docker buildx imagetools create [OPTIONS] [SOURCE...]
```
| Option | Type | Description |
|---|---|---|
| `--annotation` | stringArray | Add annotation to the image |
| `--append` |  | Append to existing manifest |
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--dry-run` |  | Show final image instead of pushing |
| `-f, --file` | stringArray | Read source descriptor from file |
| `--metadata-file` | string | Write create result metadata to a file |
| `-p, --platform` | stringArray | Filter specified platforms of target image |
| `--prefer-index` |  | When only a single source is specified, prefer outputting an image index or manifest list instead of performing a carbon copy (default true) |
| `--progress` | string | Set type of progress output ("auto", "none", "plain", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `-t, --tag` | stringArray | Set reference for new image |

## docker builder imagetools inspect

Show details of an image in the registry

```
docker buildx imagetools inspect [OPTIONS] NAME
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--format` | string | Format the output using the given Go template |
| `--raw` |  | Show original, unformatted JSON manifest |

## docker builder policy

Commands for working with build policies

```
docker buildx policy [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder policy eval

Evaluate policy for a source

```
docker buildx policy eval [OPTIONS] source
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--fields` | strings | Fields to evaluate |
| `-f, --file` | string | Policy filename to evaluate (default "Dockerfile") |
| `--platform` | string | Target platform for policy evaluation |
| `--print` |  | Print policy output |

## docker builder policy test

Run policy tests

```
docker buildx policy test <path>
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--filename` | string | Name of the Dockerfile to validate (default "Dockerfile") |
| `--run` | string | Run only tests with name containing this substring |

## docker builder replay

Replay a build from its provenance (EXPERIMENTAL)

```
docker buildx replay [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder replay build

Rebuild an image from provenance and pinned materials

```
docker buildx replay build [OPTIONS] SUBJECT
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--dry-run` |  | Print a plan of the replay without solving or exporting |
| `--format` | string | Format dry-run output ("pretty" / "json") (default "pretty") |
| `--load` |  | Shorthand for "--output=type=docker" |
| `--network` | string | Network mode for RUN instructions ("default" / "none"; defaults to the mode of the original build) |
| `-o, --output` | stringArray | Output destination (format: "type=local,dest=path") |
| `--platform` | stringArray | Platform of the subject to replay (defaults to the only platform of the subject or the builder default platform) |
| `--progress` | string | Set type of progress output ("auto" / "plain" / "tty" / "quiet" / "rawjson") (default "auto") |
| `--push` |  | Shorthand for "--output=type=registry,unpack=false" |
| `--replay-mode` | string | Replay mode ("materials" / "frontend") (default "materials") |
| `--secret` | stringArray | Secret to expose to the replayed build (format: "id=mysecret[,src=/local/secret]") |
| `--ssh` | stringArray | SSH agent socket or keys to expose (format: "default/<id>[=<socket>/<key>[,<key>]]") |
| `-t, --tag` | stringArray | Image identifier (format: "[registry/]repository[:tag]") |

## docker builder bake

Build from a file

```
docker buildx bake [OPTIONS] [TARGET...]
```
Aliases: `docker buildx bake`, `docker buildx f`

| Option | Type | Description |
|---|---|---|
| `--allow` | stringArray | Allow build to access specified resources |
| `--builder` | string | Override the configured builder instance (default "default") |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | stringArray | Build definition file |
| `-j, --jobs` | string | Set target execution behavior (format: "N" or "mode[,parallel=N]") (default "fail-fast") |
| `--list` | string | List targets or variables |
| `--load` |  | Shorthand for "--set=*.output=type=docker". Conditional. |
| `--metadata-file` | string | Write build result metadata to a file |
| `--no-cache` |  | Do not use cache when building the image |
| `--policy` | stringArray | Global policy evaluation options (format: "[disabled=true/false][,strict=true/false][,log-level=level]") |
| `--print` |  | Print the options without building |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--set=*.attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--set=*.output=type=registry". Conditional. |
| `--sbom` | string | Shorthand for "--set=*.attest=type=sbom" |
| `--set` | stringArray | Override target value (e.g., "targetpattern.key=value") |
| `--var` | stringArray | Set a variable value (e.g., "name=value") |

## docker builder build

Start a build

```
docker buildx build [OPTIONS] PATH | URL | -
```
Aliases: `docker build`, `docker builder build`, `docker image build`, `docker buildx b`

| Option | Type | Description |
|---|---|---|
| `--add-host` | strings | Add a custom host-to-IP mapping (format: "host:ip") |
| `--allow` | stringArray | Allow extra privileged entitlement (e.g., "network.host", "security.insecure", "device", "buildx.local.delete") |
| `--annotation` | stringArray | Add annotation to the image |
| `--attest` | stringArray | Attestation parameters (format: "type=sbom,generator=image") |
| `--build-arg` | stringArray | Set build-time variables |
| `--build-context` | stringArray | Additional build contexts (e.g., name=path) |
| `--builder` | string | Override the configured builder instance (default "default") |
| `--cache-from` | stringArray | External cache sources (e.g., "user/app:cache", "type=local,src=path/to/dir") |
| `--cache-to` | stringArray | Cache export destinations (e.g., "user/app:cache", "type=local,dest=path/to/dir") |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--cgroup-parent` | string | Set the parent cgroup for the "RUN" instructions during build |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | string | Name of the Dockerfile (default: "PATH/Dockerfile") |
| `--iidfile` | string | Write the image ID to a file |
| `--label` | stringArray | Set metadata for an image |
| `--load` |  | Shorthand for "--output=type=docker" |
| `--metadata-file` | string | Write build result metadata to a file |
| `--network` | string | Set the networking mode for the "RUN" instructions during build (default "default") |
| `--no-cache` |  | Do not use cache when building the image |
| `--no-cache-filter` | stringArray | Do not cache specified stages |
| `-o, --output` | stringArray | Output destination (format: "type=local,dest=path") |
| `--platform` | stringArray | Set target platform for build |
| `--policy` | stringArray | Policy configuration (format: "filename=path[,filename=path][,reset=true/false][,disabled=true/false][,strict=true/false][,log-level=level]") |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--output=type=registry,unpack=false" |
| `-q, --quiet` |  | Suppress the build output and print image ID on success |
| `--resource` | stringArray | Resource limits for build containers (format: "memory=2g", "cpu-quota=50000") |
| `--sbom` | string | Shorthand for "--attest=type=sbom" |
| `--secret` | stringArray | Secret to expose to the build (format: "id=mysecret[,src=/local/secret]") |
| `--shm-size` | bytes | Shared memory size for build containers |
| `--ssh` | stringArray | SSH agent socket or keys to expose to the build (format: "default/<id>[=<socket>/<key>[,<key>]]") |
| `-t, --tag` | stringArray | Image identifier (format: "[registry/]repository[:tag]") |
| `--target` | string | Set the target build stage to build |
| `--ulimit` | ulimit | Ulimit options (default []) |

## docker builder create

Create a new builder instance

```
docker buildx create [OPTIONS] [CONTEXT|ENDPOINT]
```
| Option | Type | Description |
|---|---|---|
| `--append` |  | Append a node to builder instead of changing it |
| `--bootstrap` |  | Boot builder after creation |
| `--buildkitd-config` | string | BuildKit daemon config file |
| `--buildkitd-flags` | string | BuildKit daemon flags |
| `-D, --debug` |  | Enable debug logging |
| `--driver` | string | Driver to use (available: "cloud", "docker-container", "kubernetes", "remote") |
| `--driver-opt` | stringArray | Options for the driver |
| `--leave` |  | Remove a node from builder instead of changing it |
| `--name` | string | Builder instance name |
| `--node` | string | Create/modify node with given name |
| `--platform` | stringArray | Fixed platforms for current node |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |
| `--use` |  | Set the current builder instance |

## docker builder dial-stdio

Proxy current stdio streams to builder instance

```
docker buildx dial-stdio
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--platform` | string | Target platform: this is used for node selection |
| `--progress` | string | Set type of progress output ("auto", "plain", "rawjson", "tty"). Use plain to show container output (default "none") |

## docker builder du

Disk usage

```
docker buildx du
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--filter` | filter | Provide filter values |
| `--format` | string | Format the output |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |
| `--verbose` |  | Shorthand for "--format=pretty" |

## docker builder inspect

Inspect current builder instance

```
docker buildx inspect [NAME]
```
| Option | Type | Description |
|---|---|---|
| `--bootstrap` |  | Ensure builder has booted before inspecting |
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |

## docker builder ls

List builder instances

```
docker buildx ls
```
| Option | Type | Description |
|---|---|---|
| `-D, --debug` |  | Enable debug logging |
| `--format` | string | Format the output (default "table") |
| `--no-trunc` |  | Don't truncate output |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |

## docker builder prune

Remove build cache

```
docker buildx prune
```
| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Include internal/frontend images |
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--filter` | filter | Provide filter values |
| `-f, --force` |  | Do not prompt for confirmation |
| `--max-used-space` | bytes | Maximum amount of disk space allowed to keep for cache |
| `--min-free-space` | bytes | Target amount of free disk space after pruning |
| `--reserved-space` | bytes | Amount of disk space always allowed to keep for cache |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |
| `--verbose` |  | Provide a more verbose output |

## docker builder rm

Remove one or more builder instances

```
docker buildx rm [OPTIONS] [NAME...]
```
| Option | Type | Description |
|---|---|---|
| `--all-inactive` |  | Remove all inactive builders |
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `-f, --force` |  | Do not prompt for confirmation |
| `--keep-daemon` |  | Keep the BuildKit daemon running |
| `--keep-state` |  | Keep BuildKit state |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |

## docker builder stop

Stop builder instance

```
docker buildx stop [NAME]
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |

## docker builder use

Set the current builder instance

```
docker buildx use [OPTIONS] NAME
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance (default "default") |
| `-D, --debug` |  | Enable debug logging |
| `--default` |  | Set builder as default for current context |
| `--global` |  | Builder persists context changes |

## docker builder version

Show buildx version information

```
docker buildx version
```
| Option | Type | Description |
|---|---|---|
| `-D, --debug` |  | Enable debug logging |

## docker buildx

Extended build capabilities with BuildKit

```
docker buildx [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx dap

Start debug adapter protocol compatible debugger

```
docker buildx dap [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx dap build

Start a build

```
docker buildx dap build [OPTIONS] PATH | URL | -
```
| Option | Type | Description |
|---|---|---|
| `--add-host` | strings | Add a custom host-to-IP mapping (format: "host:ip") |
| `--allow` | stringArray | Allow extra privileged entitlement (e.g., "network.host", "security.insecure", "device", "buildx.local.delete") |
| `--annotation` | stringArray | Add annotation to the image |
| `--attest` | stringArray | Attestation parameters (format: "type=sbom,generator=image") |
| `--build-arg` | stringArray | Set build-time variables |
| `--build-context` | stringArray | Additional build contexts (e.g., name=path) |
| `--builder` | string | Override the configured builder instance |
| `--cache-from` | stringArray | External cache sources (e.g., "user/app:cache", "type=local,src=path/to/dir") |
| `--cache-to` | stringArray | Cache export destinations (e.g., "user/app:cache", "type=local,dest=path/to/dir") |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--cgroup-parent` | string | Set the parent cgroup for the "RUN" instructions during build |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | string | Name of the Dockerfile (default: "PATH/Dockerfile") |
| `--iidfile` | string | Write the image ID to a file |
| `--label` | stringArray | Set metadata for an image |
| `--load` |  | Shorthand for "--output=type=docker" |
| `--metadata-file` | string | Write build result metadata to a file |
| `--network` | string | Set the networking mode for the "RUN" instructions during build (default "default") |
| `--no-cache` |  | Do not use cache when building the image |
| `--no-cache-filter` | stringArray | Do not cache specified stages |
| `-o, --output` | stringArray | Output destination (format: "type=local,dest=path") |
| `--platform` | stringArray | Set target platform for build |
| `--policy` | stringArray | Policy configuration (format: "filename=path[,filename=path][,reset=true/false][,disabled=true/false][,strict=true/false][,log-level=level]") |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--output=type=registry,unpack=false" |
| `-q, --quiet` |  | Suppress the build output and print image ID on success |
| `--resource` | stringArray | Resource limits for build containers (format: "memory=2g", "cpu-quota=50000") |
| `--sbom` | string | Shorthand for "--attest=type=sbom" |
| `--secret` | stringArray | Secret to expose to the build (format: "id=mysecret[,src=/local/secret]") |
| `--shm-size` | bytes | Shared memory size for build containers |
| `--ssh` | stringArray | SSH agent socket or keys to expose to the build (format: "default/<id>[=<socket>/<key>[,<key>]]") |
| `-t, --tag` | stringArray | Image identifier (format: "[registry/]repository[:tag]") |
| `--target` | string | Set the target build stage to build |
| `--ulimit` | ulimit | Ulimit options (default []) |

## docker buildx history

Commands to work on build records

```
docker buildx history [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx history inspect

Inspect a build record

```
docker buildx history inspect [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--format` | string | Format the output (default "pretty") |

## docker buildx history export

Export build records into Docker Desktop bundle

```
docker buildx history export [OPTIONS] [REF...]
```
| Option | Type | Description |
|---|---|---|
| `--all` |  | Export all build records for the builder |
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--finalize` |  | Ensure build records are finalized before exporting |
| `-o, --output` | string | Output file path |

## docker buildx history import

Import build records into Docker Desktop

```
docker buildx history import [OPTIONS] -
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | stringArray | Import from a file path |

## docker buildx history logs

Print the logs of a build record

```
docker buildx history logs [OPTIONS] [REF]
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--progress` | string | Set type of progress output (plain, rawjson, tty) (default "plain") |

## docker buildx history ls

List build records

```
docker buildx history ls [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--filter` | stringArray | Provide filter values (e.g., "status=error") |
| `--format` | string | Format the output (default "table") |
| `--local` |  | List records for current repository only |
| `--no-trunc` |  | Don't truncate output |

## docker buildx history open

Open a build record in Docker Desktop

```
docker buildx history open [OPTIONS] [REF]
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx history rm

Remove build records

```
docker buildx history rm [OPTIONS] [REF...]
```
| Option | Type | Description |
|---|---|---|
| `--all` |  | Remove all build records |
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx history trace

Show the OpenTelemetry trace of a build record

```
docker buildx history trace [OPTIONS] [REF]
```
| Option | Type | Description |
|---|---|---|
| `--addr` | string | Address to bind the UI server (default "127.0.0.1:0") |
| `--builder` | string | Override the configured builder instance |
| `--compare` | string | Compare with another build record |
| `-D, --debug` |  | Enable debug logging |

## docker buildx imagetools

Commands to work on images in registry

```
docker buildx imagetools [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx imagetools create

Create a new image based on source images

```
docker buildx imagetools create [OPTIONS] [SOURCE...]
```
| Option | Type | Description |
|---|---|---|
| `--annotation` | stringArray | Add annotation to the image |
| `--append` |  | Append to existing manifest |
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--dry-run` |  | Show final image instead of pushing |
| `-f, --file` | stringArray | Read source descriptor from file |
| `--metadata-file` | string | Write create result metadata to a file |
| `-p, --platform` | stringArray | Filter specified platforms of target image |
| `--prefer-index` |  | When only a single source is specified, prefer outputting an image index or manifest list instead of performing a carbon copy (default true) |
| `--progress` | string | Set type of progress output ("auto", "none", "plain", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `-t, --tag` | stringArray | Set reference for new image |

## docker buildx imagetools inspect

Show details of an image in the registry

```
docker buildx imagetools inspect [OPTIONS] NAME
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--format` | string | Format the output using the given Go template |
| `--raw` |  | Show original, unformatted JSON manifest |

## docker buildx policy

Commands for working with build policies

```
docker buildx policy [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx policy eval

Evaluate policy for a source

```
docker buildx policy eval [OPTIONS] source
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--fields` | strings | Fields to evaluate |
| `-f, --file` | string | Policy filename to evaluate (default "Dockerfile") |
| `--platform` | string | Target platform for policy evaluation |
| `--print` |  | Print policy output |

## docker buildx policy test

Run policy tests

```
docker buildx policy test <path>
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--filename` | string | Name of the Dockerfile to validate (default "Dockerfile") |
| `--run` | string | Run only tests with name containing this substring |

## docker buildx replay

Replay a build from its provenance (EXPERIMENTAL)

```
docker buildx replay [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx replay build

Rebuild an image from provenance and pinned materials

```
docker buildx replay build [OPTIONS] SUBJECT
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--dry-run` |  | Print a plan of the replay without solving or exporting |
| `--format` | string | Format dry-run output ("pretty" / "json") (default "pretty") |
| `--load` |  | Shorthand for "--output=type=docker" |
| `--network` | string | Network mode for RUN instructions ("default" / "none"; defaults to the mode of the original build) |
| `-o, --output` | stringArray | Output destination (format: "type=local,dest=path") |
| `--platform` | stringArray | Platform of the subject to replay (defaults to the only platform of the subject or the builder default platform) |
| `--progress` | string | Set type of progress output ("auto" / "plain" / "tty" / "quiet" / "rawjson") (default "auto") |
| `--push` |  | Shorthand for "--output=type=registry,unpack=false" |
| `--replay-mode` | string | Replay mode ("materials" / "frontend") (default "materials") |
| `--secret` | stringArray | Secret to expose to the replayed build (format: "id=mysecret[,src=/local/secret]") |
| `--ssh` | stringArray | SSH agent socket or keys to expose (format: "default/<id>[=<socket>/<key>[,<key>]]") |
| `-t, --tag` | stringArray | Image identifier (format: "[registry/]repository[:tag]") |

## docker buildx bake

Build from a file

```
docker buildx bake [OPTIONS] [TARGET...]
```
Aliases: `docker buildx bake`, `docker buildx f`

| Option | Type | Description |
|---|---|---|
| `--allow` | stringArray | Allow build to access specified resources |
| `--builder` | string | Override the configured builder instance |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | stringArray | Build definition file |
| `-j, --jobs` | string | Set target execution behavior (format: "N" or "mode[,parallel=N]") (default "fail-fast") |
| `--list` | string | List targets or variables |
| `--load` |  | Shorthand for "--set=*.output=type=docker". Conditional. |
| `--metadata-file` | string | Write build result metadata to a file |
| `--no-cache` |  | Do not use cache when building the image |
| `--policy` | stringArray | Global policy evaluation options (format: "[disabled=true/false][,strict=true/false][,log-level=level]") |
| `--print` |  | Print the options without building |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--set=*.attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--set=*.output=type=registry". Conditional. |
| `--sbom` | string | Shorthand for "--set=*.attest=type=sbom" |
| `--set` | stringArray | Override target value (e.g., "targetpattern.key=value") |
| `--var` | stringArray | Set a variable value (e.g., "name=value") |

## docker buildx build

Start a build

```
docker buildx build [OPTIONS] PATH | URL | -
```
Aliases: `docker build`, `docker builder build`, `docker image build`, `docker buildx b`

| Option | Type | Description |
|---|---|---|
| `--add-host` | strings | Add a custom host-to-IP mapping (format: "host:ip") |
| `--allow` | stringArray | Allow extra privileged entitlement (e.g., "network.host", "security.insecure", "device", "buildx.local.delete") |
| `--annotation` | stringArray | Add annotation to the image |
| `--attest` | stringArray | Attestation parameters (format: "type=sbom,generator=image") |
| `--build-arg` | stringArray | Set build-time variables |
| `--build-context` | stringArray | Additional build contexts (e.g., name=path) |
| `--builder` | string | Override the configured builder instance |
| `--cache-from` | stringArray | External cache sources (e.g., "user/app:cache", "type=local,src=path/to/dir") |
| `--cache-to` | stringArray | Cache export destinations (e.g., "user/app:cache", "type=local,dest=path/to/dir") |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--cgroup-parent` | string | Set the parent cgroup for the "RUN" instructions during build |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | string | Name of the Dockerfile (default: "PATH/Dockerfile") |
| `--iidfile` | string | Write the image ID to a file |
| `--label` | stringArray | Set metadata for an image |
| `--load` |  | Shorthand for "--output=type=docker" |
| `--metadata-file` | string | Write build result metadata to a file |
| `--network` | string | Set the networking mode for the "RUN" instructions during build (default "default") |
| `--no-cache` |  | Do not use cache when building the image |
| `--no-cache-filter` | stringArray | Do not cache specified stages |
| `-o, --output` | stringArray | Output destination (format: "type=local,dest=path") |
| `--platform` | stringArray | Set target platform for build |
| `--policy` | stringArray | Policy configuration (format: "filename=path[,filename=path][,reset=true/false][,disabled=true/false][,strict=true/false][,log-level=level]") |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--output=type=registry,unpack=false" |
| `-q, --quiet` |  | Suppress the build output and print image ID on success |
| `--resource` | stringArray | Resource limits for build containers (format: "memory=2g", "cpu-quota=50000") |
| `--sbom` | string | Shorthand for "--attest=type=sbom" |
| `--secret` | stringArray | Secret to expose to the build (format: "id=mysecret[,src=/local/secret]") |
| `--shm-size` | bytes | Shared memory size for build containers |
| `--ssh` | stringArray | SSH agent socket or keys to expose to the build (format: "default/<id>[=<socket>/<key>[,<key>]]") |
| `-t, --tag` | stringArray | Image identifier (format: "[registry/]repository[:tag]") |
| `--target` | string | Set the target build stage to build |
| `--ulimit` | ulimit | Ulimit options (default []) |

## docker buildx create

Create a new builder instance

```
docker buildx create [OPTIONS] [CONTEXT|ENDPOINT]
```
| Option | Type | Description |
|---|---|---|
| `--append` |  | Append a node to builder instead of changing it |
| `--bootstrap` |  | Boot builder after creation |
| `--buildkitd-config` | string | BuildKit daemon config file |
| `--buildkitd-flags` | string | BuildKit daemon flags |
| `-D, --debug` |  | Enable debug logging |
| `--driver` | string | Driver to use (available: "cloud", "docker-container", "kubernetes", "remote") |
| `--driver-opt` | stringArray | Options for the driver |
| `--leave` |  | Remove a node from builder instead of changing it |
| `--name` | string | Builder instance name |
| `--node` | string | Create/modify node with given name |
| `--platform` | stringArray | Fixed platforms for current node |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |
| `--use` |  | Set the current builder instance |

## docker buildx dial-stdio

Proxy current stdio streams to builder instance

```
docker buildx dial-stdio
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--platform` | string | Target platform: this is used for node selection |
| `--progress` | string | Set type of progress output ("auto", "plain", "rawjson", "tty"). Use plain to show container output (default "none") |

## docker buildx du

Disk usage

```
docker buildx du
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--filter` | filter | Provide filter values |
| `--format` | string | Format the output |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |
| `--verbose` |  | Shorthand for "--format=pretty" |

## docker buildx inspect

Inspect current builder instance

```
docker buildx inspect [NAME]
```
| Option | Type | Description |
|---|---|---|
| `--bootstrap` |  | Ensure builder has booted before inspecting |
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |

## docker buildx ls

List builder instances

```
docker buildx ls
```
| Option | Type | Description |
|---|---|---|
| `-D, --debug` |  | Enable debug logging |
| `--format` | string | Format the output (default "table") |
| `--no-trunc` |  | Don't truncate output |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |

## docker buildx prune

Remove build cache

```
docker buildx prune
```
| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Include internal/frontend images |
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--filter` | filter | Provide filter values |
| `-f, --force` |  | Do not prompt for confirmation |
| `--max-used-space` | bytes | Maximum amount of disk space allowed to keep for cache |
| `--min-free-space` | bytes | Target amount of free disk space after pruning |
| `--reserved-space` | bytes | Amount of disk space always allowed to keep for cache |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |
| `--verbose` |  | Provide a more verbose output |

## docker buildx rm

Remove one or more builder instances

```
docker buildx rm [OPTIONS] [NAME...]
```
| Option | Type | Description |
|---|---|---|
| `--all-inactive` |  | Remove all inactive builders |
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `-f, --force` |  | Do not prompt for confirmation |
| `--keep-daemon` |  | Keep the BuildKit daemon running |
| `--keep-state` |  | Keep BuildKit state |
| `--timeout` | duration | Override the default timeout for loading builder status (default 20s) |

## docker buildx stop

Stop builder instance

```
docker buildx stop [NAME]
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |

## docker buildx use

Set the current builder instance

```
docker buildx use [OPTIONS] NAME
```
| Option | Type | Description |
|---|---|---|
| `--builder` | string | Override the configured builder instance |
| `-D, --debug` |  | Enable debug logging |
| `--default` |  | Set builder as default for current context |
| `--global` |  | Builder persists context changes |

## docker buildx version

Show buildx version information

```
docker buildx version
```
| Option | Type | Description |
|---|---|---|
| `-D, --debug` |  | Enable debug logging |

## docker checkpoint

Manage checkpoints

```
docker checkpoint COMMAND
```
## docker checkpoint create

Create a checkpoint from a running container

```
docker checkpoint create [OPTIONS] CONTAINER CHECKPOINT
```
| Option | Type | Description |
|---|---|---|
| `--checkpoint-dir` | string | Use a custom checkpoint storage directory |
| `--leave-running` |  | Leave the container running after checkpoint |

## docker checkpoint ls

List checkpoints for a container

```
docker checkpoint ls [OPTIONS] CONTAINER
```
Aliases: `docker checkpoint ls`, `docker checkpoint list`

| Option | Type | Description |
|---|---|---|
| `--checkpoint-dir` | string | Use a custom checkpoint storage directory |

## docker checkpoint rm

Remove a checkpoint

```
docker checkpoint rm [OPTIONS] CONTAINER CHECKPOINT
```
Aliases: `docker checkpoint rm`, `docker checkpoint remove`

| Option | Type | Description |
|---|---|---|
| `--checkpoint-dir` | string | Use a custom checkpoint storage directory |

## docker compose

Define and run multi-container applications with Docker

```
docker compose [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--all-resources` |  | Include all resources, even those not used by services |
| `--ansi` | string | Control when to print ANSI control characters ("never"/"always"/"auto") (default "auto") |
| `--compatibility` |  | Run compose in backward compatibility mode |
| `--dry-run` |  | Execute command in dry run mode |
| `--env-file` | stringArray | Specify an alternate environment file |
| `-f, --file` | stringArray | Compose configuration files |
| `--parallel` | int | Control max parallelism, -1 for unlimited (default -1) |
| `--profile` | stringArray | Specify a profile to enable |
| `--progress` | string | Set type of progress output (auto, tty, plain, json, quiet) |
| `--project-directory` | string | Specify an alternate working directory (default: the path of the, first specified, Compose file) |
| `-p, --project-name` | string | Project name |

## docker compose bridge

Convert compose files into another model

```
docker compose bridge [OPTIONS] COMMAND
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |

## docker compose bridge convert

Convert compose files to Kubernetes manifests, Helm charts, or another model

```
docker compose bridge convert
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `-o, --output` | string | The output directory for the Kubernetes resources (default "out") |
| `--templates` | string | Directory containing transformation templates |
| `-t, --transformation` | stringArray | Transformation to apply to compose model (default: docker/compose-bridge-kubernetes) |
| `-y, --yes` |  | Assume "yes" to the output directory overwrite prompt. For scripts/CI, where no interactive confirmation is possible |

## docker compose attach

Attach local standard input, output, and error streams to a service's running container

```
docker compose attach [OPTIONS] SERVICE
```
| Option | Type | Description |
|---|---|---|
| `--detach-keys` | string | Override the key sequence for detaching from a container. |
| `--dry-run` |  | Execute command in dry run mode |
| `--index` | int | index of the container if service has multiple replicas. |
| `--no-stdin` |  | Do not attach STDIN |
| `--sig-proxy` |  | Proxy all received signals to the process (default true) |

## docker compose build

Build or rebuild services

```
docker compose build [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--build-arg` | stringArray | Set build-time variables for services |
| `--builder` | string | Set builder to use |
| `--check` |  | Check build configuration |
| `--dry-run` |  | Execute command in dry run mode |
| `-m, --memory` | bytes | Set memory limit for the build container. Not supported by BuildKit. |
| `--no-cache` |  | Do not use cache when building the image |
| `--print` |  | Print equivalent bake file |
| `--provenance` | string | Add a provenance attestation |
| `--pull` |  | Always attempt to pull a newer version of the image |
| `--push` |  | Push service images |
| `-q, --quiet` |  | Suppress the build output |
| `--sbom` | string | Add a SBOM attestation |
| `--ssh` | string | Set SSH authentications used when building service images. (use 'default' for using your default SSH Agent) |
| `--with-dependencies` |  | Also build dependencies (transitively) |

## docker compose commit

Create a new image from a service container's changes

```
docker compose commit [OPTIONS] SERVICE [REPOSITORY[:TAG]]
```
| Option | Type | Description |
|---|---|---|
| `-a, --author` | string | Author (e.g., "John Hannibal Smith <hannibal@a-team.com>") |
| `-c, --change` | list | Apply Dockerfile instruction to the created image |
| `--dry-run` |  | Execute command in dry run mode |
| `--index` | int | index of the container if service has multiple replicas. |
| `-m, --message` | string | Commit message |
| `-p, --pause` |  | Pause container during commit (default true) |

## docker compose config

Parse, resolve and render compose file in canonical format

```
docker compose config [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--environment` |  | Print environment used for interpolation. |
| `--format` | string | Format the output. Values: [yaml / json] |
| `--hash` | string | Print the service config hash, one per line. |
| `--images` |  | Print the image names, one per line. |
| `--lock-image-digests` |  | Produces an override file with image digests |
| `--models` |  | Print the model names, one per line. |
| `--networks` |  | Print the network names, one per line. |
| `--no-consistency` |  | Don't check model consistency - warning: may produce invalid Compose output |
| `--no-env-resolution` |  | Don't resolve service env files |
| `--no-interpolate` |  | Don't interpolate environment variables |
| `--no-normalize` |  | Don't normalize compose model |
| `--no-path-resolution` |  | Don't resolve file paths |
| `-o, --output` | string | Save to file (default to stdout) |
| `--profiles` |  | Print the profile names, one per line. |
| `-q, --quiet` |  | Only validate the configuration, don't print anything |
| `--resolve-image-digests` |  | Pin image tags to digests |
| `--services` |  | Print the service names, one per line. |
| `--variables` |  | Print model variables and default values. |
| `--volumes` |  | Print the volume names, one per line. |

## docker compose cp

docker compose cp [OPTIONS] SRC_PATH|- SERVICE:DEST_PATH

```
docker compose cp [OPTIONS] SERVICE:SRC_PATH DEST_PATH|-
```
| Option | Type | Description |
|---|---|---|
| `--all` |  | Include containers created by the run command |
| `-a, --archive` |  | Archive mode (copy all uid/gid information) |
| `--dry-run` |  | Execute command in dry run mode |
| `-L, --follow-link` |  | Always follow symbol link in SRC_PATH |
| `--index` | int | Index of the container if service has multiple replicas |

## docker compose create

Creates containers for a service

```
docker compose create [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--build` |  | Build images before starting containers |
| `--dry-run` |  | Execute command in dry run mode |
| `--force-recreate` |  | Recreate containers even if their configuration and image haven't changed |
| `--no-build` |  | Don't build an image, even if it's policy |
| `--no-recreate` |  | If containers already exist, don't recreate them. Incompatible with --force-recreate. |
| `--pull` | string | Pull image before running ("always"/"missing"/"never"/"build") (default "policy") |
| `--quiet-pull` |  | Pull without printing progress information |
| `--remove-orphans` |  | Remove containers for services not defined in the Compose file |
| `--scale` | scale | Scale SERVICE to NUM instances. Overrides the scale setting in the Compose file if present. |
| `-y, --yes` |  | Assume "yes" as answer to all prompts and run non-interactively |

## docker compose down

Stop and remove containers, networks

```
docker compose down [OPTIONS] [SERVICES]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--remove-orphans` |  | Remove containers for services not defined in the Compose file |
| `--rmi` | string | Remove images used by services. "local" remove only images that don't have a custom tag ("local"/"all") |
| `-t, --timeout` | int | Specify a shutdown timeout in seconds |
| `-v, --volumes` |  | Remove named volumes declared in the "volumes" section of the Compose file and anonymous volumes attached to containers |

## docker compose events

Receive real time events from containers

```
docker compose events [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--json` |  | Output events as a stream of json objects |
| `--since` | string | Show all events created since timestamp |
| `--until` | string | Stream events until this timestamp |

## docker compose exec

Execute a command in a running container

```
docker compose exec [OPTIONS] SERVICE COMMAND [ARGS...]
```
| Option | Type | Description |
|---|---|---|
| `-d, --detach` |  | Detached mode: Run command in the background |
| `--dry-run` |  | Execute command in dry run mode |
| `-e, --env` | stringArray | Set environment variables |
| `--index` | int | Index of the container if service has multiple replicas |
| `-T, --no-tty` |  | Disable pseudo-TTY allocation. By default 'docker compose exec' allocates a TTY. (default true) |
| `--privileged` |  | Give extended privileges to the process |
| `-u, --user` | string | Run the command as this user |
| `-w, --workdir` | string | Path to workdir directory for this command |

## docker compose export

Export a service container's filesystem as a tar archive

```
docker compose export [OPTIONS] SERVICE
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--index` | int | index of the container if service has multiple replicas. |
| `-o, --output` | string | Write to a file, instead of STDOUT |

## docker compose images

List images used by the created containers

```
docker compose images [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--format` | string | Format the output. Values: [table / json] (default "table") |
| `-q, --quiet` |  | Only display IDs |

## docker compose kill

Force stop service containers

```
docker compose kill [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--remove-orphans` |  | Remove containers for services not defined in the Compose file |
| `-s, --signal` | string | SIGNAL to send to the container (default "SIGKILL") |

## docker compose logs

View output from containers

```
docker compose logs [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `-f, --follow` |  | Follow log output |
| `--index` | int | index of the container if service has multiple replicas |
| `--no-color` |  | Produce monochrome output |
| `--no-log-prefix` |  | Don't print prefix in logs |
| `--since` | string | Show logs since timestamp (e.g. 2013-01-02T13:23:37Z) or relative (e.g. 42m for 42 minutes) |
| `-n, --tail` | string | Number of lines to show from the end of the logs for each container (default "all") |
| `-t, --timestamps` |  | Show timestamps |
| `--until` | string | Show logs before a timestamp (e.g. 2013-01-02T13:23:37Z) or relative (e.g. 42m for 42 minutes) |

## docker compose ls

List running compose projects

```
docker compose ls [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Show all stopped Compose projects |
| `--dry-run` |  | Execute command in dry run mode |
| `--filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format the output. Values: [table / json] (default "table") |
| `-q, --quiet` |  | Only display project names |

## docker compose pause

Pause services

```
docker compose pause [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |

## docker compose port

List port mappings or print the public port for a specific mapping for the service

```
docker compose port [OPTIONS] SERVICE [PRIVATE_PORT]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--index` | int | Index of the container if service has multiple replicas |
| `--protocol` | string | tcp or udp (default "tcp") |

## docker compose ps

List containers

```
docker compose ps [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Show all stopped containers (including those created by the run command) |
| `--dry-run` |  | Execute command in dry run mode |
| `--filter` | string | Filter services by a property (supported filters: status) |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--no-trunc` |  | Don't truncate output |
| `--orphans` |  | Include orphaned services (not declared by project) (default true) |
| `-q, --quiet` |  | Only display IDs |
| `--services` |  | Display services |
| `--status` | stringArray | Filter services by status. Values: [paused / restarting / removing / running / dead / created / exited] |

## docker compose publish

Publish compose application

```
docker compose publish [OPTIONS] REPOSITORY[:TAG]
```
| Option | Type | Description |
|---|---|---|
| `--app` |  | Published compose application (includes referenced images) |
| `--dry-run` |  | Execute command in dry run mode |
| `--oci-version` | string | OCI image/artifact specification version (automatically determined by default) |
| `--resolve-image-digests` |  | Pin image tags to digests |
| `--with-env` |  | Include environment variables in the published OCI artifact |
| `-y, --yes` |  | Assume "yes" as answer to all prompts |

## docker compose pull

Pull service images

```
docker compose pull [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--ignore-buildable` |  | Ignore images that can be built |
| `--ignore-pull-failures` |  | Pull what it can and ignores images with pull failures |
| `--include-deps` |  | Also pull services declared as dependencies |
| `--policy` | string | Apply pull policy ("missing"/"always") |
| `-q, --quiet` |  | Pull without printing progress information |

## docker compose push

Push service images

```
docker compose push [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--ignore-missing` |  | Skip images that are not available locally instead of failing to push them |
| `--include-deps` |  | Also push images of services declared as dependencies |
| `-q, --quiet` |  | Push without printing progress information |

## docker compose restart

Restart service containers

```
docker compose restart [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--no-deps` |  | Don't restart dependent services |
| `-t, --timeout` | int | Specify a shutdown timeout in seconds |

## docker compose rm

Removes stopped service containers

```
docker compose rm [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `-f, --force` |  | Don't ask to confirm removal |
| `-s, --stop` |  | Stop the containers, if required, before removing |
| `-v, --volumes` |  | Remove any anonymous volumes attached to containers |

## docker compose run

Run a one-off command on a service

```
docker compose run [OPTIONS] SERVICE [COMMAND] [ARGS...]
```
| Option | Type | Description |
|---|---|---|
| `--build` |  | Build image before starting container |
| `--cap-add` | list | Add Linux capabilities |
| `--cap-drop` | list | Drop Linux capabilities |
| `-d, --detach` |  | Run container in background and print container ID |
| `--dry-run` |  | Execute command in dry run mode |
| `--entrypoint` | string | Override the entrypoint of the image |
| `-e, --env` | stringArray | Set environment variables |
| `--env-from-file` | stringArray | Set environment variables from file |
| `-i, --interactive` |  | Keep STDIN open even if not attached (default true) |
| `-l, --label` | stringArray | Add or override a label |
| `--name` | string | Assign a name to the container |
| `--no-deps` |  | Don't start linked services |
| `--no-recreate` |  | If dependent containers already exist, don't recreate them, even if their configuration diverged |
| `-T, --no-tty` |  | Disable pseudo-TTY allocation (default: auto-detected) (default true) |
| `-p, --publish` | stringArray | Publish a container's port(s) to the host |
| `--pull` | string | Pull image before running ("always"/"missing"/"never") (default "policy") |
| `-q, --quiet` |  | Don't print anything to STDOUT |
| `--quiet-build` |  | Suppress progress output from the build process |
| `--quiet-pull` |  | Pull without printing progress information |
| `--remove-orphans` |  | Remove containers for services not defined in the Compose file |
| `--rm` |  | Automatically remove the container when it exits |
| `-P, --service-ports` |  | Run command with all service's ports enabled and mapped to the host |
| `--use-aliases` |  | Use the service's network useAliases in the network(s) the container connects to |
| `-u, --user` | string | Run as specified username or uid |
| `-v, --volume` | stringArray | Bind mount a volume |
| `-w, --workdir` | string | Working directory inside the container |

## docker compose scale

Scale services

```
docker compose scale [SERVICE=REPLICAS...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--no-deps` |  | Don't start linked services |

## docker compose start

Start services

```
docker compose start [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--wait` |  | Wait for services to be running/healthy. Implies detached mode. |
| `--wait-timeout` | int | Maximum duration in seconds to wait for the project to be running/healthy |

## docker compose stats

Display a live stream of container(s) resource usage statistics

```
docker compose stats [OPTIONS] [SERVICE]
```
| Option | Type | Description |
|---|---|---|
| `--aggregate` |  | Show one line per project, summing the resource usage of its containers (only 'table' and 'json' formats) |
| `-a, --all` |  | Show all containers (default shows just running) |
| `--all-projects` |  | Show the containers of all projects instead of the current one, with their project (only 'table' and 'json' formats) |
| `--dry-run` |  | Execute command in dry run mode |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/engine/cli/formatting/ for more information about formatting output with templates |
| `--no-stream` |  | Disable streaming stats and only pull the first result |
| `--no-trunc` |  | Do not truncate output |

## docker compose stop

Stop services

```
docker compose stop [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `-t, --timeout` | int | Specify a shutdown timeout in seconds |

## docker compose top

Display the running processes

```
docker compose top [SERVICES...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |

## docker compose unpause

Unpause services

```
docker compose unpause [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |

## docker compose up

Create and start containers

```
docker compose up [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--abort-on-container-exit` |  | Stops all containers if any container was stopped. Incompatible with -d |
| `--abort-on-container-failure` |  | Stops all containers if any container exited with failure. Incompatible with -d |
| `--always-recreate-deps` |  | Recreate dependent containers. Incompatible with --no-recreate. |
| `--attach` | stringArray | Restrict attaching to the specified services. Incompatible with --attach-dependencies. |
| `--attach-dependencies` |  | Automatically attach to log output of dependent services |
| `--build` |  | Build images before starting containers |
| `-d, --detach` |  | Detached mode: Run containers in the background |
| `--dry-run` |  | Execute command in dry run mode |
| `--exit-code-from` | string | Return the exit code of the selected service container. Implies --abort-on-container-exit |
| `--force-recreate` |  | Recreate containers even if their configuration and image haven't changed |
| `--menu` |  | Enable interactive shortcuts when running attached. Incompatible with --detach. Can also be enable/disable by setting COMPOSE_MENU environment var. |
| `--no-attach` | stringArray | Do not attach (stream logs) to the specified services |
| `--no-build` |  | Don't build an image, even if it's policy |
| `--no-color` |  | Produce monochrome output |
| `--no-deps` |  | Don't start linked services |
| `--no-log-prefix` |  | Don't print prefix in logs |
| `--no-recreate` |  | If containers already exist, don't recreate them. Incompatible with --force-recreate. |
| `--no-start` |  | Don't start the services after creating them |
| `--pull` | string | Pull image before running ("always"/"missing"/"never") (default "policy") |
| `--quiet-build` |  | Suppress the build output |
| `--quiet-pull` |  | Pull without printing progress information |
| `--remove-orphans` |  | Remove containers for services not defined in the Compose file |
| `-V, --renew-anon-volumes` |  | Recreate anonymous volumes instead of retrieving data from the previous containers |
| `--scale` | scale | Scale SERVICE to NUM instances. Overrides the scale setting in the Compose file if present. |
| `-t, --timeout` | int | Use this timeout in seconds for container shutdown when attached or when containers are already running |
| `--timestamps` |  | Show timestamps |
| `--wait` |  | Wait for services to be running/healthy. Implies detached mode. |
| `--wait-timeout` | int | Maximum duration in seconds to wait for the project to be running/healthy |
| `-w, --watch` |  | Watch source code and rebuild/refresh containers when files are updated. |
| `-y, --yes` |  | Assume "yes" as answer to all prompts and run non-interactively |

## docker compose version

Show the Docker Compose version information

```
docker compose version [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `-f, --format` | string | Format the output. Values: [pretty / json]. (Default: pretty) |
| `--short` |  | Shows only Compose's version number |

## docker compose volumes

List volumes

```
docker compose volumes [OPTIONS] [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates (default "table") |
| `-q, --quiet` |  | Only display volume names |

## docker compose wait

Block until containers of all (or specified) services stop.

```
docker compose wait SERVICE [SERVICE...] [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--down-project` |  | Drops project when the first container stops |
| `--dry-run` |  | Execute command in dry run mode |

## docker compose watch

Watch build context for service and rebuild/refresh containers when files are updated

```
docker compose watch [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `--dry-run` |  | Execute command in dry run mode |
| `--no-up` |  | Do not build & start services before watching |
| `--prune` |  | Prune dangling images on rebuild (default true) |
| `--quiet` |  | hide build output |

## docker container

Manage containers

```
docker container COMMAND
```
## docker container attach

Attach local standard input, output, and error streams to a running container

```
docker container attach [OPTIONS] CONTAINER
```
Aliases: `docker container attach`, `docker attach`

| Option | Type | Description |
|---|---|---|
| `--detach-keys` | string | Override the key sequence for detaching a container |
| `--no-stdin` |  | Do not attach STDIN |
| `--sig-proxy` |  | Proxy all received signals to the process (default true) |

## docker container commit

Create a new image from a container's changes

```
docker container commit [OPTIONS] CONTAINER [REPOSITORY[:TAG]]
```
Aliases: `docker container commit`, `docker commit`

| Option | Type | Description |
|---|---|---|
| `-a, --author` | string | Author (e.g., "John Hannibal Smith <hannibal@a-team.com>") |
| `-c, --change` | list | Apply Dockerfile instruction to the created image |
| `-m, --message` | string | Commit message |
| `--no-pause` |  | Disable pausing container during commit |

## docker container cp

docker cp [OPTIONS] SRC_PATH|- CONTAINER:DEST_PATH

```
docker container cp [OPTIONS] CONTAINER:SRC_PATH DEST_PATH|-
```
Aliases: `docker container cp`, `docker cp`

| Option | Type | Description |
|---|---|---|
| `-a, --archive` |  | Archive mode (copy all uid/gid information) |
| `-L, --follow-link` |  | Always follow symlinks in SRC_PATH |
| `-q, --quiet` |  | Suppress progress output during copy. Progress output is automatically suppressed if no terminal is attached |

## docker container create

Create a new container

```
docker container create [OPTIONS] IMAGE [COMMAND] [ARG...]
```
Aliases: `docker container create`, `docker create`

| Option | Type | Description |
|---|---|---|
| `--add-host` | list | Add a custom host-to-IP mapping (host:ip) |
| `--annotation` | map | Add an annotation to the container (passed through to the OCI runtime) (default map[]) |
| `-a, --attach` | list | Attach to STDIN, STDOUT or STDERR between 10 and 1000, or 0 to disable (default 0) |
| `--blkio-weight-device` | list | Block IO weight (relative device weight) (default []) |
| `--cap-add` | list | Add Linux capabilities |
| `--cap-drop` | list | Drop Linux capabilities |
| `--cgroup-parent` | string | Optional parent cgroup for the container |
| `--cgroupns` | string | Cgroup namespace to use (host/private) 'host':    Run the container in the Docker host's cgroup namespace 'private': Run the container in its own private cgroup namespace '':        Use the cgroup namespace as configured by the default-cgroupns-mode option on the daemon (default) |
| `--cidfile` | string | Write the container ID to the file |
| `--cpu-count` | int | CPU count (Windows only) |
| `--cpu-percent` | int | CPU percent (Windows only) |
| `--cpu-period` | int | Limit CPU CFS (Completely Fair Scheduler) period |
| `--cpu-quota` | int | Limit CPU CFS (Completely Fair Scheduler) quota |
| `--cpu-rt-period` | int | Limit CPU real-time period in microseconds |
| `--cpu-rt-runtime` | int | Limit CPU real-time runtime in microseconds |
| `-c, --cpu-shares` | int | CPU shares (relative weight) |
| `--cpus` | decimal | Number of CPUs |
| `--cpuset-cpus` | string | CPUs in which to allow execution (0-3, 0,1) |
| `--cpuset-mems` | string | MEMs in which to allow execution (0-3, 0,1) |
| `--device` | list | Add a host device to the container |
| `--device-cgroup-rule` | list | Add a rule to the cgroup allowed devices list |
| `--device-read-bps` | list | Limit read rate (bytes per second) from a device (default []) |
| `--device-read-iops` | list | Limit read rate (IO per second) from a device (default []) |
| `--device-write-bps` | list | Limit write rate (bytes per second) to a device (default []) |
| `--device-write-iops` | list | Limit write rate (IO per second) to a device (default []) |
| `--dns` | list | Set custom DNS servers |
| `--dns-option` | list | Set DNS options |
| `--dns-search` | list | Set custom DNS search domains |
| `--domainname` | string | Container NIS domain name |
| `--entrypoint` | string | Overwrite the default ENTRYPOINT of the image |
| `-e, --env` | list | Set environment variables |
| `--env-file` | list | Read in a file of environment variables |
| `--expose` | list | Expose a port or a range of ports container ('all' to pass all GPUs) |
| `--group-add` | list | Add additional groups to join |
| `--health-cmd` | string | Command to run to check health |
| `--health-interval` | duration | Time between running the check (ms/s/m/h) (default 0s) |
| `--health-retries` | int | Consecutive failures needed to report unhealthy |
| `--health-start-interval` | duration | Time between running the check during the start period (ms/s/m/h) (default 0s) |
| `--health-start-period` | duration | Start period for the container to initialize before starting health-retries countdown (ms/s/m/h) (default 0s) |
| `--health-timeout` | duration | Maximum time to allow one check to run (ms/s/m/h) (default 0s) |
| `--help` |  | Print usage |
| `-h, --hostname` | string | Container host name |
| `--init` |  | Run an init inside the container that forwards signals and reaps processes |
| `-i, --interactive` |  | Keep STDIN open even if not attached |
| `--io-maxbandwidth` | bytes | Maximum IO bandwidth limit for the system drive (Windows only) |
| `--io-maxiops` | uint | Maximum IOps limit for the system drive (Windows only) |
| `--ip` | ip | IPv4 address (e.g., 172.30.100.104) |
| `--ip6` | ip | IPv6 address (e.g., 2001:db8::33) |
| `--ipc` | string | IPC mode to use |
| `--isolation` | string | Container isolation technology |
| `-l, --label` | list | Set meta data on a container |
| `--label-file` | list | Read in a line delimited file of labels |
| `--link` | list | Add link to another container |
| `--link-local-ip` | list | Container IPv4/IPv6 link-local addresses |
| `--log-driver` | string | Logging driver for the container |
| `--log-opt` | list | Log driver options |
| `--mac-address` | string | Container MAC address (e.g., 92:d0:c6:0a:29:33) |
| `-m, --memory` | bytes | Memory limit |
| `--memory-reservation` | bytes | Memory soft limit |
| `--memory-swap` | bytes | Swap limit equal to memory plus swap: '-1' to enable unlimited swap |
| `--memory-swappiness` | int | Tune container memory swappiness (0 to 100) (default -1) |
| `--mount` | mount | Attach a filesystem mount to the container |
| `--name` | string | Assign a name to the container |
| `--network` | network | Connect a container to a network |
| `--network-alias` | list | Add network-scoped alias for the container |
| `--no-healthcheck` |  | Disable any container-specified HEALTHCHECK |
| `--oom-kill-disable` |  | Disable OOM Killer |
| `--oom-score-adj` | int | Tune host's OOM preferences (-1000 to 1000) |
| `--pid` | string | PID namespace to use |
| `--pids-limit` | int | Tune container pids limit (set -1 for unlimited) |
| `--platform` | string | Set platform if server is multi-platform capable |
| `--privileged` |  | Give extended privileges to this container |
| `-p, --publish` | list | Publish a container's port(s) to the host |
| `-P, --publish-all` |  | Publish all exposed ports to random ports |
| `--pull` | string | Pull image before creating ("always", "missing", "never") (default "missing") |
| `-q, --quiet` |  | Suppress the pull output |
| `--read-only` |  | Mount the container's root filesystem as read only |
| `--restart` | string | Restart policy to apply when a container exits (default "no") |
| `--rm` |  | Automatically remove the container and its associated anonymous volumes when it exits |
| `--runtime` | string | Runtime to use for this container |
| `--security-opt` | list | Security Options |
| `--shm-size` | bytes | Size of /dev/shm |
| `--stop-signal` | string | Signal to stop the container |
| `--stop-timeout` | int | Timeout (in seconds) to stop a container |
| `--storage-opt` | list | Storage driver options for the container |
| `--sysctl` | map | Sysctl options (default map[]) |
| `--tmpfs` | list | Mount a tmpfs directory |
| `-t, --tty` |  | Allocate a pseudo-TTY |
| `--ulimit` | ulimit | Ulimit options (default []) |
| `--umask` | umask | Set umask for the container |
| `--use-api-socket` |  | Bind mount Docker API socket and required auth |
| `-u, --user` | string | Username or UID (format: <name/uid>[:<group/gid>]) |
| `--userns` | string | User namespace to use |
| `--uts` | string | UTS namespace to use |
| `-v, --volume` | list | Bind mount a volume |
| `--volume-driver` | string | Optional volume driver for the container |
| `--volumes-from` | list | Mount volumes from the specified container(s) |
| `-w, --workdir` | string | Working directory inside the container |

## docker container diff

Inspect changes to files or directories on a container's filesystem

```
docker container diff CONTAINER
```
Aliases: `docker container diff`, `docker diff`

## docker container exec

Execute a command in a running container

```
docker container exec [OPTIONS] CONTAINER COMMAND [ARG...]
```
Aliases: `docker container exec`, `docker exec`

| Option | Type | Description |
|---|---|---|
| `-d, --detach` |  | Detached mode: run command in the background |
| `--detach-keys` | string | Override the key sequence for detaching a container |
| `-e, --env` | list | Set environment variables |
| `--env-file` | list | Read in a file of environment variables |
| `-i, --interactive` |  | Keep STDIN open even if not attached |
| `--privileged` |  | Give extended privileges to the command |
| `-t, --tty` |  | Allocate a pseudo-TTY |
| `-u, --user` | string | Username or UID (format: "<name/uid>[:<group/gid>]") |
| `-w, --workdir` | string | Working directory inside the container |

## docker container export

Export a container's filesystem as a tar archive

```
docker container export [OPTIONS] CONTAINER
```
Aliases: `docker container export`, `docker export`

| Option | Type | Description |
|---|---|---|
| `-o, --output` | string | Write to a file, instead of STDOUT |

## docker container inspect

Display detailed information on one or more containers

```
docker container inspect [OPTIONS] CONTAINER [CONTAINER...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-s, --size` |  | Display total file sizes |

## docker container kill

Kill one or more running containers

```
docker container kill [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container kill`, `docker kill`

| Option | Type | Description |
|---|---|---|
| `-s, --signal` | string | Signal to send to the container |

## docker container logs

Fetch the logs of a container

```
docker container logs [OPTIONS] CONTAINER
```
Aliases: `docker container logs`, `docker logs`

| Option | Type | Description |
|---|---|---|
| `--details` |  | Show extra details provided to logs |
| `-f, --follow` |  | Follow log output |
| `--since` | string | Show logs since timestamp (e.g. "2013-01-02T13:23:37Z") or relative (e.g. "42m" for 42 minutes) |
| `-n, --tail` | string | Number of lines to show from the end of the logs (default "all") |
| `-t, --timestamps` |  | Show timestamps |
| `--until` | string | Show logs before a timestamp (e.g. "2013-01-02T13:23:37Z") or relative (e.g. "42m" for 42 minutes) |

## docker container ls

List containers

```
docker container ls [OPTIONS]
```
Aliases: `docker container ls`, `docker container list`, `docker container ps`, `docker ps`

| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Show all containers (default shows just running) |
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-n, --last` | int | Show n last created containers (includes all states) (default -1) |
| `-l, --latest` |  | Show the latest created container (includes all states) |
| `--no-trunc` |  | Don't truncate output |
| `-q, --quiet` |  | Only display container IDs |
| `-s, --size` |  | Display total file sizes |

## docker container pause

Pause all processes within one or more containers

```
docker container pause CONTAINER [CONTAINER...]
```
Aliases: `docker container pause`, `docker pause`

## docker container port

List port mappings or a specific mapping for the container

```
docker container port CONTAINER [PRIVATE_PORT[/PROTO]]
```
Aliases: `docker container port`, `docker port`

## docker container prune

Remove all stopped containers

```
docker container prune [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--filter` | filter | Provide filter values (e.g. "until=<timestamp>") |
| `-f, --force` |  | Do not prompt for confirmation |

## docker container rename

Rename a container

```
docker container rename CONTAINER NEW_NAME
```
Aliases: `docker container rename`, `docker rename`

## docker container restart

Restart one or more containers

```
docker container restart [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container restart`, `docker restart`

| Option | Type | Description |
|---|---|---|
| `-s, --signal` | string | Signal to send to the container |
| `-t, --timeout` | int | Seconds to wait before killing the container |

## docker container rm

Remove one or more containers

```
docker container rm [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container rm`, `docker container remove`, `docker rm`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force the removal of a running container (uses SIGKILL) |
| `-l, --link` |  | Remove the specified link |
| `-v, --volumes` |  | Remove anonymous volumes associated with the container |

## docker container run

Create and run a new container from an image

```
docker container run [OPTIONS] IMAGE [COMMAND] [ARG...]
```
Aliases: `docker container run`, `docker run`

| Option | Type | Description |
|---|---|---|
| `--add-host` | list | Add a custom host-to-IP mapping (host:ip) |
| `--annotation` | map | Add an annotation to the container (passed through to the OCI runtime) (default map[]) |
| `-a, --attach` | list | Attach to STDIN, STDOUT or STDERR between 10 and 1000, or 0 to disable (default 0) |
| `--blkio-weight-device` | list | Block IO weight (relative device weight) (default []) |
| `--cap-add` | list | Add Linux capabilities |
| `--cap-drop` | list | Drop Linux capabilities |
| `--cgroup-parent` | string | Optional parent cgroup for the container |
| `--cgroupns` | string | Cgroup namespace to use (host/private) 'host':    Run the container in the Docker host's cgroup namespace 'private': Run the container in its own private cgroup namespace '':        Use the cgroup namespace as configured by the default-cgroupns-mode option on the daemon (default) |
| `--cidfile` | string | Write the container ID to the file |
| `--cpu-count` | int | CPU count (Windows only) |
| `--cpu-percent` | int | CPU percent (Windows only) |
| `--cpu-period` | int | Limit CPU CFS (Completely Fair Scheduler) period |
| `--cpu-quota` | int | Limit CPU CFS (Completely Fair Scheduler) quota |
| `--cpu-rt-period` | int | Limit CPU real-time period in microseconds |
| `--cpu-rt-runtime` | int | Limit CPU real-time runtime in microseconds |
| `-c, --cpu-shares` | int | CPU shares (relative weight) |
| `--cpus` | decimal | Number of CPUs |
| `--cpuset-cpus` | string | CPUs in which to allow execution (0-3, 0,1) |
| `--cpuset-mems` | string | MEMs in which to allow execution (0-3, 0,1) |
| `-d, --detach` |  | Run container in background and print container ID |
| `--detach-keys` | string | Override the key sequence for detaching a container |
| `--device` | list | Add a host device to the container |
| `--device-cgroup-rule` | list | Add a rule to the cgroup allowed devices list |
| `--device-read-bps` | list | Limit read rate (bytes per second) from a device (default []) |
| `--device-read-iops` | list | Limit read rate (IO per second) from a device (default []) |
| `--device-write-bps` | list | Limit write rate (bytes per second) to a device (default []) |
| `--device-write-iops` | list | Limit write rate (IO per second) to a device (default []) |
| `--dns` | list | Set custom DNS servers |
| `--dns-option` | list | Set DNS options |
| `--dns-search` | list | Set custom DNS search domains |
| `--domainname` | string | Container NIS domain name |
| `--entrypoint` | string | Overwrite the default ENTRYPOINT of the image |
| `-e, --env` | list | Set environment variables |
| `--env-file` | list | Read in a file of environment variables |
| `--expose` | list | Expose a port or a range of ports container ('all' to pass all GPUs) |
| `--group-add` | list | Add additional groups to join |
| `--health-cmd` | string | Command to run to check health |
| `--health-interval` | duration | Time between running the check (ms/s/m/h) (default 0s) |
| `--health-retries` | int | Consecutive failures needed to report unhealthy |
| `--health-start-interval` | duration | Time between running the check during the start period (ms/s/m/h) (default 0s) |
| `--health-start-period` | duration | Start period for the container to initialize before starting health-retries countdown (ms/s/m/h) (default 0s) |
| `--health-timeout` | duration | Maximum time to allow one check to run (ms/s/m/h) (default 0s) |
| `--help` |  | Print usage |
| `-h, --hostname` | string | Container host name |
| `--init` |  | Run an init inside the container that forwards signals and reaps processes |
| `-i, --interactive` |  | Keep STDIN open even if not attached |
| `--io-maxbandwidth` | bytes | Maximum IO bandwidth limit for the system drive (Windows only) |
| `--io-maxiops` | uint | Maximum IOps limit for the system drive (Windows only) |
| `--ip` | ip | IPv4 address (e.g., 172.30.100.104) |
| `--ip6` | ip | IPv6 address (e.g., 2001:db8::33) |
| `--ipc` | string | IPC mode to use |
| `--isolation` | string | Container isolation technology |
| `-l, --label` | list | Set meta data on a container |
| `--label-file` | list | Read in a line delimited file of labels |
| `--link` | list | Add link to another container |
| `--link-local-ip` | list | Container IPv4/IPv6 link-local addresses |
| `--log-driver` | string | Logging driver for the container |
| `--log-opt` | list | Log driver options |
| `--mac-address` | string | Container MAC address (e.g., 92:d0:c6:0a:29:33) |
| `-m, --memory` | bytes | Memory limit |
| `--memory-reservation` | bytes | Memory soft limit |
| `--memory-swap` | bytes | Swap limit equal to memory plus swap: '-1' to enable unlimited swap |
| `--memory-swappiness` | int | Tune container memory swappiness (0 to 100) (default -1) |
| `--mount` | mount | Attach a filesystem mount to the container |
| `--name` | string | Assign a name to the container |
| `--network` | network | Connect a container to a network |
| `--network-alias` | list | Add network-scoped alias for the container |
| `--no-healthcheck` |  | Disable any container-specified HEALTHCHECK |
| `--oom-kill-disable` |  | Disable OOM Killer |
| `--oom-score-adj` | int | Tune host's OOM preferences (-1000 to 1000) |
| `--pid` | string | PID namespace to use |
| `--pids-limit` | int | Tune container pids limit (set -1 for unlimited) |
| `--platform` | string | Set platform if server is multi-platform capable |
| `--privileged` |  | Give extended privileges to this container |
| `-p, --publish` | list | Publish a container's port(s) to the host |
| `-P, --publish-all` |  | Publish all exposed ports to random ports |
| `--pull` | string | Pull image before running ("always", "missing", "never") (default "missing") |
| `-q, --quiet` |  | Suppress the pull output |
| `--read-only` |  | Mount the container's root filesystem as read only |
| `--restart` | string | Restart policy to apply when a container exits (default "no") |
| `--rm` |  | Automatically remove the container and its associated anonymous volumes when it exits |
| `--runtime` | string | Runtime to use for this container |
| `--security-opt` | list | Security Options |
| `--shm-size` | bytes | Size of /dev/shm |
| `--sig-proxy` |  | Proxy received signals to the process (default true) |
| `--stop-signal` | string | Signal to stop the container |
| `--stop-timeout` | int | Timeout (in seconds) to stop a container |
| `--storage-opt` | list | Storage driver options for the container |
| `--sysctl` | map | Sysctl options (default map[]) |
| `--tmpfs` | list | Mount a tmpfs directory |
| `-t, --tty` |  | Allocate a pseudo-TTY |
| `--ulimit` | ulimit | Ulimit options (default []) |
| `--umask` | umask | Set umask for the container |
| `--use-api-socket` |  | Bind mount Docker API socket and required auth |
| `-u, --user` | string | Username or UID (format: <name/uid>[:<group/gid>]) |
| `--userns` | string | User namespace to use |
| `--uts` | string | UTS namespace to use |
| `-v, --volume` | list | Bind mount a volume |
| `--volume-driver` | string | Optional volume driver for the container |
| `--volumes-from` | list | Mount volumes from the specified container(s) |
| `-w, --workdir` | string | Working directory inside the container |

## docker container start

Start one or more stopped containers

```
docker container start [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container start`, `docker start`

| Option | Type | Description |
|---|---|---|
| `-a, --attach` |  | Attach STDOUT/STDERR and forward signals |
| `--checkpoint` | string | Restore from this checkpoint |
| `--checkpoint-dir` | string | Use a custom checkpoint storage directory |
| `--detach-keys` | string | Override the key sequence for detaching a container |
| `-i, --interactive` |  | Attach container's STDIN |

## docker container stats

Display a live stream of container(s) resource usage statistics

```
docker container stats [OPTIONS] [CONTAINER...]
```
Aliases: `docker container stats`, `docker stats`

| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Show all containers (default shows just running) |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--no-stream` |  | Disable streaming stats and only pull the first result |
| `--no-trunc` |  | Do not truncate output |

## docker container stop

Stop one or more running containers

```
docker container stop [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container stop`, `docker stop`

| Option | Type | Description |
|---|---|---|
| `-s, --signal` | string | Signal to send to the container |
| `-t, --timeout` | int | Seconds to wait before killing the container |

## docker container top

Display the running processes of a container

```
docker container top CONTAINER [ps OPTIONS]
```
Aliases: `docker container top`, `docker top`

## docker container unpause

Unpause all processes within one or more containers

```
docker container unpause CONTAINER [CONTAINER...]
```
Aliases: `docker container unpause`, `docker unpause`

## docker container update

Update configuration of one or more containers

```
docker container update [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container update`, `docker update`

| Option | Type | Description |
|---|---|---|
| `--cpu-period` | int | Limit CPU CFS (Completely Fair Scheduler) period |
| `--cpu-quota` | int | Limit CPU CFS (Completely Fair Scheduler) quota |
| `--cpu-rt-period` | int | Limit the CPU real-time period in microseconds |
| `--cpu-rt-runtime` | int | Limit the CPU real-time runtime in microseconds |
| `-c, --cpu-shares` | int | CPU shares (relative weight) |
| `--cpus` | decimal | Number of CPUs |
| `--cpuset-cpus` | string | CPUs in which to allow execution (0-3, 0,1) |
| `--cpuset-mems` | string | MEMs in which to allow execution (0-3, 0,1) |
| `-m, --memory` | bytes | Memory limit |
| `--memory-reservation` | bytes | Memory soft limit |
| `--memory-swap` | bytes | Swap limit equal to memory plus swap: -1 to enable unlimited swap |
| `--pids-limit` | int | Tune container pids limit (set -1 for unlimited) |
| `--restart` | string | Restart policy to apply when a container exits |

## docker container wait

Block until one or more containers stop, then print their exit codes

```
docker container wait CONTAINER [CONTAINER...]
```
Aliases: `docker container wait`, `docker wait`

## docker context

Manage contexts

```
docker context COMMAND
```
## docker context create

Create a context

```
docker context create [OPTIONS] CONTEXT
```
| Option | Type | Description |
|---|---|---|
| `--description` | string | Description of the context |
| `--docker` | stringToString | set the docker endpoint (default []) |
| `--from` | string | create context from a named context |

## docker context export

Export a context to a tar archive FILE or a tar stream on STDOUT.

```
docker context export [OPTIONS] CONTEXT [FILE|-]
```
## docker context import

Import a context from a tar or zip file

```
docker context import CONTEXT FILE|-
```
## docker context inspect

Display detailed information on one or more contexts

```
docker context inspect [OPTIONS] [CONTEXT] [CONTEXT...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |

## docker context ls

List contexts

```
docker context ls [OPTIONS]
```
Aliases: `docker context ls`, `docker context list`

| Option | Type | Description |
|---|---|---|
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-q, --quiet` |  | Only show context names |

## docker context rm

Remove one or more contexts

```
docker context rm CONTEXT [CONTEXT...]
```
Aliases: `docker context rm`, `docker context remove`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force the removal of a context in use |

## docker context show

Print the name of the current context

```
docker context show
```
## docker context update

Update a context

```
docker context update [OPTIONS] CONTEXT
```
| Option | Type | Description |
|---|---|---|
| `--description` | string | Description of the context |
| `--docker` | stringToString | set the docker endpoint (default []) |

## docker context use

Set the default docker context

```
docker context use CONTEXT
```
## docker image

Manage images

```
docker image COMMAND
```
## docker image build

Start a build

```
docker buildx build [OPTIONS] PATH | URL | -
```
Aliases: `docker build`, `docker builder build`, `docker image build`, `docker buildx b`

| Option | Type | Description |
|---|---|---|
| `--add-host` | strings | Add a custom host-to-IP mapping (format: "host:ip") |
| `--allow` | stringArray | Allow extra privileged entitlement (e.g., "network.host", "security.insecure", "device", "buildx.local.delete") |
| `--annotation` | stringArray | Add annotation to the image |
| `--attest` | stringArray | Attestation parameters (format: "type=sbom,generator=image") |
| `--build-arg` | stringArray | Set build-time variables |
| `--build-context` | stringArray | Additional build contexts (e.g., name=path) |
| `--builder` | string | Override the configured builder instance (default "default") |
| `--cache-from` | stringArray | External cache sources (e.g., "user/app:cache", "type=local,src=path/to/dir") |
| `--cache-to` | stringArray | Cache export destinations (e.g., "user/app:cache", "type=local,dest=path/to/dir") |
| `--call` | string | Set method for evaluating build ("check", "outline", "targets") (default "build") |
| `--cgroup-parent` | string | Set the parent cgroup for the "RUN" instructions during build |
| `--check` |  | Shorthand for "--call=check" |
| `-D, --debug` |  | Enable debug logging |
| `-f, --file` | string | Name of the Dockerfile (default: "PATH/Dockerfile") |
| `--iidfile` | string | Write the image ID to a file |
| `--label` | stringArray | Set metadata for an image |
| `--load` |  | Shorthand for "--output=type=docker" |
| `--metadata-file` | string | Write build result metadata to a file |
| `--network` | string | Set the networking mode for the "RUN" instructions during build (default "default") |
| `--no-cache` |  | Do not use cache when building the image |
| `--no-cache-filter` | stringArray | Do not cache specified stages |
| `-o, --output` | stringArray | Output destination (format: "type=local,dest=path") |
| `--platform` | stringArray | Set target platform for build |
| `--policy` | stringArray | Policy configuration (format: "filename=path[,filename=path][,reset=true/false][,disabled=true/false][,strict=true/false][,log-level=level]") |
| `--progress` | string | Set type of progress output ("auto", "none",  "plain", "quiet", "rawjson", "tty"). Use plain to show container output (default "auto") |
| `--provenance` | string | Shorthand for "--attest=type=provenance" |
| `--pull` |  | Always attempt to pull all referenced images |
| `--push` |  | Shorthand for "--output=type=registry,unpack=false" |
| `-q, --quiet` |  | Suppress the build output and print image ID on success |
| `--resource` | stringArray | Resource limits for build containers (format: "memory=2g", "cpu-quota=50000") |
| `--sbom` | string | Shorthand for "--attest=type=sbom" |
| `--secret` | stringArray | Secret to expose to the build (format: "id=mysecret[,src=/local/secret]") |
| `--shm-size` | bytes | Shared memory size for build containers |
| `--ssh` | stringArray | SSH agent socket or keys to expose to the build (format: "default/<id>[=<socket>/<key>[,<key>]]") |
| `-t, --tag` | stringArray | Image identifier (format: "[registry/]repository[:tag]") |
| `--target` | string | Set the target build stage to build |
| `--ulimit` | ulimit | Ulimit options (default []) |

## docker image history

Show the history of an image

```
docker image history [OPTIONS] IMAGE
```
Aliases: `docker image history`, `docker history`

| Option | Type | Description |
|---|---|---|
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-H, --human` |  | Print sizes and dates in human readable format (default true) |
| `--no-trunc` |  | Don't truncate output |
| `--platform` | string | Show history for the given platform. Formatted as "os[/arch[/variant]]" (e.g., "linux/amd64") |
| `-q, --quiet` |  | Only show image IDs |

## docker image import

Import the contents from a tarball to create a filesystem image

```
docker image import [OPTIONS] file|URL|- [REPOSITORY[:TAG]]
```
Aliases: `docker image import`, `docker import`

| Option | Type | Description |
|---|---|---|
| `-c, --change` | list | Apply Dockerfile instruction to the created image |
| `-m, --message` | string | Set commit message for imported image |
| `--platform` | string | Set platform if server is multi-platform capable |

## docker image inspect

Display detailed information on one or more images

```
docker image inspect [OPTIONS] IMAGE [IMAGE...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--platform` | string | Inspect a specific platform of the multi-platform image. If the image or the server is not multi-platform capable, the command will error out if the platform does not match. 'os[/arch[/variant]]': Explicit platform (eg. linux/amd64) |

## docker image load

Load an image from a tar archive or STDIN

```
docker image load [OPTIONS]
```
Aliases: `docker image load`, `docker load`

| Option | Type | Description |
|---|---|---|
| `-i, --input` | string | Read from tar archive file, instead of STDIN |
| `--platform` | strings | Load only the given platform(s). Formatted as a comma-separated list of "os[/arch[/variant]]" (e.g., "linux/amd64,linux/arm64/v8"). |
| `-q, --quiet` |  | Suppress the load output |

## docker image ls

List images

```
docker image ls [OPTIONS] [REPOSITORY[:TAG]]
```
Aliases: `docker image ls`, `docker image list`, `docker images`

| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Show all images (default hides intermediate and dangling images) |
| `--digests` |  | Show digests |
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--no-trunc` |  | Don't truncate output |
| `-q, --quiet` |  | Only show image IDs |
| `--tree` |  | List multi-platform images as a tree (EXPERIMENTAL) |

## docker image prune

Remove unused images

```
docker image prune [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Remove all unused images, not just dangling ones |
| `--filter` | filter | Provide filter values (e.g. "until=<timestamp>") |
| `-f, --force` |  | Do not prompt for confirmation |

## docker image pull

Download an image from a registry

```
docker image pull [OPTIONS] NAME[:TAG|@DIGEST]
```
Aliases: `docker image pull`, `docker pull`

| Option | Type | Description |
|---|---|---|
| `-a, --all-tags` |  | Download all tagged images in the repository |
| `--platform` | string | Set platform if server is multi-platform capable |
| `-q, --quiet` |  | Suppress verbose output |

## docker image push

Upload an image to a registry

```
docker image push [OPTIONS] NAME[:TAG]
```
Aliases: `docker image push`, `docker push`

| Option | Type | Description |
|---|---|---|
| `-a, --all-tags` |  | Push all tags of an image to the repository |
| `--platform` | string | Push a platform-specific manifest as a single-platform image to the registry. Image index won't be pushed, meaning that other manifests, including attestations won't be preserved. 'os[/arch[/variant]]': Explicit platform (eg. linux/amd64) |
| `-q, --quiet` |  | Suppress verbose output |

## docker image rm

Remove one or more images

```
docker image rm [OPTIONS] IMAGE [IMAGE...]
```
Aliases: `docker image rm`, `docker image remove`, `docker rmi`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force removal of the image |
| `--no-prune` |  | Do not delete untagged parents |
| `--platform` | strings | Remove only the given platform variant. Formatted as "os[/arch[/variant]]" (e.g., "linux/amd64") |

## docker image save

Save one or more images to a tar archive (streamed to STDOUT by default)

```
docker image save [OPTIONS] IMAGE [IMAGE...]
```
Aliases: `docker image save`, `docker save`

| Option | Type | Description |
|---|---|---|
| `-o, --output` | string | Write to a file, instead of STDOUT |
| `--platform` | strings | Save only the given platform(s). Formatted as a comma-separated list of "os[/arch[/variant]]" (e.g., "linux/amd64,linux/arm64/v8") |

## docker image tag

Create a tag TARGET_IMAGE that refers to SOURCE_IMAGE

```
docker image tag SOURCE_IMAGE[:TAG] TARGET_IMAGE[:TAG]
```
Aliases: `docker image tag`, `docker tag`

## docker manifest

The **docker manifest** command has subcommands for managing image manifests and

```
docker manifest COMMAND
```
## docker manifest annotate

Add additional information to a local image manifest

```
docker manifest annotate [OPTIONS] MANIFEST_LIST MANIFEST
```
| Option | Type | Description |
|---|---|---|
| `--arch` | string | Set architecture |
| `--os` | string | Set operating system |
| `--os-features` | strings | Set operating system feature |
| `--os-version` | string | Set operating system version |
| `--variant` | string | Set architecture variant |

## docker manifest create

Create a local manifest list for annotating and pushing to a registry

```
docker manifest create MANIFEST_LIST MANIFEST [MANIFEST...]
```
| Option | Type | Description |
|---|---|---|
| `-a, --amend` |  | Amend an existing manifest list |
| `--insecure` |  | Allow communication with an insecure registry |

## docker manifest inspect

Display an image manifest, or manifest list

```
docker manifest inspect [OPTIONS] [MANIFEST_LIST] MANIFEST
```
| Option | Type | Description |
|---|---|---|
| `--insecure` |  | Allow communication with an insecure registry |
| `-v, --verbose` |  | Output additional info including layers and platform |

## docker manifest push

Push a manifest list to a repository

```
docker manifest push [OPTIONS] MANIFEST_LIST
```
| Option | Type | Description |
|---|---|---|
| `--insecure` |  | Allow push to an insecure registry |
| `-p, --purge` |  | Remove the local manifest list after push |

## docker manifest rm

Delete one or more manifest lists from local storage

```
docker manifest rm MANIFEST_LIST [MANIFEST_LIST...]
```
## docker network

Manage networks

```
docker network COMMAND
```
## docker network connect

Connect a container to a network

```
docker network connect [OPTIONS] NETWORK CONTAINER
```
| Option | Type | Description |
|---|---|---|
| `--alias` | strings | Add network-scoped alias for the container |
| `--driver-opt` | strings | driver options for the network |
| `--gw-priority` | int | Highest gw-priority provides the default gateway. Accepts positive and negative values. |
| `--ip` | ip | IPv4 address (e.g., "172.30.100.104") |
| `--ip6` | ip | IPv6 address (e.g., "2001:db8::33") |
| `--link` | list | Add link to another container |
| `--link-local-ip` | ipSlice | Add a link-local address for the container (default []) |

## docker network create

Create a network

```
docker network create [OPTIONS] NETWORK
```
| Option | Type | Description |
|---|---|---|
| `--attachable` |  | Enable manual container attachment |
| `--aux-address` | map | Auxiliary IPv4 or IPv6 addresses used by Network driver (default map[]) |
| `--config-from` | string | The network from which to copy the configuration |
| `--config-only` |  | Create a configuration only network |
| `-d, --driver` | string | Driver to manage the Network (default "bridge") |
| `--gateway` | ipSlice | IPv4 or IPv6 Gateway for the master subnet (default []) |
| `--ingress` |  | Create swarm routing-mesh network |
| `--internal` |  | Restrict external access to the network |
| `--ip-range` | ipNetSlice | Allocate container ip from a sub-range (default []) |
| `--ipam-driver` | string | IP Address Management Driver (default "default") |
| `--ipam-opt` | map | Set IPAM driver specific options (default map[]) |
| `--ipv4` |  | Enable or disable IPv4 address assignment (default true) |
| `--ipv6` |  | Enable or disable IPv6 address assignment |
| `--label` | list | Set metadata on a network |
| `-o, --opt` | map | Set driver specific options (default map[]) |
| `--scope` | string | Control the network's scope |
| `--subnet` | strings | Subnet in CIDR format that represents a network segment |

## docker network disconnect

Disconnect a container from a network

```
docker network disconnect [OPTIONS] NETWORK CONTAINER
```
| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force the container to disconnect from a network |

## docker network inspect

Display detailed information on one or more networks

```
docker network inspect [OPTIONS] NETWORK [NETWORK...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-v, --verbose` |  | Verbose output for diagnostics |

## docker network ls

List networks

```
docker network ls [OPTIONS]
```
Aliases: `docker network ls`, `docker network list`

| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Provide filter values (e.g. "driver=bridge") |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--no-trunc` |  | Do not truncate the output |
| `-q, --quiet` |  | Only display network IDs |

## docker network prune

Remove all unused networks

```
docker network prune [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--filter` | filter | Provide filter values (e.g. "until=<timestamp>") |
| `-f, --force` |  | Do not prompt for confirmation |

## docker network rm

Remove one or more networks

```
docker network rm NETWORK [NETWORK...]
```
Aliases: `docker network rm`, `docker network remove`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Do not error if the network does not exist |

## docker plugin

Manage plugins

```
docker plugin COMMAND
```
## docker plugin create

Create a plugin from a rootfs and configuration. Plugin data directory must contain config.json and rootfs directory.

```
docker plugin create [OPTIONS] PLUGIN PLUGIN-DATA-DIR
```
| Option | Type | Description |
|---|---|---|
| `--compress` |  | Compress the context using gzip |

## docker plugin disable

Disable a plugin

```
docker plugin disable [OPTIONS] PLUGIN
```
| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force the disable of an active plugin |

## docker plugin enable

Enable a plugin

```
docker plugin enable [OPTIONS] PLUGIN
```
| Option | Type | Description |
|---|---|---|
| `--timeout` | int | HTTP client timeout (in seconds) (default 30) |

## docker plugin inspect

Display detailed information on one or more plugins

```
docker plugin inspect [OPTIONS] PLUGIN [PLUGIN...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |

## docker plugin install

Install a plugin

```
docker plugin install [OPTIONS] PLUGIN [KEY=VALUE...]
```
| Option | Type | Description |
|---|---|---|
| `--alias` | string | Local name for plugin |
| `--disable` |  | Do not enable the plugin on install |
| `--grant-all-permissions` |  | Grant all permissions necessary to run the plugin |

## docker plugin ls

List plugins

```
docker plugin ls [OPTIONS]
```
Aliases: `docker plugin ls`, `docker plugin list`

| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Provide filter values (e.g. "enabled=true") |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--no-trunc` |  | Don't truncate output |
| `-q, --quiet` |  | Only display plugin IDs |

## docker plugin push

Push a plugin to a registry

```
docker plugin push [OPTIONS] PLUGIN[:TAG]
```
## docker plugin rm

Remove one or more plugins

```
docker plugin rm [OPTIONS] PLUGIN [PLUGIN...]
```
Aliases: `docker plugin rm`, `docker plugin remove`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force the removal of an active plugin |

## docker plugin set

Change settings for a plugin

```
docker plugin set PLUGIN KEY=VALUE [KEY=VALUE...]
```
## docker plugin upgrade

Upgrade an existing plugin

```
docker plugin upgrade [OPTIONS] PLUGIN [REMOTE]
```
| Option | Type | Description |
|---|---|---|
| `--grant-all-permissions` |  | Grant all permissions necessary to run the plugin |
| `--skip-remote-check` |  | Do not check if specified remote plugin matches existing plugin image |

## docker system

Manage Docker

```
docker system COMMAND
```
## docker system df

Show docker disk usage

```
docker system df [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-v, --verbose` |  | Show detailed information on space usage |

## docker system events

Get real time events from the server

```
docker system events [OPTIONS]
```
Aliases: `docker system events`, `docker events`

| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--since` | string | Show all events created since timestamp |
| `--until` | string | Stream events until this timestamp |

## docker system info

Display system-wide information

```
docker system info [OPTIONS]
```
Aliases: `docker system info`, `docker info`

| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |

## docker system prune

Remove unused data

```
docker system prune [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Remove all unused images not just dangling ones |
| `--filter` | filter | Provide filter values (e.g. "label=<key>=<value>") |
| `-f, --force` |  | Do not prompt for confirmation |
| `--volumes` |  | Prune anonymous volumes |

## docker volume

Manage volumes

```
docker volume COMMAND
```
## docker volume create

Create a volume

```
docker volume create [OPTIONS] [VOLUME]
```
| Option | Type | Description |
|---|---|---|
| `--availability` | string | Cluster Volume availability ("active", "pause", "drain") (default "active") |
| `-d, --driver` | string | Specify volume driver name (default "local") |
| `--group` | string | Cluster Volume group (cluster volumes) |
| `--label` | list | Set metadata for a volume |
| `--limit-bytes` | bytes | Minimum size of the Cluster Volume in bytes |
| `-o, --opt` | map | Set driver specific options (default map[]) |
| `--required-bytes` | bytes | Maximum size of the Cluster Volume in bytes |
| `--scope` | string | Cluster Volume access scope ("single", "multi") (default "single") |
| `--secret` | map | Cluster Volume secrets (default map[]) |
| `--sharing` | string | Cluster Volume access sharing ("none", "readonly", "onewriter", "all") (default "none") |
| `--topology-preferred` | list | A topology that the Cluster Volume would be preferred in |
| `--topology-required` | list | A topology that the Cluster Volume must be accessible from |
| `--type` | string | Cluster Volume access type ("mount", "block") (default "block") |

## docker volume inspect

Display detailed information on one or more volumes

```
docker volume inspect [OPTIONS] VOLUME [VOLUME...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |

## docker volume ls

List volumes

```
docker volume ls [OPTIONS]
```
Aliases: `docker volume ls`, `docker volume list`

| Option | Type | Description |
|---|---|---|
| `--cluster` |  | Display only cluster volumes, and use cluster volume list formatting |
| `-f, --filter` | filter | Provide filter values (e.g. "dangling=true") |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-q, --quiet` |  | Only display volume names |

## docker volume prune

Remove unused local volumes

```
docker volume prune [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Remove all unused volumes, not just anonymous ones |
| `--filter` | filter | Provide filter values (e.g. "label=<label>") |
| `-f, --force` |  | Do not prompt for confirmation |

## docker volume rm

Remove one or more volumes. You cannot remove a volume that is in use by a container.

```
docker volume rm [OPTIONS] VOLUME [VOLUME...]
```
Aliases: `docker volume rm`, `docker volume remove`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force the removal of one or more volumes |

## docker volume update

Update a volume (cluster volumes only)

```
docker volume update [OPTIONS] [VOLUME]
```
| Option | Type | Description |
|---|---|---|
| `--availability` | string | Cluster Volume availability ("active", "pause", "drain") (default "active") |

## docker config

Manage Swarm configs

```
docker config COMMAND
```
## docker config create

Create a config from a file or STDIN

```
docker config create [OPTIONS] CONFIG file|-
```
| Option | Type | Description |
|---|---|---|
| `-l, --label` | list | Config labels |
| `--template-driver` | string | Template driver |

## docker config inspect

Display detailed information on one or more configs

```
docker config inspect [OPTIONS] CONFIG [CONFIG...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--pretty` |  | Print the information in a human friendly format |

## docker config ls

List configs

```
docker config ls [OPTIONS]
```
Aliases: `docker config ls`, `docker config list`

| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-q, --quiet` |  | Only display IDs |

## docker config rm

Remove one or more configs

```
docker config rm CONFIG [CONFIG...]
```
Aliases: `docker config rm`, `docker config remove`

## docker node

Manage Swarm nodes

```
docker node COMMAND
```
## docker node demote

Demote one or more nodes from manager in the swarm

```
docker node demote NODE [NODE...]
```
## docker node inspect

Display detailed information on one or more nodes

```
docker node inspect [OPTIONS] self|NODE [NODE...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--pretty` |  | Print the information in a human friendly format |

## docker node ls

List nodes in the swarm

```
docker node ls [OPTIONS]
```
Aliases: `docker node ls`, `docker node list`

| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-q, --quiet` |  | Only display IDs |

## docker node promote

Promote one or more nodes to manager in the swarm

```
docker node promote NODE [NODE...]
```
## docker node ps

List tasks running on one or more nodes, defaults to current node

```
docker node ps [OPTIONS] [NODE...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Pretty-print tasks using a Go template |
| `--no-resolve` |  | Do not map IDs to Names |
| `--no-trunc` |  | Do not truncate output |
| `-q, --quiet` |  | Only display task IDs |

## docker node rm

Remove one or more nodes from the swarm

```
docker node rm [OPTIONS] NODE [NODE...]
```
Aliases: `docker node rm`, `docker node remove`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force remove a node from the swarm |

## docker node update

Update a node

```
docker node update [OPTIONS] NODE
```
| Option | Type | Description |
|---|---|---|
| `--availability` | string | Availability of the node ("active", "pause", "drain") |
| `--label-add` | list | Add or update a node label ("key=value") |
| `--label-rm` | list | Remove a node label if exists |
| `--role` | string | Role of the node ("worker", "manager") |

## docker secret

Manage Swarm secrets

```
docker secret COMMAND
```
## docker secret create

Create a secret from a file or STDIN as content

```
docker secret create [OPTIONS] SECRET [file|-]
```
| Option | Type | Description |
|---|---|---|
| `-d, --driver` | string | Secret driver |
| `-l, --label` | list | Secret labels |
| `--template-driver` | string | Template driver |

## docker secret inspect

Display detailed information on one or more secrets

```
docker secret inspect [OPTIONS] SECRET [SECRET...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--pretty` |  | Print the information in a human friendly format |

## docker secret ls

List secrets

```
docker secret ls [OPTIONS]
```
Aliases: `docker secret ls`, `docker secret list`

| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-q, --quiet` |  | Only display IDs |

## docker secret rm

Remove one or more secrets

```
docker secret rm SECRET [SECRET...]
```
Aliases: `docker secret rm`, `docker secret remove`

## docker service

Manage Swarm services

```
docker service COMMAND
```
## docker service create

Create a new service

```
docker service create [OPTIONS] IMAGE [COMMAND] [ARG...]
```
| Option | Type | Description |
|---|---|---|
| `--cap-add` | list | Add Linux capabilities |
| `--cap-drop` | list | Drop Linux capabilities |
| `--config` | config | Specify configurations to expose to the service |
| `--constraint` | list | Placement constraints |
| `--container-label` | list | Container labels service account (Windows only) |
| `-d, --detach` |  | Exit immediately instead of waiting for the service to converge |
| `--dns` | list | Set custom DNS servers |
| `--dns-option` | list | Set DNS options |
| `--dns-search` | list | Set custom DNS search domains |
| `--endpoint-mode` | string | Endpoint mode (vip or dnsrr) (default "vip") |
| `--entrypoint` | command | Overwrite the default ENTRYPOINT of the image |
| `-e, --env` | list | Set environment variables |
| `--env-file` | list | Read in a file of environment variables |
| `--generic-resource` | list | User defined resources |
| `--group` | list | Set one or more supplementary user groups for the container |
| `--health-cmd` | string | Command to run to check health |
| `--health-interval` | duration | Time between running the check (ms/s/m/h) |
| `--health-retries` | int | Consecutive failures needed to report unhealthy |
| `--health-start-interval` | duration | Time between running the check during the start period (ms/s/m/h) |
| `--health-start-period` | duration | Start period for the container to initialize before counting retries towards unstable (ms/s/m/h) |
| `--health-timeout` | duration | Maximum time to allow one check to run (ms/s/m/h) |
| `--host` | list | Set one or more custom host-to-IP mappings (host:ip) |
| `--hostname` | string | Container hostname |
| `--init` |  | Use an init inside each service container to forward signals and reap processes |
| `--isolation` | string | Service container isolation mode |
| `-l, --label` | list | Service labels |
| `--limit-cpu` | decimal | Limit CPUs |
| `--limit-memory` | bytes | Limit Memory |
| `--limit-pids` | int | Limit maximum number of processes (default 0 = unlimited) |
| `--log-driver` | string | Logging driver for service |
| `--log-opt` | list | Logging driver options |
| `--max-concurrent` | uint | Number of job tasks to run concurrently (default equal to --replicas) |
| `--memory-swap` | bytes | Swap Bytes (-1 for unlimited) |
| `--memory-swappiness` | int | Tune memory swappiness (0-100), -1 to reset to default (default -1) |
| `--mode` | string | Service mode ("replicated", "global", "replicated-job", "global-job") (default "replicated") |
| `--mount` | mount | Attach a filesystem mount to the service |
| `--name` | string | Service name |
| `--network` | network | Network attachments |
| `--no-healthcheck` |  | Disable any container-specified HEALTHCHECK |
| `--no-resolve-image` |  | Do not query the registry to resolve image digest and supported platforms |
| `--oom-score-adj` | int | Tune host's OOM preferences (-1000 to 1000) |
| `--placement-pref` | pref | Add a placement preference |
| `-p, --publish` | port | Publish a port as a node port |
| `-q, --quiet` |  | Suppress progress output |
| `--read-only` |  | Mount the container's root filesystem as read only |
| `--replicas` | uint | Number of tasks |
| `--replicas-max-per-node` | uint | Maximum number of tasks per node (default 0 = unlimited) |
| `--reserve-cpu` | decimal | Reserve CPUs |
| `--reserve-memory` | bytes | Reserve Memory |
| `--restart-condition` | string | Restart when condition is met ("none", "on-failure", "any") (default "any") |
| `--restart-delay` | duration | Delay between restart attempts (ns/us/ms/s/m/h) (default 5s) |
| `--restart-max-attempts` | uint | Maximum number of restarts before giving up |
| `--restart-window` | duration | Window used to evaluate the restart policy (ns/us/ms/s/m/h) |
| `--rollback-delay` | duration | Delay between task rollbacks (ns/us/ms/s/m/h) (default 0s) |
| `--rollback-failure-action` | string | Action on rollback failure ("pause", "continue") (default "pause") |
| `--rollback-max-failure-ratio` | float | Failure rate to tolerate during a rollback (default 0) |
| `--rollback-monitor` | duration | Duration after each task rollback to monitor for failure (ns/us/ms/s/m/h) (default 5s) |
| `--rollback-order` | string | Rollback order ("start-first", "stop-first") (default "stop-first") |
| `--rollback-parallelism` | uint | Maximum number of tasks rolled back simultaneously (0 to roll back all at once) (default 1) |
| `--secret` | secret | Specify secrets to expose to the service |
| `--stop-grace-period` | duration | Time to wait before force killing a container (ns/us/ms/s/m/h) (default 10s) |
| `--stop-signal` | string | Signal to stop the container |
| `--sysctl` | list | Sysctl options |
| `-t, --tty` |  | Allocate a pseudo-TTY |
| `--ulimit` | ulimit | Ulimit options (default []) |
| `--update-delay` | duration | Delay between updates (ns/us/ms/s/m/h) (default 0s) |
| `--update-failure-action` | string | Action on update failure ("pause", "continue", "rollback") (default "pause") |
| `--update-max-failure-ratio` | float | Failure rate to tolerate during an update (default 0) |
| `--update-monitor` | duration | Duration after each task update to monitor for failure (ns/us/ms/s/m/h) (default 5s) |
| `--update-order` | string | Update order ("start-first", "stop-first") (default "stop-first") |
| `--update-parallelism` | uint | Maximum number of tasks updated simultaneously (0 to update all at once) (default 1) |
| `-u, --user` | string | Username or UID (format: <name/uid>[:<group/gid>]) |
| `--with-registry-auth` |  | Send registry authentication details to swarm agents |
| `-w, --workdir` | string | Working directory inside the container |

## docker service inspect

Display detailed information on one or more services

```
docker service inspect [OPTIONS] SERVICE [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--pretty` |  | Print the information in a human friendly format |

## docker service logs

Fetch the logs of a service or task

```
docker service logs [OPTIONS] SERVICE|TASK
```
| Option | Type | Description |
|---|---|---|
| `--details` |  | Show extra details provided to logs |
| `-f, --follow` |  | Follow log output |
| `--no-resolve` |  | Do not map IDs to Names in output |
| `--no-task-ids` |  | Do not include task IDs in output |
| `--no-trunc` |  | Do not truncate output |
| `--raw` |  | Do not neatly format logs |
| `--since` | string | Show logs since timestamp (e.g. "2013-01-02T13:23:37Z") or relative (e.g. "42m" for 42 minutes) |
| `-n, --tail` | string | Number of lines to show from the end of the logs (default "all") |
| `-t, --timestamps` |  | Show timestamps |

## docker service ls

List services

```
docker service ls [OPTIONS]
```
Aliases: `docker service ls`, `docker service list`

| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-q, --quiet` |  | Only display IDs |

## docker service ps

List the tasks of one or more services

```
docker service ps [OPTIONS] SERVICE [SERVICE...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Pretty-print tasks using a Go template |
| `--no-resolve` |  | Do not map IDs to Names |
| `--no-trunc` |  | Do not truncate output |
| `-q, --quiet` |  | Only display task IDs |

## docker service rm

Remove one or more services

```
docker service rm SERVICE [SERVICE...]
```
Aliases: `docker service rm`, `docker service remove`

## docker service rollback

Revert changes to a service's configuration

```
docker service rollback [OPTIONS] SERVICE
```
| Option | Type | Description |
|---|---|---|
| `-d, --detach` |  | Exit immediately instead of waiting for the service to |
| `-q, --quiet` |  | Suppress progress output |

## docker service scale

Scale one or multiple replicated services

```
docker service scale SERVICE=REPLICAS [SERVICE=REPLICAS...]
```
| Option | Type | Description |
|---|---|---|
| `-d, --detach` |  | Exit immediately instead of waiting for the service to |

## docker service update

Update a service

```
docker service update [OPTIONS] SERVICE
```
| Option | Type | Description |
|---|---|---|
| `--args` | command | Service command args |
| `--cap-add` | list | Add Linux capabilities |
| `--cap-drop` | list | Drop Linux capabilities |
| `--config-add` | config | Add or update a config file on a service |
| `--config-rm` | list | Remove a configuration file |
| `--constraint-add` | list | Add or update a placement constraint |
| `--constraint-rm` | list | Remove a constraint |
| `--container-label-add` | list | Add or update a container label |
| `--container-label-rm` | list | Remove a container label by its key service account (Windows only) |
| `-d, --detach` |  | Exit immediately instead of waiting for the service to converge |
| `--dns-add` | list | Add or update a custom DNS server |
| `--dns-option-add` | list | Add or update a DNS option |
| `--dns-option-rm` | list | Remove a DNS option |
| `--dns-rm` | list | Remove a custom DNS server |
| `--dns-search-add` | list | Add or update a custom DNS search domain |
| `--dns-search-rm` | list | Remove a DNS search domain |
| `--endpoint-mode` | string | Endpoint mode (vip or dnsrr) |
| `--entrypoint` | command | Overwrite the default ENTRYPOINT of the image |
| `--env-add` | list | Add or update an environment variable |
| `--env-rm` | list | Remove an environment variable |
| `--force` |  | Force update even if no changes require it |
| `--generic-resource-add` | list | Add a Generic resource |
| `--generic-resource-rm` | list | Remove a Generic resource |
| `--group-add` | list | Add an additional supplementary user group to the container |
| `--group-rm` | list | Remove a previously added supplementary user group from the container |
| `--health-cmd` | string | Command to run to check health |
| `--health-interval` | duration | Time between running the check (ms/s/m/h) |
| `--health-retries` | int | Consecutive failures needed to report unhealthy |
| `--health-start-interval` | duration | Time between running the check during the start period (ms/s/m/h) |
| `--health-start-period` | duration | Start period for the container to initialize before counting retries towards unstable (ms/s/m/h) |
| `--health-timeout` | duration | Maximum time to allow one check to run (ms/s/m/h) |
| `--host-add` | list | Add a custom host-to-IP mapping ("host:ip") |
| `--host-rm` | list | Remove a custom host-to-IP mapping ("host:ip") |
| `--hostname` | string | Container hostname |
| `--image` | string | Service image tag |
| `--init` |  | Use an init inside each service container to forward signals and reap processes |
| `--isolation` | string | Service container isolation mode |
| `--label-add` | list | Add or update a service label |
| `--label-rm` | list | Remove a label by its key |
| `--limit-cpu` | decimal | Limit CPUs |
| `--limit-memory` | bytes | Limit Memory |
| `--limit-pids` | int | Limit maximum number of processes (default 0 = unlimited) |
| `--log-driver` | string | Logging driver for service |
| `--log-opt` | list | Logging driver options |
| `--max-concurrent` | uint | Number of job tasks to run concurrently (default equal to --replicas) |
| `--memory-swap` | bytes | Swap Bytes (-1 for unlimited) |
| `--memory-swappiness` | int | Tune memory swappiness (0-100), -1 to reset to default (default -1) |
| `--mount-add` | mount | Add or update a mount on a service |
| `--mount-rm` | list | Remove a mount by its target path |
| `--network-add` | network | Add a network |
| `--network-rm` | list | Remove a network |
| `--no-healthcheck` |  | Disable any container-specified HEALTHCHECK |
| `--no-resolve-image` |  | Do not query the registry to resolve image digest and supported platforms |
| `--oom-score-adj` | int | Tune host's OOM preferences (-1000 to 1000) |
| `--placement-pref-add` | pref | Add a placement preference |
| `--placement-pref-rm` | pref | Remove a placement preference |
| `--publish-add` | port | Add or update a published port |
| `--publish-rm` | port | Remove a published port by its target port |
| `-q, --quiet` |  | Suppress progress output |
| `--read-only` |  | Mount the container's root filesystem as read only |
| `--replicas` | uint | Number of tasks |
| `--replicas-max-per-node` | uint | Maximum number of tasks per node (default 0 = unlimited) |
| `--reserve-cpu` | decimal | Reserve CPUs |
| `--reserve-memory` | bytes | Reserve Memory |
| `--restart-condition` | string | Restart when condition is met ("none", "on-failure", "any") |
| `--restart-delay` | duration | Delay between restart attempts (ns/us/ms/s/m/h) |
| `--restart-max-attempts` | uint | Maximum number of restarts before giving up |
| `--restart-window` | duration | Window used to evaluate the restart policy (ns/us/ms/s/m/h) |
| `--rollback` |  | Rollback to previous specification |
| `--rollback-delay` | duration | Delay between task rollbacks (ns/us/ms/s/m/h) |
| `--rollback-failure-action` | string | Action on rollback failure ("pause", "continue") |
| `--rollback-max-failure-ratio` | float | Failure rate to tolerate during a rollback |
| `--rollback-monitor` | duration | Duration after each task rollback to monitor for failure (ns/us/ms/s/m/h) |
| `--rollback-order` | string | Rollback order ("start-first", "stop-first") |
| `--rollback-parallelism` | uint | Maximum number of tasks rolled back simultaneously (0 to roll back all at once) |
| `--secret-add` | secret | Add or update a secret on a service |
| `--secret-rm` | list | Remove a secret |
| `--stop-grace-period` | duration | Time to wait before force killing a container (ns/us/ms/s/m/h) |
| `--stop-signal` | string | Signal to stop the container |
| `--sysctl-add` | list | Add or update a Sysctl option |
| `--sysctl-rm` | list | Remove a Sysctl option |
| `-t, --tty` |  | Allocate a pseudo-TTY |
| `--ulimit-add` | ulimit | Add or update a ulimit option (default []) |
| `--ulimit-rm` | list | Remove a ulimit option |
| `--update-delay` | duration | Delay between updates (ns/us/ms/s/m/h) |
| `--update-failure-action` | string | Action on update failure ("pause", "continue", "rollback") |
| `--update-max-failure-ratio` | float | Failure rate to tolerate during an update |
| `--update-monitor` | duration | Duration after each task update to monitor for failure (ns/us/ms/s/m/h) |
| `--update-order` | string | Update order ("start-first", "stop-first") |
| `--update-parallelism` | uint | Maximum number of tasks updated simultaneously (0 to update all at once) |
| `-u, --user` | string | Username or UID (format: <name/uid>[:<group/gid>]) |
| `--with-registry-auth` |  | Send registry authentication details to swarm agents |
| `-w, --workdir` | string | Working directory inside the container |

## docker stack

Manage Swarm stacks

```
docker stack COMMAND
```
## docker stack config

Outputs the final config file, after doing merges and interpolations

```
docker stack config [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `-c, --compose-file` | strings | Path to a Compose file, or "-" to read from stdin |
| `--skip-interpolation` |  | Skip interpolation and output only merged config |

## docker stack deploy

Deploy a new stack or update an existing stack

```
docker stack deploy [OPTIONS] STACK
```
Aliases: `docker stack deploy`, `docker stack up`

| Option | Type | Description |
|---|---|---|
| `-c, --compose-file` | strings | Path to a Compose file, or "-" to read from stdin |
| `-d, --detach` |  | Exit immediately instead of waiting for the stack services to converge (default true) |
| `--prune` |  | Prune services that are no longer referenced |
| `-q, --quiet` |  | Suppress progress output |
| `--resolve-image` | string | Query the registry to resolve image digest and supported platforms ("always", "changed", "never") (default "always") |
| `--with-registry-auth` |  | Send registry authentication details to Swarm agents |

## docker stack ls

List stacks

```
docker stack ls [OPTIONS]
```
Aliases: `docker stack ls`, `docker stack list`

| Option | Type | Description |
|---|---|---|
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |

## docker stack ps

List the tasks in the stack

```
docker stack ps [OPTIONS] STACK
```
| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--no-resolve` |  | Do not map IDs to Names |
| `--no-trunc` |  | Do not truncate output |
| `-q, --quiet` |  | Only display task IDs |

## docker stack rm

Remove one or more stacks

```
docker stack rm [OPTIONS] STACK [STACK...]
```
Aliases: `docker stack rm`, `docker stack remove`, `docker stack down`

| Option | Type | Description |
|---|---|---|
| `-d, --detach` |  | Do not wait for stack removal (default true) |

## docker stack services

List the services in the stack

```
docker stack services [OPTIONS] STACK
```
| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-q, --quiet` |  | Only display IDs |

## docker swarm

Manage Swarm

```
docker swarm COMMAND
```
## docker swarm ca

Display and rotate the root CA

```
docker swarm ca [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--cert-expiry` | duration | Validity period for node certificates (ns/us/ms/s/m/h) (default 2160h0m0s) |
| `-d, --detach` |  | Exit immediately instead of waiting for the root rotation to converge certificate signing endpoints |
| `-q, --quiet` |  | Suppress progress output |
| `--rotate` |  | Rotate the swarm CA - if no certificate or key are provided, new ones will be generated |

## docker swarm init

Initialize a swarm

```
docker swarm init [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--advertise-addr` | string | Advertised address (format: "<ip/interface>[:port]") |
| `--autolock` |  | Enable manager autolocking (requiring an unlock key to start a stopped manager) |
| `--availability` | string | Availability of the node ("active", "pause", "drain") (default "active") |
| `--cert-expiry` | duration | Validity period for node certificates (ns/us/ms/s/m/h) (default 2160h0m0s) |
| `--data-path-addr` | string | Address or interface to use for data path traffic (format: "<ip/interface>") data path traffic (1024 - 49151). If no value is set or is set to 0, the default port (4789) is used. |
| `--default-addr-pool` | ipNetSlice | default address pool in CIDR format (default []) subnet mask length (default 24) |
| `--dispatcher-heartbeat` | duration | Dispatcher heartbeat period (ns/us/ms/s/m/h) (default 5s) more certificate signing endpoints |
| `--force-new-cluster` |  | Force create a new cluster from current state "<ip/interface>[:port]") (default 0.0.0.0:2377) |
| `--max-snapshots` | uint | Number of additional Raft snapshots to retain |
| `--snapshot-interval` | uint | Number of log entries between Raft snapshots (default 10000) |
| `--task-history-limit` | int | Task history retention limit (default 5) |

## docker swarm join

Join a swarm as a node and/or manager

```
docker swarm join [OPTIONS] HOST:PORT
```
| Option | Type | Description |
|---|---|---|
| `--advertise-addr` | string | Advertised address (format: "<ip/interface>[:port]") |
| `--availability` | string | Availability of the node ("active", "pause", "drain") (default "active") |
| `--data-path-addr` | string | Address or interface to use for data path traffic (format: "<ip/interface>") "<ip/interface>[:port]") (default 0.0.0.0:2377) |
| `--token` | string | Token for entry into the swarm |

## docker swarm join-token

Manage join tokens

```
docker swarm join-token [OPTIONS] (worker|manager)
```
| Option | Type | Description |
|---|---|---|
| `-q, --quiet` |  | Only display token |
| `--rotate` |  | Rotate join token |

## docker swarm leave

Leave the swarm

```
docker swarm leave [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force this node to leave the swarm, ignoring warnings |

## docker swarm unlock

Unlock swarm

```
docker swarm unlock
```
## docker swarm unlock-key

Manage the unlock key

```
docker swarm unlock-key [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `-q, --quiet` |  | Only display token |
| `--rotate` |  | Rotate unlock key |

## docker swarm update

Update the swarm

```
docker swarm update [OPTIONS]
```
| Option | Type | Description |
|---|---|---|
| `--autolock` |  | Change manager autolocking setting (true/false) |
| `--cert-expiry` | duration | Validity period for node certificates (ns/us/ms/s/m/h) (default 2160h0m0s) |
| `--dispatcher-heartbeat` | duration | Dispatcher heartbeat period (ns/us/ms/s/m/h) (default 5s) certificate signing endpoints |
| `--max-snapshots` | uint | Number of additional Raft snapshots to retain |
| `--snapshot-interval` | uint | Number of log entries between Raft snapshots (default 10000) |
| `--task-history-limit` | int | Task history retention limit (default 5) |

## docker attach

Attach local standard input, output, and error streams to a running container

```
docker attach [OPTIONS] CONTAINER
```
Aliases: `docker container attach`, `docker attach`

| Option | Type | Description |
|---|---|---|
| `--detach-keys` | string | Override the key sequence for detaching a container |
| `--no-stdin` |  | Do not attach STDIN |
| `--sig-proxy` |  | Proxy all received signals to the process (default true) |

## docker commit

Create a new image from a container's changes

```
docker commit [OPTIONS] CONTAINER [REPOSITORY[:TAG]]
```
Aliases: `docker container commit`, `docker commit`

| Option | Type | Description |
|---|---|---|
| `-a, --author` | string | Author (e.g., "John Hannibal Smith <hannibal@a-team.com>") |
| `-c, --change` | list | Apply Dockerfile instruction to the created image |
| `-m, --message` | string | Commit message |
| `--no-pause` |  | Disable pausing container during commit |

## docker cp

docker cp [OPTIONS] SRC_PATH|- CONTAINER:DEST_PATH

```
docker cp [OPTIONS] CONTAINER:SRC_PATH DEST_PATH|-
```
Aliases: `docker container cp`, `docker cp`

| Option | Type | Description |
|---|---|---|
| `-a, --archive` |  | Archive mode (copy all uid/gid information) |
| `-L, --follow-link` |  | Always follow symlinks in SRC_PATH |
| `-q, --quiet` |  | Suppress progress output during copy. Progress output is automatically suppressed if no terminal is attached |

## docker create

Create a new container

```
docker create [OPTIONS] IMAGE [COMMAND] [ARG...]
```
Aliases: `docker container create`, `docker create`

| Option | Type | Description |
|---|---|---|
| `--add-host` | list | Add a custom host-to-IP mapping (host:ip) |
| `--annotation` | map | Add an annotation to the container (passed through to the OCI runtime) (default map[]) |
| `-a, --attach` | list | Attach to STDIN, STDOUT or STDERR between 10 and 1000, or 0 to disable (default 0) |
| `--blkio-weight-device` | list | Block IO weight (relative device weight) (default []) |
| `--cap-add` | list | Add Linux capabilities |
| `--cap-drop` | list | Drop Linux capabilities |
| `--cgroup-parent` | string | Optional parent cgroup for the container |
| `--cgroupns` | string | Cgroup namespace to use (host/private) 'host':    Run the container in the Docker host's cgroup namespace 'private': Run the container in its own private cgroup namespace '':        Use the cgroup namespace as configured by the default-cgroupns-mode option on the daemon (default) |
| `--cidfile` | string | Write the container ID to the file |
| `--cpu-count` | int | CPU count (Windows only) |
| `--cpu-percent` | int | CPU percent (Windows only) |
| `--cpu-period` | int | Limit CPU CFS (Completely Fair Scheduler) period |
| `--cpu-quota` | int | Limit CPU CFS (Completely Fair Scheduler) quota |
| `--cpu-rt-period` | int | Limit CPU real-time period in microseconds |
| `--cpu-rt-runtime` | int | Limit CPU real-time runtime in microseconds |
| `-c, --cpu-shares` | int | CPU shares (relative weight) |
| `--cpus` | decimal | Number of CPUs |
| `--cpuset-cpus` | string | CPUs in which to allow execution (0-3, 0,1) |
| `--cpuset-mems` | string | MEMs in which to allow execution (0-3, 0,1) |
| `--device` | list | Add a host device to the container |
| `--device-cgroup-rule` | list | Add a rule to the cgroup allowed devices list |
| `--device-read-bps` | list | Limit read rate (bytes per second) from a device (default []) |
| `--device-read-iops` | list | Limit read rate (IO per second) from a device (default []) |
| `--device-write-bps` | list | Limit write rate (bytes per second) to a device (default []) |
| `--device-write-iops` | list | Limit write rate (IO per second) to a device (default []) |
| `--dns` | list | Set custom DNS servers |
| `--dns-option` | list | Set DNS options |
| `--dns-search` | list | Set custom DNS search domains |
| `--domainname` | string | Container NIS domain name |
| `--entrypoint` | string | Overwrite the default ENTRYPOINT of the image |
| `-e, --env` | list | Set environment variables |
| `--env-file` | list | Read in a file of environment variables |
| `--expose` | list | Expose a port or a range of ports container ('all' to pass all GPUs) |
| `--group-add` | list | Add additional groups to join |
| `--health-cmd` | string | Command to run to check health |
| `--health-interval` | duration | Time between running the check (ms/s/m/h) (default 0s) |
| `--health-retries` | int | Consecutive failures needed to report unhealthy |
| `--health-start-interval` | duration | Time between running the check during the start period (ms/s/m/h) (default 0s) |
| `--health-start-period` | duration | Start period for the container to initialize before starting health-retries countdown (ms/s/m/h) (default 0s) |
| `--health-timeout` | duration | Maximum time to allow one check to run (ms/s/m/h) (default 0s) |
| `--help` |  | Print usage |
| `-h, --hostname` | string | Container host name |
| `--init` |  | Run an init inside the container that forwards signals and reaps processes |
| `-i, --interactive` |  | Keep STDIN open even if not attached |
| `--io-maxbandwidth` | bytes | Maximum IO bandwidth limit for the system drive (Windows only) |
| `--io-maxiops` | uint | Maximum IOps limit for the system drive (Windows only) |
| `--ip` | ip | IPv4 address (e.g., 172.30.100.104) |
| `--ip6` | ip | IPv6 address (e.g., 2001:db8::33) |
| `--ipc` | string | IPC mode to use |
| `--isolation` | string | Container isolation technology |
| `-l, --label` | list | Set meta data on a container |
| `--label-file` | list | Read in a line delimited file of labels |
| `--link` | list | Add link to another container |
| `--link-local-ip` | list | Container IPv4/IPv6 link-local addresses |
| `--log-driver` | string | Logging driver for the container |
| `--log-opt` | list | Log driver options |
| `--mac-address` | string | Container MAC address (e.g., 92:d0:c6:0a:29:33) |
| `-m, --memory` | bytes | Memory limit |
| `--memory-reservation` | bytes | Memory soft limit |
| `--memory-swap` | bytes | Swap limit equal to memory plus swap: '-1' to enable unlimited swap |
| `--memory-swappiness` | int | Tune container memory swappiness (0 to 100) (default -1) |
| `--mount` | mount | Attach a filesystem mount to the container |
| `--name` | string | Assign a name to the container |
| `--network` | network | Connect a container to a network |
| `--network-alias` | list | Add network-scoped alias for the container |
| `--no-healthcheck` |  | Disable any container-specified HEALTHCHECK |
| `--oom-kill-disable` |  | Disable OOM Killer |
| `--oom-score-adj` | int | Tune host's OOM preferences (-1000 to 1000) |
| `--pid` | string | PID namespace to use |
| `--pids-limit` | int | Tune container pids limit (set -1 for unlimited) |
| `--platform` | string | Set platform if server is multi-platform capable |
| `--privileged` |  | Give extended privileges to this container |
| `-p, --publish` | list | Publish a container's port(s) to the host |
| `-P, --publish-all` |  | Publish all exposed ports to random ports |
| `--pull` | string | Pull image before creating ("always", "missing", "never") (default "missing") |
| `-q, --quiet` |  | Suppress the pull output |
| `--read-only` |  | Mount the container's root filesystem as read only |
| `--restart` | string | Restart policy to apply when a container exits (default "no") |
| `--rm` |  | Automatically remove the container and its associated anonymous volumes when it exits |
| `--runtime` | string | Runtime to use for this container |
| `--security-opt` | list | Security Options |
| `--shm-size` | bytes | Size of /dev/shm |
| `--stop-signal` | string | Signal to stop the container |
| `--stop-timeout` | int | Timeout (in seconds) to stop a container |
| `--storage-opt` | list | Storage driver options for the container |
| `--sysctl` | map | Sysctl options (default map[]) |
| `--tmpfs` | list | Mount a tmpfs directory |
| `-t, --tty` |  | Allocate a pseudo-TTY |
| `--ulimit` | ulimit | Ulimit options (default []) |
| `--umask` | umask | Set umask for the container |
| `--use-api-socket` |  | Bind mount Docker API socket and required auth |
| `-u, --user` | string | Username or UID (format: <name/uid>[:<group/gid>]) |
| `--userns` | string | User namespace to use |
| `--uts` | string | UTS namespace to use |
| `-v, --volume` | list | Bind mount a volume |
| `--volume-driver` | string | Optional volume driver for the container |
| `--volumes-from` | list | Mount volumes from the specified container(s) |
| `-w, --workdir` | string | Working directory inside the container |

## docker diff

Inspect changes to files or directories on a container's filesystem

```
docker diff CONTAINER
```
Aliases: `docker container diff`, `docker diff`

## docker events

Get real time events from the server

```
docker events [OPTIONS]
```
Aliases: `docker system events`, `docker events`

| Option | Type | Description |
|---|---|---|
| `-f, --filter` | filter | Filter output based on conditions provided |
| `--format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--since` | string | Show all events created since timestamp |
| `--until` | string | Stream events until this timestamp |

## docker export

Export a container's filesystem as a tar archive

```
docker export [OPTIONS] CONTAINER
```
Aliases: `docker container export`, `docker export`

| Option | Type | Description |
|---|---|---|
| `-o, --output` | string | Write to a file, instead of STDOUT |

## docker history

Show the history of an image

```
docker history [OPTIONS] IMAGE
```
Aliases: `docker image history`, `docker history`

| Option | Type | Description |
|---|---|---|
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-H, --human` |  | Print sizes and dates in human readable format (default true) |
| `--no-trunc` |  | Don't truncate output |
| `--platform` | string | Show history for the given platform. Formatted as "os[/arch[/variant]]" (e.g., "linux/amd64") |
| `-q, --quiet` |  | Only show image IDs |

## docker import

Import the contents from a tarball to create a filesystem image

```
docker import [OPTIONS] file|URL|- [REPOSITORY[:TAG]]
```
Aliases: `docker image import`, `docker import`

| Option | Type | Description |
|---|---|---|
| `-c, --change` | list | Apply Dockerfile instruction to the created image |
| `-m, --message` | string | Set commit message for imported image |
| `--platform` | string | Set platform if server is multi-platform capable |

## docker inspect

Return low-level information on Docker objects

```
docker inspect [OPTIONS] NAME|ID [NAME|ID...]
```
| Option | Type | Description |
|---|---|---|
| `-f, --format` | string | Format output using a custom template: 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `-s, --size` |  | Display total file sizes if the type is container |
| `--type` | string | Only inspect objects of the given type |

## docker kill

Kill one or more running containers

```
docker kill [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container kill`, `docker kill`

| Option | Type | Description |
|---|---|---|
| `-s, --signal` | string | Signal to send to the container |

## docker load

Load an image from a tar archive or STDIN

```
docker load [OPTIONS]
```
Aliases: `docker image load`, `docker load`

| Option | Type | Description |
|---|---|---|
| `-i, --input` | string | Read from tar archive file, instead of STDIN |
| `--platform` | strings | Load only the given platform(s). Formatted as a comma-separated list of "os[/arch[/variant]]" (e.g., "linux/amd64,linux/arm64/v8"). |
| `-q, --quiet` |  | Suppress the load output |

## docker logs

Fetch the logs of a container

```
docker logs [OPTIONS] CONTAINER
```
Aliases: `docker container logs`, `docker logs`

| Option | Type | Description |
|---|---|---|
| `--details` |  | Show extra details provided to logs |
| `-f, --follow` |  | Follow log output |
| `--since` | string | Show logs since timestamp (e.g. "2013-01-02T13:23:37Z") or relative (e.g. "42m" for 42 minutes) |
| `-n, --tail` | string | Number of lines to show from the end of the logs (default "all") |
| `-t, --timestamps` |  | Show timestamps |
| `--until` | string | Show logs before a timestamp (e.g. "2013-01-02T13:23:37Z") or relative (e.g. "42m" for 42 minutes) |

## docker pause

Pause all processes within one or more containers

```
docker pause CONTAINER [CONTAINER...]
```
Aliases: `docker container pause`, `docker pause`

## docker port

List port mappings or a specific mapping for the container

```
docker port CONTAINER [PRIVATE_PORT[/PROTO]]
```
Aliases: `docker container port`, `docker port`

## docker rename

Rename a container

```
docker rename CONTAINER NEW_NAME
```
Aliases: `docker container rename`, `docker rename`

## docker restart

Restart one or more containers

```
docker restart [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container restart`, `docker restart`

| Option | Type | Description |
|---|---|---|
| `-s, --signal` | string | Signal to send to the container |
| `-t, --timeout` | int | Seconds to wait before killing the container |

## docker rm

Remove one or more containers

```
docker rm [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container rm`, `docker container remove`, `docker rm`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force the removal of a running container (uses SIGKILL) |
| `-l, --link` |  | Remove the specified link |
| `-v, --volumes` |  | Remove anonymous volumes associated with the container |

## docker rmi

Remove one or more images

```
docker rmi [OPTIONS] IMAGE [IMAGE...]
```
Aliases: `docker image rm`, `docker image remove`, `docker rmi`

| Option | Type | Description |
|---|---|---|
| `-f, --force` |  | Force removal of the image |
| `--no-prune` |  | Do not delete untagged parents |
| `--platform` | strings | Remove only the given platform variant. Formatted as "os[/arch[/variant]]" (e.g., "linux/amd64") |

## docker save

Save one or more images to a tar archive (streamed to STDOUT by default)

```
docker save [OPTIONS] IMAGE [IMAGE...]
```
Aliases: `docker image save`, `docker save`

| Option | Type | Description |
|---|---|---|
| `-o, --output` | string | Write to a file, instead of STDOUT |
| `--platform` | strings | Save only the given platform(s). Formatted as a comma-separated list of "os[/arch[/variant]]" (e.g., "linux/amd64,linux/arm64/v8") |

## docker start

Start one or more stopped containers

```
docker start [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container start`, `docker start`

| Option | Type | Description |
|---|---|---|
| `-a, --attach` |  | Attach STDOUT/STDERR and forward signals |
| `--checkpoint` | string | Restore from this checkpoint |
| `--checkpoint-dir` | string | Use a custom checkpoint storage directory |
| `--detach-keys` | string | Override the key sequence for detaching a container |
| `-i, --interactive` |  | Attach container's STDIN |

## docker stats

Display a live stream of container(s) resource usage statistics

```
docker stats [OPTIONS] [CONTAINER...]
```
Aliases: `docker container stats`, `docker stats`

| Option | Type | Description |
|---|---|---|
| `-a, --all` |  | Show all containers (default shows just running) |
| `--format` | string | Format output using a custom template: 'table':            Print output in table format with column headers (default) 'table TEMPLATE':   Print output in table format using the given Go template 'json':             Print in JSON format 'TEMPLATE':         Print output using the given Go template. Refer to https://docs.docker.com/go/formatting/ for more information about formatting output with templates |
| `--no-stream` |  | Disable streaming stats and only pull the first result |
| `--no-trunc` |  | Do not truncate output |

## docker stop

Stop one or more running containers

```
docker stop [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container stop`, `docker stop`

| Option | Type | Description |
|---|---|---|
| `-s, --signal` | string | Signal to send to the container |
| `-t, --timeout` | int | Seconds to wait before killing the container |

## docker tag

Create a tag TARGET_IMAGE that refers to SOURCE_IMAGE

```
docker tag SOURCE_IMAGE[:TAG] TARGET_IMAGE[:TAG]
```
Aliases: `docker image tag`, `docker tag`

## docker top

Display the running processes of a container

```
docker top CONTAINER [ps OPTIONS]
```
Aliases: `docker container top`, `docker top`

## docker unpause

Unpause all processes within one or more containers

```
docker unpause CONTAINER [CONTAINER...]
```
Aliases: `docker container unpause`, `docker unpause`

## docker update

Update configuration of one or more containers

```
docker update [OPTIONS] CONTAINER [CONTAINER...]
```
Aliases: `docker container update`, `docker update`

| Option | Type | Description |
|---|---|---|
| `--cpu-period` | int | Limit CPU CFS (Completely Fair Scheduler) period |
| `--cpu-quota` | int | Limit CPU CFS (Completely Fair Scheduler) quota |
| `--cpu-rt-period` | int | Limit the CPU real-time period in microseconds |
| `--cpu-rt-runtime` | int | Limit the CPU real-time runtime in microseconds |
| `-c, --cpu-shares` | int | CPU shares (relative weight) |
| `--cpus` | decimal | Number of CPUs |
| `--cpuset-cpus` | string | CPUs in which to allow execution (0-3, 0,1) |
| `--cpuset-mems` | string | MEMs in which to allow execution (0-3, 0,1) |
| `-m, --memory` | bytes | Memory limit |
| `--memory-reservation` | bytes | Memory soft limit |
| `--memory-swap` | bytes | Swap limit equal to memory plus swap: -1 to enable unlimited swap |
| `--pids-limit` | int | Tune container pids limit (set -1 for unlimited) |
| `--restart` | string | Restart policy to apply when a container exits |

## docker wait

Block until one or more containers stop, then print their exit codes

```
docker wait CONTAINER [CONTAINER...]
```
Aliases: `docker container wait`, `docker wait`
