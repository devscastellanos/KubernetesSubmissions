# Todo backend

API de todos (en memoria por ahora).

- `GET /todos` → lista de todos
- `POST /todos` → crea un todo `{ "text": "..." }` (máx. 140 caracteres)

## Ejecutar en Kubernetes

```bash
kubectl apply -f manifests/
kubectl apply -f ../todo_app/manifests/   # Ingress: / → todo-app, /todos → todo-backend
```

## Base de datos

Los todos se guardan en Postgres (StatefulSet `todo-postgres-ss`, 1 réplica, almacenamiento `local-path`).

- Conexión (host, puerto, usuario, BD): ConfigMap `todo-db-config`
- Contraseña: Secret `todo-db-secret`, cifrado con SOPS + age en `secrets/secret.enc.yaml`

```bash
sops --decrypt secrets/secret.enc.yaml | kubectl apply -f -
kubectl apply -f manifests/configmap.yaml
kubectl apply -f manifests/postgres.yaml
kubectl apply -f manifests/
```
