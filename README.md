# Loci Lab

Learn DevOps tools with the memory-palace (method of loci) technique, plus real practice.

Every tool is a building, and every concept is a room in it. You walk through the rooms in a fixed order, and in each room you learn in six steps:

1. **Image**: a vivid, absurd scene that ties the place to the concept
2. **Key points**: the facts that matter
3. **Commands**: the CLI, with memory hooks for the flags
4. **Cards**: active recall with spaced repetition (1, 3, 7, 16, 35 days)
5. **Task**: a real command in a real lab, checked automatically
6. **Explain**: you write it in your own words and a local LLM grades it (Feynman technique)

Each room has three levels: **Basics**, **Under the hood** and **Exam**. **Walk the palace** is a recall test that takes you room by room. **Review** brings back the cards that are due.

Everything runs on your machine. The grading is done by your own Ollama model, so it works offline after the first build.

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
./lab start docker    # builds and starts platform + toolbox + an isolated Docker daemon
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
| `./lab start docker` | start the platform and the Docker lab profile |
| `./lab status` | containers, Ollama and model status |
| `./lab reset` | remove every lab container, network and volume (`--full` removes images too) |
| `./lab logs platform` | follow a service's logs |
| `./lab stop` | stop everything |

To switch models later: `./lab install --model qwen3:4b` (downloads it and saves the choice), then `./lab start docker` again.

## How it fits together

```
 browser ── http://localhost:4321 ──► platform (Node, host network)
                                        │  ├── modules/*.json, data/progress.json
                                        │  ├── Ollama  127.0.0.1:11434  (grading)
                                        │  └── exec API 127.0.0.1:7700 ─┐
 browser ── http://localhost:7681 ──► toolbox (ttyd + CLIs) ◄───────────┘
                                        │ DOCKER_HOST=tcp://dind:2375
                                        ▼
                                      dind (isolated Docker daemon, profile "docker")
```

- **platform** runs on the host network, so it reaches your existing Ollama at `127.0.0.1:11434` without any change to Ollama.
- **toolbox** is the machine you practise on. It has a web terminal (the Terminal button) and a small exec API that runs the commands you submit for tasks.
- **dind** is a separate Docker daemon. Lab containers never touch the containers on your own machine, and `./lab reset` wipes them cleanly. Ports you publish in the lab are reachable from the toolbox as `http://dind:<port>`.
- The exec API and the terminal can run any command, so they are bound to **127.0.0.1 only**. Do not publish them further.

## Modules

Modules are JSON files in `modules/`. The format is in [`modules/SCHEMA.md`](modules/SCHEMA.md). You can also import one from the Library page. Re-importing a module with the same `id` replaces it and keeps your progress.

Progress lives in `data/progress.json`. Back up that file to keep your history.

## Roadmap

| Phase | Content | Lab profile |
|---|---|---|
| **1 (this)** | Platform, web terminal, local LLM grading, **Docker** module (9 rooms × 3 levels, 73 cards, 27 checked tasks) | `docker` |
| 2 | Linux/bash, Git, Kubernetes | `k8s` (kind) |
| 3 | OpenShift (CRC), Terraform, Ansible, CI/CD, cloud CLIs via Floci, Prometheus/Grafana | `openshift`, `cloud` |

Only one heavy profile runs at a time, which keeps the lab within 32 GB of RAM next to the model on the GPU.

## Troubleshooting

- **"Lab" dot is red**: the toolbox is not running. Run `./lab start docker`.
- **"Lab" dot is orange**: the toolbox is up but the Docker daemon is not. Run `./lab start docker` (not just `docker compose up`).
- **LLM dot is red or orange**: Ollama is not running, or the model is missing (`ollama pull qwen3:1.7b`). Everything except grading still works.
- **A task needs earlier state** (e.g. the `plate` container): press **Prepare the lab** on the task.
- **Interactive commands** (`-it`, `sh`) time out in the task box. Use the Terminal for those.
