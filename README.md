# Loci Lab

Learn DevOps tools with the memory-palace (method of loci) technique, plus real practice in fresh sandboxes.

**Every tool is a tower.** You start at the top and walk down a spiral staircase: level 1 has one apartment, level 2 has two, level 3 three, and so on, for as many levels as the tool needs. **Every apartment is a chapter** of the official documentation, with its own unique floor plan. **Every object** in it (a red umbrella in the hallway, a doorbell, a teapot) holds **exactly one concept**, described through all the senses: sight, sound, touch, smell, taste, weight, motion, size.

Each object is a lesson in five steps:

1. **Visualize**: the senses one by one, then the link between object and concept
2. **Learn**: a short explanation from the official docs, at most two commands, a link to the source page
3. **Cards**: active recall with spaced repetition (1, 3, 7, 16, 35 days)
4. **Practice**: a task in a sandbox wiped clean for it; you type in the terminal, the lab watches and gives you a ★. **Check it yourself** shows the commands to verify your work. **🔧 Fix it** tasks start with something broken on purpose
5. **Explain**: write it in your own words; your local LLM grades it (Feynman technique)

Apartments end with a **project** that combines the whole chapter. **Walk this apartment** tests recall object by object (also in reverse, from concept to object), and **Walk the tower** flies the 3D camera down the whole spiral, house by house. **Exam** gives you random tasks against the clock with no hints; **Stats** shows what you forget most and which commands you have never used. Every tower can also be browsed as a classic **list** of chapters, topics and lessons.

The rules for building towers are in [`docs/LOCI-RULES.md`](docs/LOCI-RULES.md), and the format is in [`modules/SCHEMA.md`](modules/SCHEMA.md).

## Requirements

- Ubuntu or Debian (other Linux: install Docker and Ollama by hand)
- About 8 GB free disk (model, images, lab); more for bigger models
- Free ports on localhost: 4321 (platform), 7681 (terminal), 7700 (exec API)
- RAM: the default model `qwen3:1.7b` (1.4 GB download) runs on the CPU in about 2–3 GB of RAM; no GPU needed

`./lab install` sets up everything else.

## Using an Ollama you already have

If Qwen already runs in Ollama on another machine (your desktop, the host of this VM, a server), point the lab at it. Nothing gets installed and no model is downloaded:

```bash
./lab connect 192.168.1.50                 # port 11434 is assumed
./lab connect http://192.168.1.50:11434 qwen3:14b   # or name the model
```

`connect` lists the models on that Ollama, picks the first `qwen*` one unless you name another, and saves `OLLAMA_URL` and `OLLAMA_MODEL` in `.env`. After that, `./lab install` skips Ollama entirely (or do both at once: `./lab install --ollama-url 192.168.1.50`).

The other machine must accept connections from the network. Ollama listens only on localhost by default, so on that machine:

```bash
sudo systemctl edit ollama        # add these two lines:
#   [Service]
#   Environment="OLLAMA_HOST=0.0.0.0"
sudo systemctl restart ollama
```

On the Windows or macOS app, set the environment variable `OLLAMA_HOST=0.0.0.0` and restart Ollama. Also allow port 11434 in its firewall. Check from the lab machine: `curl http://192.168.1.50:11434/api/tags`.

## Quick start

```bash
./lab install         # curl, Docker Engine + Compose, Ollama, model qwen3:1.7b
./lab doctor          # checks docker, compose, ports, Ollama, model and GPU
./lab start           # builds and starts platform + sandbox controller + lab engine
```

Installer options:

| Option | Effect |
|---|---|
| `--model qwen3:8b` | use another model; saved in `.env` and used by every later command |
| `--no-model` | skip the model download |
| `--gpu-driver` | also install the recommended NVIDIA driver (Ubuntu; reboot afterwards) |
| `--yes` | no confirmation prompt |

Docker comes from Docker's own apt repository and Ollama from its official installer. If the distro's `docker.io` package is already installed, only the Compose plugin is added. Choosing a model (sizes as listed on ollama.com):

| Model | Download | Fits | Grading quality |
|---|---|---|---|
| `qwen3:0.6b` | 0.5 GB | any machine | basic, short comments |
| **`qwen3:1.7b`** (default) | 1.4 GB | CPU, 4 GB RAM free | good enough for feedback |
| `qwen3:4b` | 2.5 GB | CPU with 8 GB RAM, or small GPU | noticeably better |
| `qwen3:14b` | 9.3 GB | GPU with 12–16 GB VRAM | best |

