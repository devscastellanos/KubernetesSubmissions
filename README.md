# DevOps with Kubernetes – Submissions

## Prerrequisitos del clúster

```bash
k3d cluster create --port 8082:30080@agent:0 -p 8081:80@loadbalancer --agents 2

# Carpeta para el volumen local de la todo app
docker exec k3d-k3s-default-agent-0 mkdir -p /tmp/kube-todo
docker exec k3d-k3s-default-agent-0 chmod 777 /tmp/kube-todo

kubectl apply -f namespaces/
kubectl apply -f volumes/todo-persistentvolume.yaml
kubectl apply -f volumes/todo-persistentvolumeclaim.yaml

```

## Configuración

`manifests/configmap.yaml` define:

- `information.txt`: montado como archivo en `/usr/src/app/config/information.txt`
- `MESSAGE`: inyectado como variable de entorno en el contenedor reader

## Exercises

### Chapter 2

- [1.1](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.1/log_output)
- [1.2](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.2/todo_app)
- [1.3](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.3/log_output)
- [1.4](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.4/todo_app)
- [1.5](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.5/todo_app)
- [1.6](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.6/todo_app)
- [1.7](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.7/log_output)
- [1.8](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.8/todo_app)
- [1.9](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.9)
- [1.10](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.10/log_output)
- [1.11](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.11)
- [1.12](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.12/todo_app)
- [1.13](https://github.com/devscastellanos/KubernetesSubmissions/tree/1.13/todo_app)

### Chapter 3

- [2.1](https://github.com/devscastellanos/KubernetesSubmissions/tree/2.1)
- [2.2](https://github.com/devscastellanos/KubernetesSubmissions/tree/2.2)
- [2.3](https://github.com/devscastellanos/KubernetesSubmissions/tree/2.3)
- [2.4](https://github.com/devscastellanos/KubernetesSubmissions/tree/2.4)
- [2.5](https://github.com/devscastellanos/KubernetesSubmissions/tree/2.5/log_output)
- [2.6](https://github.com/devscastellanos/KubernetesSubmissions/tree/2.6)
- [2.7](https://github.com/devscastellanos/KubernetesSubmissions/tree/2.7/ping_pong)
- [2.8](https://github.com/devscastellanos/KubernetesSubmissions/tree/2.8/todo_backend)
