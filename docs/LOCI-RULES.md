# Loci binding rules

These rules govern every tower in Loci Lab (Docker, Git, Kubernetes, OpenShift, …).
Module authors (human or AI) follow them; the platform's validator enforces the
mechanical ones (marked **[checked]**).

## 1. The building

| Palace part | Means | Rule |
|---|---|---|
| **Tower** | one tool (Docker, Git…) | one module file = one tower **[checked: level sizes]** |
| **Level** | a stage of mastery, top = first | **level N holds exactly N apartments**: level 1 one, level 2 two, level 3 three… (only the last level may hold fewer) |
| **Apartment** | one chapter of the official docs | unique floor plan, 3–6 rooms, a named entrance |
| **Room** | one topic inside the chapter | real room name (Hallway, Kitchen, Study…), 3–6 spots |
| **Spot (object)** | **one concept** = one lesson | a physical object at a fixed place in the room |

- You start at the top and walk **down the stairs**. The tower has as many levels as the topic needs to fit everything.
- Concepts follow the learning order of the official documentation.
- Inside a room, spots are walked **clockwise from the door**. The order in the file is the walking order.
- Every apartment is different: different rooms, sizes, entrance, and objects. Nothing repeats inside a tower. **[checked: object names unique]**

## 2. One object, one concept

- An object carries **exactly one** concept: one fact, one command idea, one distinction. Never a list.
- If you need "and" to name the concept, split it into two objects.
- Per object: **at most 2 commands** **[checked]**, 2–4 flashcards **[checked]**, a short body (2–5 sentences, ≤ 120 words) **[checked]**, and at most one small task.
- Opposites become **neighbouring paired objects** with opposite sensations (an umbrella snapping open = `compose up`; an umbrella folding itself with a sigh = `compose down`).

## 3. The object must be felt

Describe the object through the senses. At least **6 different senses** per object **[checked]**, chosen from:

| Sense | Describe | Example |
|---|---|---|
| `sight` | colour, shape, material, light | blood-red canopy, bone-white handle |
| `sound` | what you hear when you meet or use it | a sharp *clack* |
| `touch` | texture and temperature | ice-cold, wet, polished |
| `smell` | a specific smell | mahogany and wet earth |
| `taste` | what is on your tongue | metal, salt, burnt sugar |
| `weight` | heavy or light, how it pulls | far heavier than it looks |
| `motion` | what it does, or what you do to it | it bursts open by itself |
| `scale` | huge or tiny, how it fills the space | fills the whole hallway |
| `temperature` | hot or cold around it | a cold breath of rain |

Rules for the sensations:
- **Each sense is one short line**, at most 15 words **[checked]**. Concrete, never abstract.
- **All senses serve the same concept.** No sense introduces a second concept.
- **Exaggerate.** Too big, too small, too heavy, too loud, alive, absurd. Ordinary is forgotten.
- **Prefer action over stillness**, and put *you* in the scene (you press, you lift, you taste).
- Use colour, but avoid making every object red: the tower's objects should look different from each other.

## 4. The link

Every object has one **link** sentence **[checked]**: how the object's most striking feature *is* the concept.
Good links work by mechanism ("one click and everything opens at once = `compose up`"), by sound-alike, or by action.
Bad links only say "this object stands for X".

## 5. Knowledge and practice

- Content comes from the tool's **official documentation**; each object cites the page it is based on (`source`, an https URL to the official docs) **[checked]**.
- Prefer depth over breadth across the tower: many small objects rather than few overloaded ones.
- Tasks run in a **fresh sandbox** created for that task only. A task states its goal, gives a hint and a solution, and has **checks**: commands run inside the sandbox whose output must match a regex. Checks inspect real state (containers, files, HTTP answers), never just what was typed. Every check also carries `verify`, the command a person would type to see the same thing (`docker ps --filter name=gate`, not a script), and `see`, what to look for in its output, so the learner knows at once what they did.
- **Fix-it tasks** (`"kind": "fix"`): the setup breaks something realistic (a typo in compose.yaml, a stopped registry, a wrong healthcheck port, an OOM limit, a port conflict); the prompt describes only the symptom. Every apartment from level 3 on should have at least one. A check may also require that the learner looked (e.g. their history contains `docker logs`).
- Every task must pass the real-Docker test (`tools/test_tasks.py`): checks fail before the solution and pass after it.
- Apartments may end with a **project**: a multi-step task combining that chapter's objects.

## 6. Forbidden

- Abstract objects ("a concept cloud"), text or letters as the image, logos and brand mascots.
- The same object twice in a tower, or two near-identical objects in one room.
- Gore, cruelty, anything sexual. Strange and funny, yes; disturbing, no.

## 7. Self-check before saving an object

1. Can I picture it with my eyes closed in under 3 seconds?
2. Does it carry one concept only?
3. Does every sense line point to that one concept?
4. Would I remember it tomorrow from the room and the spot alone?
5. Is the link a mechanism, not a label?