Pass/fail on tasks never depends on the model: it comes from the automatic checks. The model only writes feedback and grades explanations. The context window is 4096 tokens by default; raise it with `OLLAMA_NUM_CTX=8192` in `.env` on a bigger machine.

Then open **http://localhost:4321**.

| Command | What it does |
|---|---|
| `./lab install` | install Docker, Compose, Ollama and the model |
| `./lab connect <host>` | use an Ollama that already runs elsewhere |
| `./lab start` | start the platform, the controller and the engine |
| `./lab status` | containers, Ollama and model status |
| `./lab reset` | remove the current sandbox (`--full` also clears cached images) |
| `./lab logs platform` | follow a service's logs |
| `./lab stop` | stop everything |

To switch models later: `./lab install --model qwen3:4b` (downloads it and saves the choice), then `./lab start` again.

## How it fits together

```
 browser ── http://localhost:4321 ──► platform (Node, host network) ──► Ollama (local or on your LAN)
    │                                    │  modules/*.json, data/progress.json
    │                                    └── controller 127.0.0.1:7700 ─┐
    └──── http://localhost:7681 ──► toolbox: web terminal + sandbox controller
                                         │ DOCKER_HOST=tcp://engine:2375
                                         ▼
                                       engine (isolated Docker daemon)
                                         ├── loci-mirror  (cache of Docker Hub images)
                                         └── loci-sbx     (the fresh sandbox of the current task)
```

- **platform** runs on the host network, so it reaches Ollama on this machine or anywhere on your LAN (`./lab connect`).
- **toolbox** holds the web terminal and the sandbox controller. For every task it removes the old sandbox, builds a new one from `sandboxes/<kind>/`, runs the task's setup, and the terminal opens inside it. **Check** runs the task's checks inside the sandbox.
- **engine** is a separate Docker daemon. Sandboxes and their containers never touch the containers on your own machine. A pull-through cache keeps images, so fresh sandboxes start fast after the first pull.
- The controller and the terminal can run any command, so they are bound to **127.0.0.1 only**. From another computer, use an SSH tunnel: `ssh -L 4321:localhost:4321 -L 7681:localhost:7681 user@lab-machine`.

## Towers

| Tower | Levels | Apartments | Objects | Tasks |
|---|---|---|---|---|
| **Docker** | 5 | Gatehouse · Workshop, Bakery · Dining Hall, Telephone Exchange, Cellar Vaults · Theatre (Compose), Post Office (registries), Watchtower (security), Lighthouse (operations) · Alchemist's Laboratory (BuildKit), Embassy (daemon, contexts), Railway Station (networking), Clocktower (internals), Beehive (Swarm) | 135 | 87 tasks (14 🔧 fix-it) + 15 projects |

| **Git** | 4 | Scriptorium · Orchard (branches), Library (history) · Harbour (remotes), Tailor's Shop (undo), Cartographer (rewriting) · Toolshed (stash, worktrees, bisect, tags), Monastery (internals), Guild Hall (team workflow, hooks), Vault (submodules, big repos, purging history) | 90 | 60 tasks (8 🔧 fix-it) + 10 projects |

| **Kubernetes** | 4 | Control Tower · Greenhouse (Pods), Factory (workloads) · Crossroads Inn (Services, Ingress, NetworkPolicy), Apothecary (config, Secrets, resources), Granary (storage) · Seating Hall (scheduling), Keep (RBAC, security), Infirmary (probes, troubleshooting), Shipyard (Kustomize, Helm, CRDs) | 90 | 59 tasks (8 🔧 fix-it) + 10 projects |

| **OpenShift** | 3 | Harbourmaster's Office · Ferry Terminal (apps, routes), Foundry (builds, image streams) · Customs House (SCC, RBAC, quotas), Shipyard Guild (operators, templates, Helm), Lighthouse Workshop (troubleshooting) | 54 | 44 tasks (4 🔧 fix-it) + 6 projects |

### OpenShift: your own OpenShift Local

The OpenShift tower practises on a real OpenShift 4 cluster: **OpenShift Local** (CRC) on the lab machine. It needs 4 CPU cores, about 11 GB of free RAM, 35 GB of disk, KVM, and a free Red Hat account for the pull secret.

