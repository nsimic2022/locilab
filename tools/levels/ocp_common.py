"""Shared pieces of the OpenShift tower: images, doc links and shell builders for setups and checks.

Everything a task creates on the cluster is named lab-* (projects, groups): the sandbox's lab-reset
removes exactly those, so the learner's own work on OpenShift Local is never touched."""

HTTPD = "registry.access.redhat.com/ubi9/httpd-24"
UBI = "registry.access.redhat.com/ubi9/ubi-minimal"
UBI_FULL = "registry.access.redhat.com/ubi9/ubi"
PYTHON = "registry.access.redhat.com/ubi9/python-311"
NGINX_ROOT = "docker.io/library/nginx:1.27-alpine"   # wants root: the SCC lessons

D = "https://docs.redhat.com/en/documentation/openshift_container_platform"
DOCS = f"{D}/latest/html"
NET = f"{D}/4.16/html/networking"


def jp(res, path, ns=""):
    """oc get RES [-n NS] -o jsonpath='{PATH}'"""
    n = f" -n {ns}" if ns else ""
    return f"oc get {res}{n} -o jsonpath='{{{path}}}'"


def same(file, cmd):
    """Check: FILE holds exactly what CMD prints (whitespace ignored). Prints 'same'."""
    return (f"[ -s {file} ] && [ \"$(tr -d '[:space:]' < {file})\" = \"$({cmd} 2>/dev/null | tr -d '[:space:]')\" ] && echo same")


def project(ns, display=""):
    d = f" --display-name='{display}'" if display else ""
    return f"oc new-project {ns}{d} >/dev/null && oc project {ns} >/dev/null"


def apply(ns, yaml, then=""):
    """oc apply a heredoc in NS; THEN runs after it (it has to sit on the heredoc's first line)."""
    more = f" && {then}" if then else ""
    return f"oc apply -n {ns} -f - >/dev/null <<'YAML'{more}\n{yaml}YAML"


def write(path, text, then=""):
    more = f" && {then}" if then else ""
    return f"mkdir -p $(dirname {path}) && cat > {path} <<'TXT'{more}\n{text}TXT"


def web_yaml(name, text, cm=None, port=8080):
    """A ConfigMap with index.html, an httpd Deployment serving it (non-root, 8080) and a Service."""
    cm = cm or f"{name}-html"
    return f"""apiVersion: v1
kind: ConfigMap
metadata:
  name: {name}-html
data:
  index.html: |
    {text}
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {name}
  labels:
    app: {name}
spec:
  replicas: 1
  selector:
    matchLabels:
      app: {name}
  template:
    metadata:
      labels:
        app: {name}
    spec:
      containers:
        - name: httpd
          image: {HTTPD}
          ports:
            - containerPort: 8080
          volumeMounts:
            - name: html
              mountPath: /var/www/html
      volumes:
        - name: html
          configMap:
            name: {cm}
---
apiVersion: v1
kind: Service
metadata:
  name: {name}
  labels:
    app: {name}
spec:
  selector:
    app: {name}
  ports:
    - name: http
      port: 8080
      targetPort: {port}
"""


def web(ns, name, text, wait=True):
    """Setup: a small web app NAME in NS that answers TEXT."""
    w = f"oc rollout status deploy/{name} -n {ns} --timeout=300s >/dev/null" if wait else ""
    return apply(ns, web_yaml(name, text), w)


def sleeper(ns, name, image=UBI):
    """Setup: a Deployment whose one container just sleeps (for exec, rsh, triggers)."""
    return (f"oc create deployment {name} -n {ns} --image={image} -- sleep infinity >/dev/null && "
            f"oc rollout status deploy/{name} -n {ns} --timeout=300s >/dev/null")


def route_body(route, ns, scheme="http"):
    """What the app behind a route answers, fetched from the sandbox."""
    k = " -k" if scheme == "https" else ""
    return f"curl -s{k} --max-time 10 {scheme}://$(oc get route {route} -n {ns} -o jsonpath='{{.spec.host}}')/"


def avail(deploy, ns):
    return jp(f"deploy/{deploy}", ".status.availableReplicas", ns)