1. Install it from https://console.redhat.com/openshift/create/local, then `crc setup && crc start -p pull-secret.txt` (the first start takes 10-20 minutes).
2. `./lab connect-openshift` reads `crc ip` and the kubeadmin/developer passwords (`crc console --credentials`), saves them in `.env` (mode 600), and starts a small forwarder container (`loci-crc-bridge`, socat) that listens **only on the lab network's gateway address** (ports 16443, 10080, 10443), never on your LAN. If `ufw` blocks it, the command prints the one `ufw allow` line it needs.
3. Open the OpenShift tower and press Start. The sandbox is a client (`oc`, `kubectl`, `helm`): `api.crc.testing` and `*.apps-crc.testing` resolve inside it, so routes work with plain `curl`.

The lab logs in as **kubeadmin** and creates only projects and groups named **`lab-*`**; between tasks it deletes exactly those (and SCC grants for their service accounts). Your own projects on the cluster are never touched. After `crc delete`/`crc start` the password changes: run `./lab connect-openshift` again.

GitHub Actions cannot run OpenShift, so CI only builds this sandbox and checks its tools. Test every task on your machine with `./lab selftest openshift` (or `./lab selftest openshift route,scc` for some); your progress is saved before and restored after. Levels are written in `tools/levels/ocp_*.py` and built with `python3 -m tools.levels.build_openshift`.

Each tower brings its own sandbox (`sandboxes/<kind>/`): OpenShift tasks run against your OpenShift Local (above), Docker tasks run in a Docker-in-Docker container, Git tasks in a small Alpine with Git and local "remote" repositories under `/srv/git`, Kubernetes tasks on a real one-node **k3s** cluster (kubectl, helm, jq, yq) that is wiped between tasks in a few seconds and keeps its pulled images. The terminal opens the kind you used last. Git levels are written in `tools/levels/git_*.py` and built with `python3 -m tools.levels.build_git`; its command reference comes from `tools/git_cli_inventory.py`.

Every task of every tower is tested on a real Docker engine by GitHub Actions (`.github/workflows/towers.yml`): the checks must fail on a fresh sandbox, pass after the reference solution, and every "Check it yourself" command must work. Run the same test locally with `python3 tools/test_tasks.py docker` while the lab runs. Levels 4+ are written in `tools/levels/docker_level*.py` and merged with `python3 -m tools.levels.build_docker`.

Towers (decks) are JSON files in `modules/`. The **Deck** menu at the top switches what you are learning; **＋ Add a deck** imports new towers (imported ones can be deleted, built-in ones only hidden). Progress lives in `data/progress.json`. **Download backup** on the Add a deck page saves progress, stars, exams and your own images and texts in one file; **Restore** brings it back.

## Make a place yours

On every object page, **✎ Make it yours** lets you replace what sits on that binding place: your own image (choose a file, drag it in, or paste with Ctrl+V; it is shrunk to 640 px), your own object name, and your own picture in words. Tick *Show only my words* to hide the given senses. Your version appears everywhere: floor plan, lists, walks and reviews. **Restore original** brings ours back.

Your images and texts live in `data/custom/` next to your progress, so back that folder up too.

## Reference

Every tower has a **Reference** page (button on the tower page): all 276 Docker commands from the official CLI reference plus 30 hand-written recipes (one-liners, debugging, cleanup, security).

- `/` searches commands, flags and recipes; `Esc` clears; `1`–`9` jump to a section. **Common** shows the everyday commands, **All** shows everything.
- Each command shows **where it lives in the tower** (object number and name, click to open it) and a ★ once you have used it in a passed task.
- **▶ Terminal** pastes the command at the terminal prompt without running it: read it, edit it, press Enter. The same button is on every command in the lessons.

The data is built with `python3 tools/build_reference.py docker` from `docs/reference/docker-cli.json` and `docs/reference/docker-recipes.json`.

## Troubleshooting

- **"Lab" dot is red**: the controller is not running. Run `./lab start`.
- **"Lab" dot is orange**: the controller is up, the engine is still starting.
- **First "Start fresh sandbox" takes minutes**: the sandbox image is being built once (the controller also builds it in the background right after `./lab start`). Later starts take seconds.
- **LLM dot is red or orange**: Ollama is not reachable, or the model is missing. Use `./lab connect <host>` for an Ollama on another machine. Everything except tutor feedback and explanation grading still works.
- **Terminal says "No sandbox yet"**: press Start fresh sandbox on a lesson or task, or Reconnect above the terminal.
